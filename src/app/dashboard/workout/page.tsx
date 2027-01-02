'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { fmtWt, toKg } from '@/lib/units';
import { useStore } from '@/lib/store';
import { Button, Card, CardTitle, Input, Select, ExerciseItem, SetRow } from '@/components/ui';
import { WorkoutDay, WorkoutExercise, WorkoutSet } from '@/types';
import { localeTag, pickName, useLang, useMuscle, useT, musclesTh } from '@/lib/i18n';
import { playChime, startVibrateLoop, stopVibrateLoop, primeAlarmAudio, scheduleChime, cancelScheduledChime, getSharedAudioCtx } from '@/lib/alarm';
import { templates } from '@/lib/templates';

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
    addExerciseWithSets,
    moveExercise,
    addSet,
    updateSet,
    removeSet,
    reorderExercises,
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
  const [showTemplateModal, setShowTemplateModal] = useState(false);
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
  // True while rest timer is active; keeps the audio keep-alive alive.
  const [restTimerArmed, setRestTimerArmed] = useState(false);
  // True while countdown timer is active; keeps the audio keep-alive alive.
  const [countdownArmed, setCountdownArmed] = useState(false);
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const notesInputRef = useRef<HTMLTextAreaElement>(null);

  // Filter exercises from allExercises (includes custom)
  const filteredExercises = allExercises.filter(ex => 
    ex.name.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ex.name.th.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ex.primaryMuscles.some(m => 
      m.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lang === 'th' && musclesTh[m]?.toLowerCase().includes(searchQuery.toLowerCase()))
    )
  ).filter(ex => !selectedMuscle || ex.primaryMuscles.includes(selectedMuscle) || ex.secondaryMuscles.includes(selectedMuscle));

  // Muscle groups for filter dropdown - use English values but display translated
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
    // Reset armed states when alarm fires
    if (restTimerArmed) setRestTimerArmed(false);
    if (countdownArmed) setCountdownArmed(false);
    return stopVibrateLoop;
  }, [alarmOn]);

  // Keep a silent audio loop running while any timer is active so the audio
  // thread stays alive with the screen off, and the scheduled chime still fires.
  useEffect(() => {
    if (!restTimerArmed && !countdownArmed) return;
    const audioCtx = getSharedAudioCtx();
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    gain.gain.value = 0.00005; // inaudible keep-alive
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    return () => {
      osc.stop();
      gain.disconnect();
    };
  }, [restTimerArmed, countdownArmed]);

  // Countdown runs off its own deadline; pause simply stops tracking it.
  useEffect(() => {
    if (!countdownRunning || countdownEndsAt === null) return;
    const tick = () => {
      const left = Math.max(0, Math.ceil((countdownEndsAt - Date.now()) / 1000));
      setCountdownRemaining(left);
      if (left === 0) {
        setCountdownRunning(false);
        setCountdownDone(true);
      }
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [countdownRunning, countdownEndsAt]);

  // Rest timer for individual sets
  const handleStartRestTimer = (exerciseId: string, setId: string, seconds = defaultRestSeconds) => {
    setNow(Date.now());
    const endsAt = Date.now() + seconds * 1000;
    setRestTimer({ exerciseId, setId, endsAt });
    // Pre-arm audio in a user gesture + schedule the chime on the audio thread
    // so it fires on time even with the screen off and JS timers throttled.
    primeAlarmAudio();
    scheduleChime(endsAt);
    setRestTimerArmed(true);
  };

  const handleCancelRestTimer = () => {
    cancelScheduledChime();
    setRestTimer(null);
    setRestTimerArmed(false);
  };

  // Countdown timer (global, not per-set)
  const countdownSeed = (parseInt(countdownMinutes) || 0) * 60 + (parseInt(countdownSeconds) || 0);

  const handleCountdownStartPause = () => {
    if (countdownRunning) {
      // Pause: kill the chime scheduled on the audio thread so it stays silent.
      cancelScheduledChime();
      setCountdownRunning(false);
      setCountdownEndsAt(null);
      setCountdownArmed(false);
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
    setCountdownArmed(true);
  };

  const handleCountdownReset = () => {
    cancelScheduledChime();
    setCountdownRunning(false);
    setCountdownEndsAt(null);
    setCountdownDone(false);
    setCountdownRemaining(countdownSeed);
    setCountdownArmed(false);
  };

  const handleCountdownStop = () => {
    cancelScheduledChime();
    setCountdownDone(false);
    setCountdownEndsAt(null);
    setCountdownRemaining(0);
    setCountdownArmed(false);
  };

  const handleAddSet = (exerciseId: string) => {
    addSet(exerciseId);
  };

  const elapsedMs = workoutAccumulatedMs +
    (workoutTimerRunning && workoutLastResumeAt ? now - workoutLastResumeAt : 0);
  const elapsedSeconds = Math.max(0, Math.floor(elapsedMs / 1000));
  const totalSets = currentWorkout?.exercises.reduce((sum, ex) => sum + ex.sets.filter(s => s.completed).length, 0) ?? 0;
  const totalVolume = currentWorkout?.exercises.reduce((sum, ex) => 
    sum + ex.sets.filter(s => s.completed).reduce((s, set) => s + set.weight * set.reps, 0), 0) ?? 0;
  const activeDay = currentWorkout?.workoutDayId
    ? workoutDays.find(day => day.id === currentWorkout.workoutDayId)
    : undefined;

  const handleConfirmFinish = async () => {
    setShowFinishConfirm(false);
    const completed = await endWorkout();
    if (completed) router.push(`/dashboard/workout/${completed.id}`);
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
            <span>🏋️</span> {t('{n} exercises', { n: currentWorkout?.exercises.length ?? 0 })}
          </span>
          <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
            <span>🔢</span> {t('{n} sets', { n: totalSets })}
          </span>
          <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
            <span>📊</span> {fmtWt(totalVolume, unit).toLocaleString()} {t('vol')}
          </span>
        </div>
      </div>

      {/* Workout Notes */}
      <Card variant="outlined" padding="md">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-slate-900 dark:text-white">{t('Notes')}</h3>
          <Button variant="ghost" size="sm" onClick={() => setEditingNotes(currentWorkout?.notes || '')}>
            📝 {t(currentWorkout?.notes ? 'Edit' : 'Add')}
          </Button>
        </div>
        {(currentWorkout?.notes || editingNotes !== null) && (
          <div className="mt-4">
            {editingNotes !== null ? (
              <div className="flex gap-2">
                <textarea
                  ref={notesInputRef}
                  value={editingNotes}
                  onChange={(e) => setEditingNotes(e.target.value)}
                  onBlur={() => { if (editingNotes !== null && currentWorkout) { setWorkoutNotes(editingNotes); setEditingNotes(null); } }}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); notesInputRef.current?.blur(); } }}
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none min-h-[60px]"
                  placeholder={t('Workout notes...')}
                  autoFocus
                />
                <Button size="sm" onClick={() => { if (currentWorkout) { setWorkoutNotes(editingNotes); setEditingNotes(null); } }}>
                  {t('Save')}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setEditingNotes(null)}>
                  {t('Cancel')}
                </Button>
              </div>
            ) : (
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <p className="text-sm text-slate-600 dark:text-slate-400 whitespace-pre-wrap">{currentWorkout?.notes}</p>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Exercises */}
      {currentWorkout?.exercises.length === 0 ? (
        <Card variant="outlined" padding="lg" className="text-center">
          <div className="text-4xl mb-4">📋</div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
            {t('No exercises yet')}
          </h3>
          <p className="text-slate-500 dark:text-slate-400 mb-4">
            {t('Click “Add Exercise” to start logging')}
          </p>
          <div className="flex gap-3 justify-center">
            <Button onClick={() => setShowExerciseModal(true)} size="lg">
              {t('+ Add Exercise')}
            </Button>
            <Button variant="secondary" size="lg" onClick={() => setShowTemplateModal(true)}>
              {t('Templates')}
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {currentWorkout!.exercises.map((exercise, exerciseIndex) => (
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
              onReorderExercise={moveExercise}
            />
          ))}
        </div>
      )}

      {/* Exercise Selection Modal */}
      {showExerciseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowExerciseModal(false)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700 sticky top-0 bg-white dark:bg-slate-900 rounded-t-2xl">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {t('Select Exercise')}
              </h2>
              <button onClick={() => setShowExerciseModal(false)} className="p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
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

      {/* Template Selection Modal */}
      {showTemplateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowTemplateModal(false)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {t('Select Template')}
              </h2>
              <button onClick={() => setShowTemplateModal(false)} className="p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-slate-500 dark:text-slate-400 mb-4 text-sm">
              {t('Start from template?')} {t('This will clear current workout.')}
            </p>
            <div className="space-y-3">
              {templates.map((tmpl) => (
                <button
                  key={tmpl.id}
                  onClick={() => {
                    if (confirm(t('Clear current workout and load this template?'))) {
                      // Clear current workout first, then load template exercises
                      if (currentWorkout) {
                        // Remove all exercises from current workout
                        currentWorkout.exercises.forEach(ex => {
                          removeExerciseFromWorkout(ex.id);
                        });
                      }
                      // Load template exercises into current workout
                      if (currentWorkout) {
                        tmpl.exercises.forEach((ex) => {
                          addExerciseWithSets(ex.exerciseId, ex.sets || 3);
                        });
                      }
                      setShowTemplateModal(false);
                    }
                  }}
                  className="w-full text-left p-4 min-h-[60px] rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors active:bg-slate-100 dark:active:bg-slate-700"
                >
                  <p className="font-medium text-slate-900 dark:text-white">{pickName(tmpl.name, lang)}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {tmpl.exercises.length} {t('exercises')} • {tmpl.exercises.reduce((sum, e) => sum + (e.sets || 1), 0)} {t('sets')}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Rest Timer Modal */}
      {restTimer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={handleCancelRestTimer}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full p-6 sm:p-8 text-center pb-safe" onClick={(e) => e.stopPropagation()}>
            <div className="text-6xl mb-4">⏱️</div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {restTimerFinished ? t("Time's up!") : t('Rest')}
            </h3>
            <div className={`text-5xl font-mono tabular-nums mb-6 ${restTimerFinished ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
              {formatRestTime(restSeconds)}
            </div>
            <div className="flex gap-3 sm:gap-4">
              <Button variant={restTimerFinished ? 'danger' : 'secondary'} className="flex-1 min-h-[52px]" onClick={handleCancelRestTimer}>
                {restTimerFinished ? `⏹ ${t('Stop')}` : t('Cancel')}
              </Button>
              <Button variant={restTimerFinished ? 'secondary' : 'primary'} className="flex-1 min-h-[52px]" onClick={(e) => { e.stopPropagation(); setNow(Date.now()); setRestTimer(prev => prev ? { ...prev, endsAt: Date.now() + 60000 } : null); }}>
                {t('+1 min')}
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Finish Confirm Modal */}
      {showFinishConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowFinishConfirm(false)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 text-center pb-safe" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{t('Finish Workout')}</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">{t('Finish Confirmation', { n: totalSets })}</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Button variant="ghost" className="min-h-[48px]" onClick={() => setShowFinishConfirm(false)}>{t('Cancel')}</Button>
              <Button variant="primary" className="min-h-[48px]" onClick={handleConfirmFinish}>{t('Finish')}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}