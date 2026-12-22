let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Lazily unlocks AudioContext on the first trusted user gesture.
 */
export function unlockSoundContext(): void {
  try {
    getAudioContext();
  } catch {
    // Ignore autoplay/device audio restrictions
  }
}

/**
 * jordanstella.com-inspired procedural synthesis:
 * "a dry paper attack over two short, pitched resonances" (1 : 2.76 woody overtone).
 */
function strike(hz: number, gain: number, decay: number, delay = 0): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const sr = ctx.sampleRate;
    const duration = Math.max(0.02, decay * 7);
    const frameCount = Math.ceil(sr * duration);
    const buffer = ctx.createBuffer(1, frameCount, sr);
    const data = buffer.getChannelData(0);

    let prevNoise = 0;
    const twoPi = Math.PI * 2;

    for (let i = 0; i < frameCount; i++) {
      const t = i / sr;
      const attack = Math.min(t / 0.001, 1);
      const body =
        (Math.sin(twoPi * hz * t) + 0.28 * Math.sin(twoPi * hz * 2.76 * t)) *
        Math.exp(-t / decay);
      prevNoise = 0.62 * prevNoise + 0.38 * (Math.random() * 2 - 1);
      const paper = prevNoise * 2.1 * Math.exp(-t / 0.004);
      data[i] = (body + paper) * attack * gain;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(ctx.destination);
    src.start(ctx.currentTime + delay);
  } catch {
    // Ignore autoplay/device audio errors gracefully
  }
}

const HOVER_SCALE_HZ = [660, 740, 880, 990, 1110];

/**
 * Ultra-short papery hover tick cycling pentatonic steps across sibling items.
 */
export function playHoverSound(stepIndex = 0): void {
  const hz = HOVER_SCALE_HZ[Math.abs(stepIndex) % HOVER_SCALE_HZ.length];
  strike(hz, 0.032, 0.009);
}

/**
 * Warm woody single tap fired on link pointerdown before navigation.
 */
export function playLinkPressSound(): void {
  strike(392, 0.074, 0.017);
}

/**
 * Crisp two-layered mechanical-woody click (body tap + delayed high overtone tick).
 */
export function playClickSound(isTab = false): void {
  strike(isTab ? 440 : 330, 0.074, 0.014);
  strike(1046, 0.024, 0.007, 0.009);
}

export function playSoftTap(): void {
  strike(440, 0.032, 0.012);
}
