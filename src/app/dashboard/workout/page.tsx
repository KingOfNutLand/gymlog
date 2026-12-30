'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { fmtWt, toKg } from '@/lib/units';
import { useStore } from '@/lib/store';
import { Button, Card, CardTitle, Input, Select } from '@/components/ui';
import { WorkoutDay, WorkoutExercise, WorkoutSet } from '@/types';
import { localeTag, pickName, useLang, useMuscle, useT } from '@/lib/i18n';
import { playChime, startVibrateLoop, stopVibrateLoop, primeAlarmAudio, scheduleChime, cancelScheduledChime, getSharedAudioCtx } from '@/lib/alarm';

export default function WorkoutPage() {
  const router = useRouter();
  const t = useT();
  const lang = useLang();
  const muscle = useMuscle();
  const {
    userData, 
    currentWorkout, 
    isWorkoutActive, 
    workoutTimerRunning,
    workoutAccumulatedMs,
    workoutLastResumeAt,
    toggleWorkoutTimer,
    resetWorkoutClock,
    startWorkout, 
    endWorkout, 
    addExerciseToWorkout, 
    removeExerciseFromWorkout,
    addSet,
    updateSet,
    removeSet,
    setWorkoutNotes,
    setExerciseNotes,
    createWorkoutDay,
    deleteWorkoutDay,
    allExercises,
  } = useStore();
  const workoutDays = userData.workoutDays;
  const unit = userData.unit;
  
  const [showExerciseModal, setShowExerciseModal] = useState(false);
  const [showDayModal, setShowDayModal] = useState(false);
  const [showFinishConfirm, setShowFinishConfirm] = useState(false);
  const [defaultRestSeconds] = useState(120);
  const [newDayName, setNewDayName] = useState('');
  const [selectedDayId, setSelectedDayId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState('');
  const [restTimer, setRestTimer] = useState<{ exerciseId: string; setId: string; endsAt: number } | null>(null);
  const [now, setNow] = useState(() => Date.now());
  // Countdown timer (user-set minutes + seconds), independent of the elapsed clock.
  const [countdownMinutes, setCountdownMinutes] = useState(String(Math.floor(defaultRestSeconds / 60)));
  const [countdownSeconds, setCountdownSeconds] = useState(String(defaultRestSeconds % 60));
  const [countdownRemaining, setCountdownRemaining] = useState(0);
  const [countdownEndsAt, setCountdownEndsAt] = useState<number | null>(null);
  const [countdownRunning, setCountdownRunning] = useState(false);
  const [countdownDone, setCountdownDone] = useState(false);
  // True while any alarm-capable timer is running; keeps the audio keep-alive alive.
  const [alarmArmed, setAlarmArmed] = useState(false);
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const notesInputRef = useRef<HTMLTextAreaElement>(null);

  // Filter exercises from allExercises (includes custom)
  const filteredExercises = allExercises.filter(ex => 
    ex.name.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ex.name.th.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ex.primaryMuscles.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()))
  ).filter(ex => !selectedMuscle || ex.primaryMuscles.includes(selectedMuscle) || ex.secondaryMuscles.includes(selectedMuscle));

  const muscleGroups = [...new Set(allExercises.flatMap(e => e.primaryMuscles))].sort();

  const workoutActive = isWorkoutActive && !!currentWorkout;
  const restSeconds = restTimer ? Math.max(0, Math.ceil((restTimer.endsAt - now) / 1000)) : 0;
  const restTimerFinished = restTimer !== null && restSeconds <= 0;
  const alarmOn = restTimerFinished || countdownDone;

  // Tick wall-clock time while anything is timing. Every timer derives from a
  // Date.now() deadline, so time keeps passing while the screen is off and
  // catches up the moment the page is visible again.
  useEffect(() => {
    const timing = (workoutActive && workoutTimerRunning) || restTimer !== null || countdownRunning;
    if (!timing) return;
    const tick = () => setNow(Date.now());
    tick();
    const interval = setInterval(tick, 1000);
    const onVisible = () => { if (!document.hidden) tick(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [workoutActive, workoutTimerRunning, restTimer, countdownRunning]);

  // Chime once and vibrate continuously until the user stops the alarm.
  useEffect(() => {
    if (!alarmOn) return;
    playChime();
    startVibrateLoop();
    return stopVibrateLoop;
  }, [alarmOn]);

  // Keep a silent audio loop running while any timer is active so the audio
  // thread stays alive with the screen off, and the scheduled chime still fires.
  useEffect(() => {
    if (!alarmArmed) return;
    const audioCtx = getSharedAudioCtx();
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    gain.gain.value = 0.00005; // inaudible keep-alive
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    return () => osc.stop();
  }, [alarmArmed]);

  // Countdown runs off its own deadline; pause simply stops tracking it.
  useEffect(() => {
    if (!countdownRunning || countdownEndsAt === null) return;
    const tick = () => {
      const left = Math.max(0, Math.ceil((countdownEndsAt - Date.now()) / 1000));
      setCountdownRemaining(left);
      if (left <= 0) {
        setCountdownRunning(false);
        setCountdownEndsAt(null);
        setCountdownDone(true);
      }
    };
    tick();
    const interval = setInterval(tick, 1000);
    const onVisible = () => { if (!document.hidden) tick(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [countdownRunning, countdownEndsAt]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowExerciseModal(false);
        setRestTimer(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!isWorkoutActive || !currentWorkout) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🏋️</div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            {t('Start New Workout')}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto">
            {t('Select exercises, log sets, and track your progress')}
          </p>
          <div className="flex gap-2">
            <Button 
              size="lg" 
              onClick={() => { setSelectedDayId(null); setShowDayModal(true); }}
              className="w-full sm:w-auto text-lg px-8 py-4"
            >
              {t('Start Workout')}
            </Button>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            {t('Select or create a workout day before starting')}
          </p>
        </div>

        <Card variant="outlined" padding="md">
          <CardTitle className="mb-4">{t('Previous Workouts')}</CardTitle>
          {userData.workouts.length === 0 ? (
            <p className="text-center text-slate-500 dark:text-slate-400 py-8">
              {t('No workout history yet')}
            </p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {userData.workouts.slice(0, 10).map((workout) => {
                const day = workout.workoutDayId
                  ? workoutDays.find(d => d.id === workout.workoutDayId)
                  : undefined;
                return (
                  <div key={workout.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    onClick={() => router.push(`/dashboard/workout/${workout.id}`)}>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">
                        {new Date(workout.startedAt).toLocaleDateString(localeTag(lang), { 
                          weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                        })}
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {day && <span className="font-medium text-emerald-600 dark:text-emerald-400">{pickName(day.name, lang)} • </span>}
                        {t('{n} exercises', { n: workout.exercises.length })} • 
                        {t('{n} sets', { n: workout.totalSets })} • 
                        {Math.floor((workout.duration || 0) / 60)}m {String((workout.duration || 0) % 60).padStart(2, '0')}s
                      </p>
                    </div>
                    <span className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                      {fmtWt(workout.totalVolume, unit).toLocaleString()} {t('vol')}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        {/* Workout Day Selection Modal */}
        {showDayModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowDayModal(false)}>
            <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                {t('Select Workout Day')}
              </h2>
              <div className="space-y-3 mb-6">
                {workoutDays.map((day: WorkoutDay) => (
                  <div
                    key={day.id}
                    className={`flex items-center gap-2 rounded-xl border transition-colors ${selectedDayId === day.id
                      ? 'bg-emerald-50 dark:bg-emerald-900/30 border-emerald-500'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <button
                      onClick={() => {
                        setSelectedDayId(day.id);
                        setShowDayModal(false);
                        startWorkout(day.id);
                      }}
                      className="flex-1 text-left p-3 min-w-0"
                    >
                      <div className="flex items-center justify-between">
                        <span className={`font-medium truncate ${selectedDayId === day.id ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                          {pickName(day.name, lang)}
                        </span>
                        <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: day.color }}></span>
                      </div>
                    </button>
                    <button
                      onClick={() => deleteWorkoutDay(day.id)}
                      className="p-3 text-slate-400 hover:text-red-500 dark:hover:text-red-400"
                      aria-label={t('Delete {name}', { name: pickName(day.name, lang) })}
                      title={t('Delete workout day')}
                    >
                      🗑️
                    </button>
                  </div>
                ))}
                {workoutDays.length === 0 && (
                  <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
                    {t('No workout days yet')}
                  </p>
                )}
              </div>
              <div className="border-t pt-4">
                <Input
                  value={newDayName}
                  onChange={(e) => setNewDayName(e.target.value)}
                  placeholder={t('Day name, e.g. Monday Chest')}
                  className="mb-3"
                />
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setShowDayModal(false)}>
                    {t('Cancel')}
                  </Button>
                  <Button size="sm" disabled={!newDayName.trim()} onClick={async () => {
                    const name = newDayName.trim();
                    if (!name) return;
                    const day = await createWorkoutDay(name);
                    setSelectedDayId(day.id);
                    setShowDayModal(false);
                    setNewDayName('');
                    // Start the workout after creating the day
                    startWorkout(day.id);
                  }}>
                    {t('Create & Start')}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Active workout
  const elapsedMs = workoutAccumulatedMs +
    (workoutTimerRunning && workoutLastResumeAt ? now - workoutLastResumeAt : 0);
  const elapsedSeconds = Math.max(0, Math.floor(elapsedMs / 1000));
  const totalSets = currentWorkout.exercises.reduce((sum, ex) => sum + ex.sets.filter(s => s.completed).length, 0);
  const totalVolume = currentWorkout.exercises.reduce((sum, ex) => 
    sum + ex.sets.filter(s => s.completed).reduce((s, set) => s + set.weight * set.reps, 0), 0);
  const activeDay = currentWorkout.workoutDayId
    ? workoutDays.find(day => day.id === currentWorkout.workoutDayId)
    : undefined;

  const handleConfirmFinish = async () => {
    setShowFinishConfirm(false);
    const completed = await endWorkout();
    if (completed) router.push(`/dashboard/workout/${completed.id}`);
  };

  const countdownMins = parseInt(countdownMinutes) || 0;
  const countdownSecs = parseInt(countdownSeconds) || 0;
  const countdownSeed = countdownMins * 60 + countdownSecs;

  const handleCountdownStartPause = () => {
    if (countdownRunning) {
      // Pause: kill the chime scheduled on the audio thread so it stays silent.
      cancelScheduledChime();
      setCountdownRunning(false);
      setCountdownEndsAt(null);
      return;
    }
    // Seed from the inputs only when starting from 0:00.
    const seed = countdownRemaining > 0 ? countdownRemaining : countdownSeed;
    if (seed <= 0) return;
    setCountdownDone(false);
    setCountdownRemaining(seed);
    const endsAt = Date.now() + seed * 1000;
    setCountdownEndsAt(endsAt);
    setCountdownRunning(true);
    // Pre-arm audio in a user gesture + schedule the chime on the audio thread
    // so it fires on time even with the screen off and JS timers throttled.
    primeAlarmAudio();
    scheduleChime(endsAt);
    setAlarmArmed(true);
  };

  const handleCountdownReset = () => {
    cancelScheduledChime();
    setCountdownRunning(false);
    setCountdownEndsAt(null);
    setCountdownDone(false);
    setCountdownRemaining(countdownSeed);
    setAlarmArmed(false);
  };

  const handleCountdownStop = () => {
    cancelScheduledChime();
    setCountdownDone(false);
    setCountdownEndsAt(null);
    setCountdownRemaining(0);
    setAlarmArmed(false);
  };

  const handleCountdownInput = (field: 'min' | 'sec', value: string) => {
    if (field === 'min') setCountdownMinutes(value);
    else setCountdownSeconds(value);
    // Live preview while not running; running/paused time is kept until Reset.
    if (!countdownRunning) {
      setCountdownDone(false);
      const m = field === 'min' ? parseInt(value) || 0 : countdownMins;
      const s = field === 'sec' ? parseInt(value) || 0 : countdownSecs;
      setCountdownRemaining(m * 60 + s);
    }
  };

  const handleAddSet = (exerciseId: string) => {
    addSet(exerciseId);
  };

  const handleStartRestTimer = (exerciseId: string, setId: string) => {
    const seconds = defaultRestSeconds;
    setNow(Date.now());
    const endsAt = Date.now() + seconds * 1000;
    setRestTimer({ exerciseId, setId, endsAt });
    // Pre-arm audio in a user gesture + schedule the chime on the audio thread
    // so it fires on time even with the screen off and JS timers throttled.
    primeAlarmAudio();
    scheduleChime(endsAt);
    setAlarmArmed(true);
  };

  const handleCancelRestTimer = () => {
    cancelScheduledChime();
    setRestTimer(null);
    setAlarmArmed(false);
  };

  const formatRestTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Workout Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sticky top-20 z-10 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-lg rounded-xl p-4 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-4">
          <div className="text-3xl font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
            {Math.floor(elapsedSeconds / 60)}:{String(elapsedSeconds % 60).padStart(2, '0')}
          </div>
          <Button
            size="sm"
            variant={workoutTimerRunning ? 'secondary' : 'primary'}
            onClick={toggleWorkoutTimer}
          >
            {workoutTimerRunning ? t('⏸ Pause') : t('▶ Start')}
          </Button>
          {!workoutTimerRunning && elapsedSeconds > 0 && (
            <Button size="sm" variant="ghost" onClick={resetWorkoutClock}>
              {t('🔄 Reset')}
            </Button>
          )}
          <div className="hidden sm:block border-l border-slate-200 dark:border-slate-700 pl-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">{t('Duration')}</p>
            {activeDay && (
              <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">{pickName(activeDay.name, lang)}</p>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
            <span>🏋️</span> {t('{n} exercises', { n: currentWorkout.exercises.length })}
          </span>
          <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
            <span>🔢</span> {t('{n} sets', { n: totalSets })}
          </span>
          <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
            <span>📊</span> {fmtWt(totalVolume, unit).toLocaleString()} {t('vol')}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => setShowExerciseModal(true)}>
            {t('+ Add Exercise')}
          </Button>
          <Button variant="ghost" onClick={() => setShowFinishConfirm(true)}>
            {t('Finish')}
          </Button>
        </div>
      </div>

      {/* Countdown Timer */}
      <Card variant="outlined" padding="sm" className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {t('Rest')}
        </span>
        <input
          type="number"
          min={0}
          max={999}
          value={countdownMinutes}
          onChange={(e) => handleCountdownInput('min', e.target.value)}
          disabled={countdownRunning}
          placeholder="00"
          aria-label={t('Rest minutes')}
          className="w-16 px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
        />
        <span className="text-sm text-slate-500 dark:text-slate-400">{t('min')}</span>
        <input
          type="number"
          min={0}
          max={59}
          value={countdownSeconds}
          onChange={(e) => handleCountdownInput('sec', e.target.value)}
          disabled={countdownRunning}
          placeholder="30"
          aria-label={t('Rest seconds')}
          className="w-14 px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
        />
        <span className="text-sm text-slate-500 dark:text-slate-400">{t('sec')}</span>
        <span
          className={`text-2xl font-mono font-bold tabular-nums ${countdownDone ? 'text-red-600 dark:text-red-400' : countdownRunning ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}
        >
          {Math.floor(countdownRemaining / 60)}:{String(countdownRemaining % 60).padStart(2, '0')}
        </span>
        <div className="flex gap-2 ml-auto">
          {countdownDone ? (
            <Button size="sm" variant="danger" onClick={handleCountdownStop}>
              ⏹ {t('Stop')}
            </Button>
          ) : (
            <Button
              size="sm"
              variant={countdownRunning ? 'secondary' : 'primary'}
              onClick={handleCountdownStartPause}
            >
              {countdownRunning ? t('⏸ Pause') : t('▶ Start')}
            </Button>
          )}
          <Button size="sm" variant="ghost" onClick={handleCountdownReset}>
            {t('🔄 Reset')}
          </Button>
        </div>
      </Card>

      {/* Workout Notes */}
      <Card variant="outlined" padding="md">
        <div className="flex items-center justify-between">
          <CardTitle className="mb-0">{t('Workout Notes')}</CardTitle>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setEditingNotes(currentWorkout.notes || '')}
          >
            {t('Edit')}
          </Button>
        </div>
        {(currentWorkout.notes || editingNotes !== null) && (
          <div className="mt-3">
            {editingNotes !== null ? (
              <div className="flex gap-2">
                <textarea
                  ref={notesInputRef}
                  value={editingNotes}
                  onChange={(e) => setEditingNotes(e.target.value)}
                  onBlur={() => { if (editingNotes !== null) { setWorkoutNotes(editingNotes); setEditingNotes(null); } }}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); notesInputRef.current?.blur(); } }}
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none min-h-[80px]"
                  placeholder={t('Add notes...')}
                  autoFocus
                />
                <Button size="sm" onClick={() => { setWorkoutNotes(editingNotes); setEditingNotes(null); }}>
                  {t('Save')}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setEditingNotes(null)}>
                  {t('Cancel')}
                </Button>
              </div>
            ) : (
              <p className="text-slate-600 dark:text-slate-400 whitespace-pre-wrap">{currentWorkout.notes}</p>
            )}
          </div>
        )}
      </Card>

      {/* Exercises */}
      {currentWorkout.exercises.length === 0 ? (
        <Card variant="outlined" padding="lg" className="text-center">
          <div className="text-4xl mb-4">📝</div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
            {t('No exercises yet')}
          </h3>
          <p className="text-slate-500 dark:text-slate-400 mb-4">
            {t('Click “Add Exercise” to start logging')}
          </p>
          <Button onClick={() => setShowExerciseModal(true)} size="lg">
            {t('+ Add Exercise')}
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {currentWorkout.exercises.map((exercise, exerciseIndex) => (
            <ExerciseItem
              key={exercise.id}
              exercise={exercise}
              exerciseIndex={exerciseIndex}
              onAddSet={handleAddSet}
              onUpdateSet={updateSet}
              onRemoveSet={removeSet}
              onRemoveExercise={removeExerciseFromWorkout}
              onStartRestTimer={handleStartRestTimer}
              onSetNotes={(notes) => setExerciseNotes(exercise.id, notes)}
            />
          ))}
        </div>
      )}

      {/* Exercise Selection Modal */}
      {showExerciseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowExerciseModal(false)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[80vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700 sticky top-0 bg-white dark:bg-slate-900 rounded-t-2xl">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {t('Select Exercise')}
              </h2>
              <button onClick={() => setShowExerciseModal(false)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 sticky top-14 bg-white dark:bg-slate-900 z-10">
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  placeholder={t('Search...')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <Select
                  options={[{ value: '', label: t('All') }, ...muscleGroups.map(m => ({ value: m, label: muscle(m) }))]}
                  value={selectedMuscle}
                  onChange={(e) => setSelectedMuscle(e.target.value)}
                  className="w-full sm:w-40"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {filteredExercises.length === 0 ? (
                <div className="text-center py-12 text-slate-500 dark:text-slate-400">
                  {t('No exercises match your search')}
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredExercises.map((ex) => (
                    <button
                      key={ex.id}
                      onClick={() => { addExerciseToWorkout(ex.id); setShowExerciseModal(false); }}
                      className="w-full text-left p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">{pickName(ex.name, lang)}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {ex.primaryMuscles.slice(0, 3).map((m) => (
                              <span key={m} className="px-2 py-0.5 rounded text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300">
                                {muscle(m)}
                              </span>
                            ))}
                          </div>
                        </div>
                        <span className="text-2xl">➕</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Rest Timer Modal */}
      {restTimer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={handleCancelRestTimer}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full p-8 text-center" onClick={(e) => e.stopPropagation()}>
            <div className="text-6xl mb-4">⏱️</div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {restTimerFinished ? t("Time's up!") : t('Rest')}
            </h3>
            <div className={`text-5xl font-mono tabular-nums mb-6 ${restTimerFinished ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
              {formatRestTime(restSeconds)}
            </div>
            <div className="flex gap-3">
              <Button variant={restTimerFinished ? 'danger' : 'secondary'} className="flex-1" onClick={handleCancelRestTimer}>
                {restTimerFinished ? `⏹ ${t('Stop')}` : t('Cancel')}
              </Button>
              <Button variant={restTimerFinished ? 'secondary' : 'primary'} className="flex-1" onClick={() => { setNow(Date.now()); setRestTimer(prev => prev ? { ...prev, endsAt: Math.max(prev.endsAt, Date.now()) + 60000 } : null); }}>
                {t('+1 min')}
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Finish Confirm Modal */}
      {showFinishConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowFinishConfirm(false)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 text-center" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{t('Finish Workout')}</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">{t('Finish Confirmation', { n: totalSets })}</p>
            <div className="flex gap-3 justify-center">
              <Button variant="ghost" onClick={() => setShowFinishConfirm(false)}>{t('Cancel')}</Button>
              <Button variant="primary" onClick={handleConfirmFinish}>{t('Finish')}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ExerciseItem({ 
  exercise, 
  exerciseIndex,
  onAddSet,
  onUpdateSet,
  onRemoveSet,
  onRemoveExercise,
  onStartRestTimer,
  onSetNotes,
}: {
  exercise: WorkoutExercise;
  exerciseIndex: number;
  onAddSet: (exerciseId: string) => void;
  onUpdateSet: (exerciseId: string, setId: string, updates: Partial<WorkoutSet>) => void;
  onRemoveSet: (exerciseId: string, setId: string) => void;
  onRemoveExercise: (exerciseId: string) => void;
  onStartRestTimer: (exerciseId: string, setId: string, seconds?: number) => void;
  onSetNotes: (notes: string) => void;
}) {
  const unit = useStore((s) => s.userData.unit);
  const t = useT();
  const lang = useLang();
  const completedSets = exercise.sets.filter(s => s.completed).length;
  const totalVolume = exercise.sets.filter(s => s.completed).reduce((sum, s) => sum + s.weight * s.reps, 0);
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const notesInputRef = useRef<HTMLTextAreaElement>(null);

  return (
    <Card variant="outlined" padding="md" className="relative">
      {/* Exercise Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <span className="w-8 h-8 flex items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 font-bold text-lg shrink-0">
            {exerciseIndex + 1}
          </span>
          <div className="min-w-0">
            <h3 className="font-semibold text-slate-900 dark:text-white break-words">{pickName(exercise.name, lang)}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span>{t('{done}/{total} sets', { done: completedSets, total: exercise.sets.length })}</span>
              {totalVolume > 0 && <span className="text-emerald-600 dark:text-emerald-400 font-medium">• {fmtWt(totalVolume, unit).toLocaleString()} {t('vol')}</span>}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="ghost" size="sm" onClick={() => setEditingNotes(exercise.notes || '')}>
            📝
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onAddSet(exercise.id)}>
            {t('+ Set')}
          </Button>
          <Button variant="danger" size="sm" onClick={() => onRemoveExercise(exercise.id)}>
            🗑️
          </Button>
        </div>
      </div>

      {/* Sets */}
      <div className="space-y-2 mb-4">
        {exercise.sets.map((set, setIndex) => (
          <SetRow
            key={set.id}
            set={set}
            setIndex={setIndex}
            exerciseId={exercise.id}
            onUpdate={onUpdateSet}
            onRemove={onRemoveSet}
            onStartRestTimer={onStartRestTimer}
          />
        ))}
      </div>

      {/* Add Set Button */}
      <Button variant="secondary" size="sm" className="w-full" onClick={() => onAddSet(exercise.id)}>
        {t('+ Add Set')}
      </Button>

      {/* Exercise Notes */}
      {(exercise.notes || editingNotes !== null) && (
        <div className="mt-4">
          {editingNotes !== null ? (
            <div className="flex gap-2">
              <textarea
                ref={notesInputRef}
                value={editingNotes}
                onChange={(e) => setEditingNotes(e.target.value)}
                onBlur={() => { if (editingNotes !== null) { onSetNotes(editingNotes); setEditingNotes(null); } }}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); notesInputRef.current?.blur(); } }}
                className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none min-h-[60px]"
                placeholder={t('Exercise notes...')}
                autoFocus
              />
              <Button size="sm" onClick={() => { onSetNotes(editingNotes); setEditingNotes(null); }}>
                {t('Save')}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setEditingNotes(null)}>
                {t('Cancel')}
              </Button>
            </div>
          ) : (
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <p className="text-sm text-slate-600 dark:text-slate-400 whitespace-pre-wrap">{exercise.notes}</p>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

function SetRow({ 
  set, 
  setIndex, 
  exerciseId,
  onUpdate,
  onRemove,
  onStartRestTimer,
}: {
  set: WorkoutSet;
  setIndex: number;
  exerciseId: string;
  onUpdate: (exerciseId: string, setId: string, updates: Partial<WorkoutSet>) => void;
  onRemove: (exerciseId: string, setId: string) => void;
  onStartRestTimer: (exerciseId: string, setId: string, seconds?: number) => void;
}) {
  const [reps, setReps] = useState(set.reps);
  const [weight, setWeight] = useState(set.weight);
  const [rpe, setRpe] = useState(set.rpe || '');
  const [completed, setCompleted] = useState(set.completed);
  const unit = useStore((s) => s.userData.unit);
  const t = useT();

  const handleChange = (field: 'reps' | 'weight' | 'rpe' | 'completed', value: number | string | boolean) => {
    const updates: Partial<WorkoutSet> = { [field]: value };
    onUpdate(exerciseId, set.id, updates);
    
    // Update local state
    if (field === 'reps') setReps(value as number);
    else if (field === 'weight') setWeight(value as number);
    else if (field === 'rpe') setRpe(value as string);
    else if (field === 'completed') setCompleted(value as boolean);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
      <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
        <span className="w-8 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
          {setIndex + 1}
        </span>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => handleChange('completed', e.target.checked)}
            className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
          />
          <span className={`text-sm font-medium ${completed ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>
            {t('Done')}
          </span>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3 flex-1">
        <div className="w-20">
          <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">{t('Reps')}</label>
          <input
            type="number"
            min="1"
            max="100"
            value={reps}
            onChange={(e) => handleChange('reps', parseInt(e.target.value) || 0)}
            className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        
        <div className="w-24">
          <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">{t('Weight ({unit})', { unit })}</label>
          <input
            type="number"
            min="0"
            max="500"
            step="0.5"
            value={fmtWt(weight, unit)}
            onChange={(e) => handleChange('weight', toKg(parseFloat(e.target.value) || 0, unit))}
            className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="w-20">
          <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">RIR</label>
          <input
            type="number"
            min="0"
            max="10"
            value={rpe}
            onChange={(e) => handleChange('rpe', e.target.value ? parseInt(e.target.value) : '')}
            className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="–"
          />
        </div>

        <div className="w-24">
          <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">{t('Volume')}</label>
          <div className="px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 text-center text-sm font-mono text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-slate-700">
            {completed && weight > 0 ? fmtWt(weight * reps, unit).toLocaleString() : '–'}
          </div>
        </div>

        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => onStartRestTimer(exerciseId, set.id, 120)}
          className="shrink-0"
        >
          ⏱️
        </Button>
        <Button 
          variant="danger" 
          size="sm" 
          onClick={() => onRemove(exerciseId, set.id)}
          className="shrink-0"
        >
          🗑️
        </Button>
      </div>
    </div>
  );
}
