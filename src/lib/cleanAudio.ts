let sharedCtx: AudioContext | null = null;
let cachedCleanBuffer: AudioBuffer | null = null;
let activeSource: AudioBufferSourceNode | null = null;
let activeStateCallback: ((playing: boolean) => void) | null = null;
let isSpeaking = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function pickFemaleEnglishVoice(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  const preferred = [
    "Microsoft Aria Online",
    "Microsoft Jenny Online",
    "Google UK English Female",
    "Google US English",
    "Samantha",
    "Karen",
    "Victoria",
    "Microsoft Zira",
    "Moira",
    "Tessa",
    "Fiona",
  ];

  for (const name of preferred) {
    const match = voices.find((v) =>
      v.name.toLowerCase().includes(name.toLowerCase())
    );
    if (match) return match;
  }

  const nameHint =
    /(female|aria|jenny|samantha|zira|sara|emily|claire|olivia|ava|sonia|libby|natasha|hazel|susan)/i;
  const enFemale = voices.find(
    (v) => v.lang.toLowerCase().startsWith("en") && nameHint.test(v.name)
  );
  if (enFemale) return enFemale;

  return (
    voices.find((v) => v.lang.toLowerCase().startsWith("en-")) ||
    voices[0] ||
    null
  );
}

/**
 * Fallback denoised PCM processor if browser speechSynthesis is unavailable.
 */
function processVoiceBuffer(
  ctx: AudioContext,
  raw: AudioBuffer
): AudioBuffer {
  const sr = raw.sampleRate;
  const len = raw.length;
  const mono = new Float32Array(len);

  for (let ch = 0; ch < raw.numberOfChannels; ch++) {
    const data = raw.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      mono[i] += data[i] / raw.numberOfChannels;
    }
  }

  const rcHp = 1 / (2 * Math.PI * 140);
  const dt = 1 / sr;
  const alphaHp = rcHp / (rcHp + dt);
  const hp = new Float32Array(len);
  let prevIn = 0;
  let prevOut = 0;
  for (let i = 0; i < len; i++) {
    const y = alphaHp * (prevOut + mono[i] - prevIn);
    prevIn = mono[i];
    prevOut = y;
    hp[i] = y;
  }

  const rcLp = 1 / (2 * Math.PI * 6500);
  const alphaLp = dt / (rcLp + dt);
  const filtered = new Float32Array(len);
  let lpOut = 0;
  for (let i = 0; i < len; i++) {
    lpOut = lpOut + alphaLp * (hp[i] - lpOut);
    filtered[i] = lpOut;
  }

  let globalPeak = 0;
  for (let i = 0; i < len; i++) {
    const a = Math.abs(filtered[i]);
    if (a > globalPeak) globalPeak = a;
  }
  const threshold = Math.max(globalPeak * 0.045, 0.008);

  const win = Math.max(1, Math.floor(sr * 0.015));
  const gated = new Float32Array(len);
  let env = 0;
  let gateGain = 0;
  const attack = 1 - Math.exp(-1 / (sr * 0.008));
  const release = 1 - Math.exp(-1 / (sr * 0.065));

  for (let i = 0; i < len; i++) {
    const abs = Math.abs(filtered[i]);
    env = abs > env ? env + (abs - env) * 0.08 : env + (abs - env) * (1 / win);
    const target = env >= threshold ? 1.0 : 0.02;
    const coeff = target > gateGain ? attack : release;
    gateGain += (target - gateGain) * coeff;
    gated[i] = filtered[i] * gateGain;
  }

  const trimThresh = globalPeak * 0.035;
  let startIdx = 0;
  while (startIdx < len - 1 && Math.abs(gated[startIdx]) < trimThresh) {
    startIdx++;
  }
  let endIdx = len - 1;
  while (endIdx > startIdx && Math.abs(gated[endIdx]) < trimThresh) {
    endIdx--;
  }

  const padStart = Math.min(startIdx, Math.floor(sr * 0.025));
  const padEnd = Math.min(len - 1 - endIdx, Math.floor(sr * 0.06));
  const sliceStart = Math.max(0, startIdx - padStart);
  const sliceEnd = Math.min(len, endIdx + padEnd + 1);
  const outLen = Math.max(1, sliceEnd - sliceStart);

  const outBuf = ctx.createBuffer(1, outLen, sr);
  const outData = outBuf.getChannelData(0);

  let outPeak = 0;
  for (let i = 0; i < outLen; i++) {
    const val = gated[sliceStart + i];
    outData[i] = val;
    const a = Math.abs(val);
    if (a > outPeak) outPeak = a;
  }

  // Lower, smooth playback level (0.34 peak)
  const norm = outPeak > 0.001 ? 0.34 / outPeak : 1;
  const fadeIn = Math.min(Math.floor(sr * 0.035), Math.floor(outLen / 3));
  const fadeOut = Math.min(Math.floor(sr * 0.075), Math.floor(outLen / 3));

  for (let i = 0; i < outLen; i++) {
    let gain = norm;
    if (i < fadeIn) {
      gain *= 0.5 * (1 - Math.cos((Math.PI * i) / fadeIn));
    }
    if (i >= outLen - fadeOut) {
      const k = outLen - 1 - i;
      gain *= 0.5 * (1 - Math.cos((Math.PI * k) / fadeOut));
    }
    outData[i] *= gain;
  }

  return outBuf;
}

export function stopCleanPronunciation(): void {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
  isSpeaking = false;

  if (activeSource) {
    try {
      activeSource.onended = null;
      activeSource.stop();
      activeSource.disconnect();
    } catch {
      // Ignore
    }
    activeSource = null;
  }

  if (activeStateCallback) {
    activeStateCallback(false);
    activeStateCallback = null;
  }
}

async function playFallbackBuffer(
  src: string,
  onStateChange: (playing: boolean) => void
): Promise<void> {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    if (!cachedCleanBuffer) {
      const res = await fetch(src);
      const arr = await res.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arr);
      cachedCleanBuffer = processVoiceBuffer(ctx, decoded);
    }

    const source = ctx.createBufferSource();
    source.buffer = cachedCleanBuffer;
    source.loop = false;
    source.connect(ctx.destination);

    activeSource = source;
    activeStateCallback = onStateChange;
    onStateChange(true);

    source.onended = () => {
      if (activeSource === source) {
        activeSource = null;
        activeStateCallback = null;
        onStateChange(false);
      }
      try {
        source.disconnect();
      } catch {
        // Ignore
      }
    };

    source.start(0);
  } catch {
    stopCleanPronunciation();
  }
}

/**
 * Plays a gentle, lower-volume female automated pronunciation of "Aniebiet"
 * strictly once per click (clicking again stops it cleanly).
 * Falls back to the denoised low-volume audio buffer if speechSynthesis fails.
 */
export async function toggleCleanPronunciation(
  src: string,
  onStateChange: (playing: boolean) => void
): Promise<void> {
  if (isSpeaking || activeSource) {
    stopCleanPronunciation();
    return;
  }

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      const synth = window.speechSynthesis;
      synth.cancel();

      const speakNow = () => {
        const voices = synth.getVoices();
        const voice = pickFemaleEnglishVoice(voices);
        const utterance = new SpeechSynthesisUtterance("Ah-nee-eh-bee-et");
        if (voice) utterance.voice = voice;
        utterance.lang = voice?.lang || "en-US";
        utterance.volume = 0.42;
        utterance.rate = 0.88;
        utterance.pitch = 1.06;

        isSpeaking = true;
        activeStateCallback = onStateChange;
        onStateChange(true);

        utterance.onend = () => {
          isSpeaking = false;
          activeStateCallback = null;
          onStateChange(false);
        };

        utterance.onerror = () => {
          isSpeaking = false;
          activeStateCallback = null;
          onStateChange(false);
          playFallbackBuffer(src, onStateChange);
        };

        synth.speak(utterance);
      };

      const existingVoices = synth.getVoices();
      if (existingVoices.length > 0) {
        speakNow();
      } else {
        let spoken = false;
        const onVoices = () => {
          if (spoken) return;
          spoken = true;
          synth.removeEventListener?.("voiceschanged", onVoices);
          speakNow();
        };
        synth.addEventListener?.("voiceschanged", onVoices);
        window.setTimeout(onVoices, 200);
      }
      return;
    } catch {
      // Fall through to denoised audio fallback
    }
  }

  await playFallbackBuffer(src, onStateChange);
}
