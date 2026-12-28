// "Time's up" alarm: 3-beep chime + repeating vibration until stopped.
// Shared by the workout page timers and the workout-detail countdown.
// shortcut: sound needs a prior user gesture (browsers block autoplay); vibration is unsupported on iOS and pauses when the tab is backgrounded — revisit if a wake lock/notification is needed.

export function playChime() {
  try {
    const AudioContextCtor =
      window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextCtor) {
      const audioCtx = new AudioContextCtor();
      const t0 = audioCtx.currentTime;
      for (let i = 0; i < 3; i++) {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.frequency.value = 950;
        oscillator.type = 'sine';
        const start = t0 + i * 0.35;
        gainNode.gain.setValueAtTime(0.0001, start);
        gainNode.gain.exponentialRampToValueAtTime(0.3, start + 0.02);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, start + 0.3);
        oscillator.start(start);
        oscillator.stop(start + 0.32);
      }
      setTimeout(() => audioCtx.close().catch(() => {}), 1600);
    }
  } catch {
    // Sound is best-effort; browsers may block audio without a prior gesture.
  }
}

let vibrateInterval: ReturnType<typeof setInterval> | null = null;

export function startVibrateLoop() {
  stopVibrateLoop();
  try {
    navigator.vibrate?.([600, 200]);
    vibrateInterval = setInterval(() => navigator.vibrate?.([600, 200]), 800);
  } catch {
    // Vibration is best-effort; unsupported on iOS and some desktops.
  }
}

export function stopVibrateLoop() {
  if (vibrateInterval) {
    clearInterval(vibrateInterval);
    vibrateInterval = null;
  }
  try {
    navigator.vibrate?.(0);
  } catch {
    // Vibration is best-effort.
  }
}
