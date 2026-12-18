let sharedCtx: AudioContext | null = null;
let cachedCleanBuffer: AudioBuffer | null = null;
let cachedSrc: string | null = null;
let activeSource: AudioBufferSourceNode | null = null;
let activeStateCallback: ((playing: boolean) => void) | null = null;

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

function applyHighPass(input: Float32Array, sr: number, cutoffHz: number): Float32Array {
  const rc = 1 / (2 * Math.PI * cutoffHz);
  const dt = 1 / sr;
  const alpha = rc / (rc + dt);
  const out = new Float32Array(input.length);
  let prevIn = 0;
  let prevOut = 0;
  for (let i = 0; i < input.length; i++) {
    const y = alpha * (prevOut + input[i] - prevIn);
    prevIn = input[i];
    prevOut = y;
    out[i] = y;
  }
  return out;
}

function applyLowPass(input: Float32Array, sr: number, cutoffHz: number): Float32Array {
  const rc = 1 / (2 * Math.PI * cutoffHz);
  const dt = 1 / sr;
  const alpha = dt / (rc + dt);
  const out = new Float32Array(input.length);
  let lpOut = 0;
  for (let i = 0; i < input.length; i++) {
    lpOut = lpOut + alpha * (input[i] - lpOut);
    out[i] = lpOut;
  }
  return out;
}

/**
 * Denoises and lowers the volume of the original voice recording using PCM DSP:
 * 1. Cascaded 2-pole high-pass filter (170 Hz) to strip rumble/hum
 * 2. Cascaded 2-pole low-pass filter (5600 Hz) to tame hiss/air noise
 * 3. Stronger smooth RMS noise gate (8% peak threshold, 0.004 floor, 8ms attack / 55ms release)
 * 4. Tight leading/trailing silence trim (4.5% peak threshold)
 * 5. Peak normalize to 0.30 with 40ms cosine fade-in and 85ms cosine fade-out
 */
function processVoiceBuffer(ctx: AudioContext, raw: AudioBuffer): AudioBuffer {
  const sr = raw.sampleRate;
  const len = raw.length;
  const mono = new Float32Array(len);

  for (let ch = 0; ch < raw.numberOfChannels; ch++) {
    const data = raw.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      mono[i] += data[i] / raw.numberOfChannels;
    }
  }

  // 1. Cascaded 2-pole high-pass filter (170 Hz)
  const hp1 = applyHighPass(mono, sr, 170);
  const hp2 = applyHighPass(hp1, sr, 170);

  // 2. Cascaded 2-pole low-pass filter (5600 Hz)
  const lp1 = applyLowPass(hp2, sr, 5600);
  const filtered = applyLowPass(lp1, sr, 5600);

  let globalPeak = 0;
  for (let i = 0; i < len; i++) {
    const a = Math.abs(filtered[i]);
    if (a > globalPeak) globalPeak = a;
  }

  // 3. Stronger smooth RMS noise gate
  const threshold = Math.max(globalPeak * 0.08, 0.01);
  const floorGain = 0.004;
  const win = Math.max(1, Math.floor(sr * 0.015));
  const envCoeff = 1 / win;
  const attack = 1 - Math.exp(-1 / (sr * 0.008));
  const release = 1 - Math.exp(-1 / (sr * 0.055));

  const gated = new Float32Array(len);
  let meanSq = 0;
  let gateGain = floorGain;

  for (let i = 0; i < len; i++) {
    const sample = filtered[i];
    const sq = sample * sample;
    meanSq = sq > meanSq ? meanSq + (sq - meanSq) * 0.12 : meanSq + (sq - meanSq) * envCoeff;
    const rms = Math.sqrt(meanSq);
    const target = rms >= threshold ? 1.0 : floorGain;
    const coeff = target > gateGain ? attack : release;
    gateGain += (target - gateGain) * coeff;
    gated[i] = sample * gateGain;
  }

  // 4. Tight leading/trailing silence trim
  const trimThresh = globalPeak * 0.045;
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

  // 5. Lower gentle playback level (0.30 peak) with smooth cosine fades
  const norm = outPeak > 0.001 ? 0.3 / outPeak : 1;
  const fadeIn = Math.min(Math.floor(sr * 0.04), Math.floor(outLen / 3));
  const fadeOut = Math.min(Math.floor(sr * 0.085), Math.floor(outLen / 3));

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
  if (activeSource) {
    try {
      activeSource.onended = null;
      activeSource.stop();
      activeSource.disconnect();
    } catch {
      // Ignore already-stopped nodes
    }
    activeSource = null;
  }

  if (activeStateCallback) {
    activeStateCallback(false);
    activeStateCallback = null;
  }
}

/**
 * Plays the original recorded name pronunciation processed through noise reduction
 * at a gentler, lower volume, strictly once per click. Clicking again stops it cleanly.
 */
export async function toggleCleanPronunciation(
  src: string,
  onStateChange: (playing: boolean) => void
): Promise<void> {
  if (activeSource) {
    stopCleanPronunciation();
    return;
  }

  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (!cachedCleanBuffer || cachedSrc !== src) {
      const res = await fetch(src);
      const arr = await res.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arr);
      cachedCleanBuffer = processVoiceBuffer(ctx, decoded);
      cachedSrc = src;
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
