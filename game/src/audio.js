// Small synthesized cues: WebAudio only, no audio files and no network request.
let audioCtx = null;

function tone(freq, duration, type, volume) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    audioCtx = audioCtx || new Ctx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, audioCtx.currentTime + duration);
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Sound is optional; a browser may refuse audio before the first gesture.
  }
}

export function playFind() { tone(680, 0.18, 'sine', 0.10); }
export function playMiss() { tone(180, 0.12, 'triangle', 0.05); }
export function playHint() { tone(440, 0.22, 'sine', 0.06); }
export function playWin() {
  tone(660, 0.16, 'sine', 0.09);
  window.setTimeout(() => tone(880, 0.28, 'sine', 0.09), 140);
}
