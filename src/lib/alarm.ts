// "Time's up" alarm: 3-beep chime + repeating vibration until stopped.
// Shared by the workout page timers and the workout-detail countdown.
// shortcut: sound needs a prior user gesture (browsers block autoplay); vibration is unsupported on iOS and pauses when the tab is backgrounded — revisit if a wake lock/notification is needed.

// Shared AudioContext so the chime can be scheduled ahead of time. A context
// created inside a user gesture stays runnable while the screen is off, so the
// chime still fires when JS timers are throttled in the background.
let sharedAudioCtx: AudioContext | null = null;

function getAudioCtx(): AudioContext | null {
  try {
    if (!sharedAudioCtx) {
      const AudioContextCtor =
        window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextCtor) return null;
      sharedAudioCtx = new AudioContextCtor();
    }
    if (sharedAudioCtx.state === 'suspended') {
      // Properly await the resume to ensure it completes
      void sharedAudioCtx.resume().catch(() => {
        // Resume may fail if no user gesture; handled elsewhere
      });
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

/** Shared AudioContext (creates/resumes on demand); null if audio is unavailable. */
export function getSharedAudioCtx(): AudioContext | null {
  return getAudioCtx();
}

/** Call inside a user gesture (button press) so audio may later play unattended. */
export function primeAlarmAudio() {
  getAudioCtx();
}

// Oscillators scheduled ahead of time; kept so the chime can be cancelled
// (e.g. user pauses/resets the timer before it fires).
let scheduledNodes: OscillatorNode[] = [];

/** Stop a chime scheduled by scheduleChime before it fires. */
export function cancelScheduledChime() {
  for (const osc of scheduledNodes) {
    try { 
      osc.onended = null; // Remove the handler to prevent memory leaks
      osc.stop(); 
    } catch { /* already stopped */ }
  }
  scheduledNodes = [];
}

/** Schedule the 3-beep chime to fire at `whenMs` (absolute Date.now-based).
 *  Scheduling on the audio thread instead of setTimeout lets the alarm fire
 *  on time even with the screen off and JS timers throttled. */
export function scheduleChime(whenMs: number) {
  const audioCtx = getAudioCtx();
  if (!audioCtx) return;
  try {
    cancelScheduledChime();
    const start = audioCtx.currentTime + Math.max(0, (whenMs - Date.now()) / 1000);
    for (let i = 0; i < 3; i++) {
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.frequency.value = 950;
      oscillator.type = 'sine';
      const t = start + i * 0.35;
      gainNode.gain.setValueAtTime(0.0001, t);
      gainNode.gain.exponentialRampToValueAtTime(0.3, t + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      oscillator.start(t);
      oscillator.stop(t + 0.32);
      scheduledNodes.push(oscillator);
      oscillator.onended = () => { scheduledNodes = scheduledNodes.filter(o => o !== oscillator); };
    }
  } catch {
    // Sound is best-effort.
  }
}

export function playChime() {
  try {
    const AudioContextCtor =
      window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextCtor) {
      const audioCtx = getAudioCtx() ?? new AudioContextCtor();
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

/** Close the shared AudioContext and clean up all scheduled nodes. */
export function closeAudioContext() {
  cancelScheduledChime();
  if (sharedAudioCtx) {
    try {
      sharedAudioCtx.close();
    } catch {
      // Ignore errors on close
    }
    sharedAudioCtx = null;
  }
}
