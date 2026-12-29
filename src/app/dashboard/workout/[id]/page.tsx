'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { getWorkoutSession, getUserData } from '@/lib/storage';
import { Button, Card, CardTitle } from '@/components/ui';
import { WorkoutSession } from '@/types';
import { fmtWt } from '@/lib/units';
import { localeTag, pickName, useLang, useT } from '@/lib/i18n';
import { playChime, startVibrateLoop, stopVibrateLoop } from '@/lib/alarm';

export default function WorkoutDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { userData } = useStore();
  const t = useT();
  const lang = useLang();
  const unit = userData.unit;
  const [workout, setWorkout] = useState<WorkoutSession | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);
  const [timerDone, setTimerDone] = useState(false);
  const endsAtRef = useRef<number | null>(null);
  const id = params.id;

  useEffect(() => {
    const fetchWorkout = async () => {
      if (!id) {
        router.push('/dashboard/workout');
        return;
      }

      let found = userData.workouts.find(w => w.id === id);
      if (!found) {
        found = await getWorkoutSession(id);
      }
      // Sample data and imports keep sessions in userData only; check it before redirecting.
      if (!found) {
        found = (await getUserData()).workouts.find(w => w.id === id);
      }
      if (found) {
        setWorkout(found);
      } else {
        router.push('/dashboard/workout');
      }
    };
    fetchWorkout();
  }, [id, router, userData.workouts]);

  // Countdown from a Date.now() deadline so it survives the screen being off.
  useEffect(() => {
    if (!isRunning || endsAtRef.current === null) return;
    const tick = () => {
      const left = Math.max(0, Math.ceil(((endsAtRef.current ?? 0) - Date.now()) / 1000));
      setRemainingTime(left);
      if (left <= 0) {
        endsAtRef.current = null;
        setIsRunning(false);
        setTimerDone(true);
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
  }, [isRunning]);

  // Chime once and vibrate continuously until the user starts or resets the timer.
  useEffect(() => {
    if (!timerDone) return;
    playChime();
    startVibrateLoop();
    return stopVibrateLoop;
  }, [timerDone]);

  const startTimer = () => {
    if (isRunning) return;
    setTimerDone(false);
    // Seed from workout duration only when the user presses Start — never on page load
    const seed = remainingTime > 0 ? remainingTime : (workout?.duration ?? 0) * 60;
    if (seed <= 0) return;
    endsAtRef.current = Date.now() + seed * 1000;
    setRemainingTime(seed);
    setIsRunning(true);
  };

  const stopTimer = () => {
    if (isRunning) {
      setIsRunning(false);
      endsAtRef.current = null;
    }
  };

  const resetTimer = () => {
    stopTimer();
    setTimerDone(false);
    setRemainingTime(0);
  };

  if (!workout) {
    return (
      <div className="max-w-3xl mx-auto text-center py-12">
        <p className="text-slate-500 dark:text-slate-400">{t('Workout not found')}</p>
        <Button onClick={() => router.push('/dashboard/workout')} className="mt-4">
          {t('Back')}
        </Button>
      </div>
    );
  }

  const date = new Date(workout.startedAt);
  const endedAt = workout.endedAt ? new Date(workout.endedAt) : null;
  const workoutDay = workout.workoutDayId
    ? userData.workoutDays.find(d => d.id === workout.workoutDayId)
    : undefined;
  const totalVolume = workout.exercises.reduce((sum, ex) =>
    sum + ex.sets.filter(s => s.completed).reduce((s, set) => s + set.weight * set.reps, 0), 0);
  const totalSets = workout.exercises.reduce((sum, ex) =>
    sum + ex.sets.filter(s => s.completed).length, 0);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {t('Workout Details')}
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-500 dark:text-slate-400">
            <span>{date.toLocaleDateString(localeTag(lang), {
              weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
            })}</span>
            <span>•</span>
            <span>{date.toLocaleTimeString(localeTag(lang), { hour: '2-digit', minute: '2-digit' })}</span>
            {endedAt && (
              <>
                <span>•</span>
                <span>{t('Ended')} {endedAt.toLocaleTimeString(localeTag(lang), { hour: '2-digit', minute: '2-digit' })}</span>
              </>
            )}
            {workoutDay && (
              <>
                <span>•</span>
                <span className="font-medium text-emerald-600 dark:text-emerald-400">{pickName(workoutDay.name, lang)}</span>
              </>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          {!isRunning && (
            <Button variant="secondary" onClick={startTimer}>
              ⏱️ {t('Start Timer')}
            </Button>
          )}
          {isRunning && (
            <Button variant="ghost" onClick={stopTimer}>
              ⏸️ {t('Pause Timer')}
            </Button>
          )}
          <Button variant="ghost" onClick={resetTimer}>
            {t('🔄 Reset')}
          </Button>
          <Button onClick={() => router.back()}>
            ← {t('Back')}
          </Button>
        </div>
      </div>

      {/* Timer Display — visible while running, paused, or ringing; hidden after reset */}
      {(remainingTime > 0 || timerDone) && (
        <Card variant="outlined" padding="md" className="text-center">
          <div className={`text-5xl font-bold mb-2 ${timerDone ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
            {timerDone ? t("Time's up!") : `${Math.floor(remainingTime / 60)}:${String(remainingTime % 60).padStart(2, '0')}`}
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {timerDone ? t('Press Start to go again') : isRunning ? t('Timer counting down') : t('Timer paused')}
          </p>
        </Card>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard title={t('Duration')} value={`${Math.floor((workout.duration || 0) / 60)}:${String((workout.duration || 0) % 60).padStart(2, '0')} min`} icon="⏱️" />
        <StatCard title={t('Exercises')} value={workout.exercises.length} icon="🏋️" />
        <StatCard title={t('Completed Sets')} value={totalSets} icon="✅" />
        <StatCard title={t('Total Volume')} value={`${fmtWt(totalVolume, unit).toLocaleString()} ${unit}`} icon="📊" />
        <StatCard title={t('Calories (est.)')} value={workout.estimatedCalories || 0} icon="🔥" />
        <StatCard title={t('Notes')} value={workout.notes ? '✓' : '–'} icon="📝" />
      </div>

      {workout.notes && (
        <Card variant="outlined" padding="md">
          <CardTitle className="mb-2">{t('Workout Notes')}</CardTitle>
          <p className="text-slate-600 dark:text-slate-400 whitespace-pre-wrap">{workout.notes}</p>
        </Card>
      )}

      <div className="space-y-4">
        {workout.exercises.map((exercise, exerciseIndex) => (
          <Card variant="outlined" padding="md" key={exercise.id}>
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 font-bold text-lg shrink-0">
                  {exerciseIndex + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{pickName(exercise.name, lang)}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {t('{done}/{total} sets', { done: exercise.sets.filter(s => s.completed).length, total: exercise.sets.length })}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm text-slate-500 dark:text-slate-400">{t('Volume')}</p>
                <p className="font-bold text-emerald-600 dark:text-emerald-400">
                  {fmtWt(exercise.sets.filter(s => s.completed).reduce((sum, s) => sum + s.weight * s.reps, 0), unit).toLocaleString()}
                </p>
              </div>
            </div>

            {exercise.notes && (
              <div className="mb-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <p className="text-sm text-slate-600 dark:text-slate-400 whitespace-pre-wrap">{exercise.notes}</p>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
                    <th className="pb-2 pr-4 w-12">{t('#Set')}</th>
                    <th className="pb-2 pr-4 text-center">{t('Status')}</th>
                    <th className="pb-2 pr-4 text-center">{t('Reps')}</th>
                    <th className="pb-2 pr-4 text-center">{t('Weight ({unit})', { unit })}</th>
                    <th className="pb-2 pr-4 text-center">RIR</th>
                    <th className="pb-2 text-center">{t('Volume')}</th>
                  </tr>
                </thead>
                <tbody>
                  {exercise.sets.map((set, setIndex) => (
                    <tr key={set.id} className={`border-b border-slate-100 dark:border-slate-800 ${set.completed ? '' : 'opacity-50'}`}>
                      <td className="py-2 font-medium text-slate-900 dark:text-white">{setIndex + 1}</td>
                      <td className="py-2 text-center">
                        {set.completed ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300">
                            {t('✓ Done')}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                            {t('Skipped')}
                          </span>
                        )}
                      </td>
                      <td className="py-2 text-center font-mono">{set.reps}</td>
                      <td className="py-2 text-center font-mono">{fmtWt(set.weight, unit)} {unit}</td>
                      <td className="py-2 text-center">{set.rpe || '–'}</td>
                      <td className="py-2 text-center font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                        {set.completed && set.weight > 0 ? fmtWt(set.weight * set.reps, unit).toLocaleString() : '–'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string; value: string | number; icon: string }) {
  return (
    <Card variant="outlined" padding="md" className="text-center">
      <div className="text-2xl mb-1">{icon}</div>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{title}</p>
      <p className="text-xl font-bold text-slate-900 dark:text-white">{value}</p>
    </Card>
  );
}
