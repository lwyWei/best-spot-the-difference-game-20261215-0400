// Tiny synthesized sound effects — no audio files, no network.
let audioCtx = null;
function tone(freq, dur, type = 'sine', delay = 0, gain = 0.12) {
  try {
    audioCtx ??= new (window.AudioContext || window.webkitAudioContext)();
    const t0 = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const amp = audioCtx.createGain();
    osc.type = type; osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, t0);
    amp.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(amp).connect(audioCtx.destination);
    osc.start(t0); osc.stop(t0 + dur);
  } catch { /* sound is optional */ }
}
export const playFoundSound = () => { tone(880, 0.15); tone(1318, 0.22, 'sine', 0.09); };
export const playMistakeSound = () => tone(160, 0.28, 'sawtooth', 0, 0.07);
export const playHintSound = () => { tone(1046, 0.12, 'triangle'); tone(1568, 0.18, 'triangle', 0.08); };
export const playWinSound = () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, 'triangle', i * 0.13));
