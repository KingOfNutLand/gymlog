'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { getLastBackupAt } from '@/lib/storage';
import { Button, Card, CardTitle } from '@/components/ui';
import { formatDistanceToNow } from 'date-fns';
import { BodyMeasurement } from '@/types';
import { fmtWt, fromKg } from '@/lib/units';
import { dateLocale, localeTag, pickName, useLang, useMuscle, useT } from '@/lib/i18n';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: string;
  trend?: { value: number; label: string };
  href?: string;
}

function StatCard({ title, value, subtitle, icon, trend, href }: StatCardProps) {
  const t = useT();
  return (
    <Card variant="outlined" padding="md" className="group h-full hover-lift">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{title}</p>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">{value}</span>
            {subtitle && <span className="text-xs font-medium text-slate-400 dark:text-slate-500 self-end mb-1">{subtitle}</span>}
          </div>
          {trend && (
            <div className="mt-2 flex items-center gap-1 text-sm">
              <span className={trend.value > 0 ? 'text-emerald-600' : trend.value < 0 ? 'text-red-600' : 'text-slate-400'}>
                {trend.value > 0 ? '↑' : trend.value < 0 ? '↓' : '→'} {Math.abs(trend.value).toLocaleString()}
              </span>
              <span className="text-slate-500 dark:text-slate-400">{trend.label}</span>
            </div>
          )}
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-2xl shadow-[inset_0_0_0_1px_rgb(16_185_129/0.15)] transition-transform duration-200 group-hover:scale-105 dark:bg-emerald-900/25">
          {icon}
        </div>
      </div>
      {href && (
        <Link href={href} className="mt-4 block text-center text-sm font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
          {t('View details →')}
        </Link>
      )}
    </Card>
  );
}

/** Minimal line chart; stroke follows the parent's text color via currentColor. */
function Sparkline({ values, className = '' }: { values: number[]; className?: string }) {
  if (values.length < 2) return null;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min;
  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * 100;
      const y = span === 0 ? 15 : 26 - ((v - min) / span) * 22;
      return `${x},${y}`;
    })
    .join(' ');
  return (
    <svg
      viewBox="0 0 100 30"
      preserveAspectRatio="none"
      className={`h-6 w-full ${className}`}
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const fmtNum = (v: number, decimals: number) => String(Number(v.toFixed(decimals)));

// Backup status lives in localStorage; undefined on the server, null = never backed up.
const subscribeBackup = () => () => {};
const getBackupClient = () => getLastBackupAt();
const getBackupServer = () => undefined;

/** One metric row: latest value, sparkline, change since first measurement. */
function TrendRow({ label, series, unit, className = '', decimals = 1 }: {
  label: string;
  series: { v: number }[];
  unit: string;
  className?: string;
  decimals?: number;
}) {
  const t = useT();
  if (series.length === 0) return null;
  const latest = series[series.length - 1].v;
  const delta = Math.round((latest - series[0].v) * 10) / 10;

  return (
    <div className="py-2.5 border-b border-slate-100 dark:border-slate-800 last:border-0">
      <div className="flex items-center justify-between gap-3">
        <span className="font-medium text-slate-900 dark:text-white">{label}</span>
        <span className="font-bold text-slate-900 dark:text-white">
          {fmtNum(latest, decimals)} {unit}
        </span>
      </div>
      <div className="mt-1.5 flex items-center gap-3">
        <Sparkline values={series.map((s) => s.v)} className={`flex-1 ${className}`} />
        <span
          className="shrink-0 text-xs text-slate-500 dark:text-slate-400"
          title={t('Change since your first measurement')}
        >
          {delta > 0 ? '↑' : delta < 0 ? '↓' : '→'} {fmtNum(Math.abs(delta), decimals)} {unit}
        </span>
      </div>
    </div>
  );
}

function EmptyState() {
  const loadSampleData = useStore((s) => s.loadSampleData);
  const t = useT();
  const [loadingSample, setLoadingSample] = useState(false);

  const handleLoadSample = async () => {
    if (!confirm(t('Load 8 weeks of sample workout history? This replaces your current workout days.'))) return;
    setLoadingSample(true);
    try {
      await loadSampleData();
    } finally {
      setLoadingSample(false);
    }
  };

  return (
    <Card variant="outlined" padding="lg" className="text-center">
      <div className="text-6xl mb-4">🏋️</div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
        {t('Welcome to GymLog')}
      </h2>
      <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
        {t('Start logging your first workout to track progress, analyze data, and achieve your muscle-building goals')}
      </p>
      <Link href="/dashboard/workout" className="inline-block">
        <Button size="lg" className="w-full sm:w-auto">
          {t('Start Workout')}
        </Button>
      </Link>
      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={handleLoadSample}
          disabled={loadingSample}
          className="text-sm font-medium text-slate-500 underline underline-offset-4 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 disabled:opacity-50"
        >
          {loadingSample ? t('Loading…') : t('or load sample data')}
        </button>
        <Link href="/dashboard/exercises" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
          📚 {t('Browse Exercise Library')}
        </Link>
        <Link href="/dashboard/progress" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
          📈 {t('View Progress')}
        </Link>
      </div>
    </Card>
  );
}

function LatestWorkout() {
  const { userData } = useStore();
  const t = useT();
  const lang = useLang();
  const unit = userData.unit;
  const latestWorkout = userData.workouts[0];

  if (!latestWorkout) return null;

  const date = new Date(latestWorkout.startedAt);

  return (
    <Card variant="outlined" padding="md">
      <div className="flex items-start justify-between mb-4">
        <CardTitle>{t('Latest Workout')}</CardTitle>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {formatDistanceToNow(date, { addSuffix: true, locale: dateLocale(lang) })}
        </span>
      </div>

      <div className="space-y-3">
        {latestWorkout.exercises.map((exercise) => (
          <div key={exercise.id} className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">{pickName(exercise.name, lang)}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {exercise.sets.filter(s => s.completed).length} {t('sets')} •{' '}
                {fmtWt(exercise.sets.reduce((sum, s) => sum + (s.completed ? s.weight * s.reps : 0), 0), unit).toLocaleString()} {unit} {t('Volume')}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <Link href="/dashboard/workout" className="flex-1">
          <Button variant="ghost" className="w-full">
            {t('New Workout')}
          </Button>
        </Link>
        <Link href="/dashboard/progress" className="flex-1">
          <Button variant="secondary" className="w-full">
            {t('View Details')}
          </Button>
        </Link>
      </div>
    </Card>
  );
}

function QuickActions() {
  const t = useT();
  const actions = [
    { href: '/dashboard/workout', label: t('Start Workout'), icon: '🏋️', primary: true },
    { href: '/dashboard/exercises', label: t('Exercise Library'), icon: '📚', primary: false },
    { href: '/dashboard/progress', label: t('Progress'), icon: '📈', primary: false },
    { href: '/dashboard/settings', label: t('Settings'), icon: '⚙️', primary: false },
  ];

  return (
    <Card variant="outlined" padding="md">
      <CardTitle className="mb-4">{t('Quick Actions')}</CardTitle>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {actions.map((action) => (
          <Link key={action.href} href={action.href}>
            <Button variant={action.primary ? 'primary' : 'secondary'} className="w-full h-24 flex flex-col gap-2">
              <span className="text-3xl">{action.icon}</span>
              <span className="text-sm font-medium">{action.label}</span>
            </Button>
          </Link>
        ))}
      </div>
    </Card>
  );
}

function PersonalRecords() {
  const { userData } = useStore();
  const t = useT();
  const lang = useLang();
  const unit = userData.unit;

  // Best e1RM (Epley formula), heaviest single, and best set volume per exercise.
  const prMap = new Map<string, { name: { th: string; en: string }; heaviest: number; bestVolume: number; e1rm: number }>();

  for (const workout of userData.workouts) {
    for (const exercise of workout.exercises) {
      for (const set of exercise.sets) {
        if (!set.completed || set.weight <= 0) continue;
        const e1rm = set.weight * (1 + set.reps / 30);
        const current = prMap.get(exercise.exerciseId) ?? {
          name: exercise.name,
          heaviest: 0,
          bestVolume: 0,
          e1rm: 0,
        };
        current.heaviest = Math.max(current.heaviest, set.weight);
        current.bestVolume = Math.max(current.bestVolume, set.weight * set.reps);
        current.e1rm = Math.max(current.e1rm, e1rm);
        prMap.set(exercise.exerciseId, current);
      }
    }
  }

  const prs = Array.from(prMap.entries())
    .sort((a, b) => b[1].e1rm - a[1].e1rm)
    .slice(0, 5);

  if (prs.length === 0) return null;

  return (
    <Card variant="outlined" padding="md">
      <CardTitle className="mb-1">{t('Personal Records')}</CardTitle>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{t('Ranked by estimated 1-rep max (Epley)')}</p>
      <div className="space-y-3">
        {prs.map(([exerciseId, pr], index) => (
          <div key={exerciseId} className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 font-bold shrink-0">
                {index + 1}
              </span>
              <span className="font-medium text-slate-900 dark:text-white truncate">{pickName(pr.name, lang)}</span>
            </div>
            <div className="text-right shrink-0">
              <p className="font-semibold text-slate-900 dark:text-white">
                {fmtWt(pr.e1rm, unit)} {unit} <span className="text-xs font-medium text-slate-400 dark:text-slate-500">e1RM</span>
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('Heaviest')} {fmtWt(pr.heaviest, unit)} {unit} · {t('Vol')} {fmtWt(pr.bestVolume, unit).toLocaleString()} {unit}
              </p>
            </div>
          </div>
        ))}
      </div>
      <Link href="/dashboard/progress" className="mt-4 block text-center text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
        {t('View All Records →')}
      </Link>
    </Card>
  );
}

export default function DashboardPage() {
  const { userData, refreshData, isWorkoutActive, currentWorkout, repeatLastWorkout, allExercises } = useStore();
  const router = useRouter();
  const t = useT();
  const lang = useLang();
  const muscle = useMuscle();
  const unit = userData.unit;
  const [now] = useState(() => Date.now());
  const lastBackup = useSyncExternalStore<number | null | undefined>(
    subscribeBackup,
    getBackupClient,
    getBackupServer,
  );

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const stats = useMemo(() => {
    const DAY = 24 * 60 * 60 * 1000;
    const startOfDay = (ts: number) => { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); };
    const weekAgo = now - 7 * DAY;
    const twoWeeksAgo = now - 14 * DAY;

    let totalSets = 0;
    let totalVolume = 0;
    let totalDuration = 0;
    // Rolling 7-day window vs the 7 days before it, for "vs last week" deltas.
    let recentWorkouts = 0, priorWorkouts = 0;
    let recentSets = 0, priorSets = 0;
    let recentVolume = 0, priorVolume = 0;
    let recentDuration = 0, priorDuration = 0;

    for (const workout of userData.workouts) {
      const mins = workout.duration || 0;
      let sets = 0;
      let volume = 0;
      for (const exercise of workout.exercises) {
        for (const set of exercise.sets) {
          if (set.completed) {
            sets++;
            volume += set.weight * set.reps;
          }
        }
      }
      totalSets += sets;
      totalVolume += volume;
      totalDuration += mins;

      if (workout.startedAt >= weekAgo) {
        recentWorkouts++; recentSets += sets; recentVolume += volume; recentDuration += mins;
      } else if (workout.startedAt >= twoWeeksAgo) {
        priorWorkouts++; priorSets += sets; priorVolume += volume; priorDuration += mins;
      }
    }

    // Streak: consecutive calendar days with ≥1 workout; today may still be untrained.
    const trainedDays = new Set(userData.workouts.map(w => startOfDay(w.startedAt)));
    let streak = 0;
    let cursor = startOfDay(now);
    if (!trainedDays.has(cursor)) cursor -= DAY;
    while (trainedDays.has(cursor)) {
      streak++;
      cursor -= DAY;
    }

    // Next up: the workout day after the one used in the most recent session (rotation).
    const lastDayId = userData.workouts[0]?.workoutDayId;
    const nextDay = userData.workoutDays.length
      ? userData.workoutDays[((lastDayId ? userData.workoutDays.findIndex(d => d.id === lastDayId) : -1) + 1) % userData.workoutDays.length]
      : undefined;

    // Daily volume for the last 14 calendar days (today last).
    const volumeByDay = new Map<number, number>();
    for (const w of userData.workouts) {
      const key = startOfDay(w.startedAt);
      volumeByDay.set(key, (volumeByDay.get(key) ?? 0) + w.totalVolume);
    }
    const today = startOfDay(now);
    const daily14 = Array.from({ length: 14 }, (_, i) => {
      const d = new Date(today);
      d.setDate(d.getDate() - (13 - i));
      return { key: d.getTime(), dom: d.getDate(), volume: volumeByDay.get(d.getTime()) ?? 0 };
    });

    // Primary-muscle volume over the last 30 days, top 6.
    const exMeta = new Map(allExercises.map(e => [e.id, e]));
    const muscleVol = new Map<string, number>();
    const monthAgo = now - 30 * DAY;
    for (const w of userData.workouts) {
      if (w.startedAt < monthAgo) continue;
      for (const ex of w.exercises) {
        const vol = ex.sets.reduce((a, s) => a + (s.completed ? s.weight * s.reps : 0), 0);
        if (vol <= 0) continue;
        for (const m of exMeta.get(ex.exerciseId)?.primaryMuscles ?? []) {
          muscleVol.set(m, (muscleVol.get(m) ?? 0) + vol);
        }
      }
    }
    const muscles = Array.from(muscleVol, ([name, volume]) => ({ name, volume }))
      .sort((a, b) => b.volume - a.volume)
      .slice(0, 6);

    return {
      recentWorkouts,
      priorWorkouts,
      recentSets,
      priorSets,
      recentVolume,
      priorVolume,
      recentDuration,
      priorDuration,
      streak,
      nextDayName: nextDay ? pickName(nextDay.name, lang) : undefined,
      totalSets,
      totalVolume,
      totalDuration,
      daily14,
      muscles,
    };
  }, [userData, now, allExercises, lang]);

  const measureSeries = useMemo(() => {
    const sorted = [...userData.bodyMeasurements].sort((a, b) => a.date - b.date);
    const pick = (get: (m: BodyMeasurement) => number | undefined) =>
      sorted.filter(m => get(m) !== undefined).map(m => ({ v: get(m) as number }));
    return {
      weight: pick(m => m.weight),
      bodyFat: pick(m => m.bodyFat),
      waist: pick(m => m.waist),
    };
  }, [userData.bodyMeasurements]);

  if (userData.workouts.length === 0) {
    return (
      <div className="space-y-6">
        <EmptyState />
      </div>
    );
  }

  const lastWorkout = userData.workouts[0];
  const lastDay = lastWorkout.workoutDayId
    ? userData.workoutDays.find(d => d.id === lastWorkout.workoutDayId)
    : undefined;
  const repeatInfo = !isWorkoutActive && lastWorkout && lastWorkout.exercises.length > 0
    ? {
        name: lastDay ? pickName(lastDay.name, lang) : t('Last workout'),
        count: lastWorkout.exercises.length,
        when: lastWorkout.startedAt,
      }
    : null;

  const handleRepeat = () => {
    repeatLastWorkout();
    router.push('/dashboard/workout');
  };

  const maxDaily = Math.max(...stats.daily14.map(d => d.volume), 0);
  const maxMuscle = stats.muscles[0]?.volume ?? 0;
  const hasMeasurements = measureSeries.weight.length + measureSeries.bodyFat.length + measureSeries.waist.length > 0;
  const formatWhen = (ts: number) =>
    formatDistanceToNow(new Date(ts), { addSuffix: true, locale: dateLocale(lang) });

  return (
    <div className="space-y-6">
      {/* Never-backed-up warning */}
      {lastBackup === null && (
        <div
          role="status"
          className="flex flex-wrap items-center gap-3 rounded-2xl border border-amber-300/70 bg-amber-50/80 px-4 py-3 dark:border-amber-500/40 dark:bg-amber-900/20"
        >
          <span className="text-xl" aria-hidden>⚠️</span>
          <p className="flex-1 min-w-48 text-sm text-amber-900 dark:text-amber-100">
            {t("You've never exported a backup — your history lives only in this browser.")}
          </p>
          <Link
            href="/dashboard/settings"
            className="text-sm font-semibold text-amber-800 underline underline-offset-4 dark:text-amber-200"
          >
            {t('Back up now →')}
          </Link>
        </div>
      )}

      {/* Resume in-progress workout */}
      {isWorkoutActive && currentWorkout && (
        <Link href="/dashboard/workout" className="block">
          <Card
            variant="outlined"
            padding="md"
            className="hover-lift flex flex-wrap items-center gap-4 border-emerald-500/40 bg-emerald-50/60 dark:bg-emerald-900/15"
          >
            <span className="relative flex h-3 w-3 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-900 dark:text-white">{t('Workout in progress')}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {t('Started')} {formatWhen(currentWorkout.startedAt)}
              </p>
            </div>
            <Button>{t('Resume →')}</Button>
          </Card>
        </Link>
      )}

      {/* One-tap repeat of the most recent session */}
      {repeatInfo && (
        <Card variant="outlined" padding="md" className="hover-lift">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-2xl shadow-[inset_0_0_0_1px_rgb(16_185_129/0.15)] dark:bg-emerald-900/25">
              🔁
            </span>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-900 dark:text-white">{t('Repeat last workout')}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                {repeatInfo.name} · {t('{n} exercises', { n: repeatInfo.count })} · {formatWhen(repeatInfo.when)}
              </p>
            </div>
            <Button onClick={handleRepeat}>{t('Start →')}</Button>
          </div>
        </Card>
      )}

      {/* Weekly loop: streak, goal progress, next workout day */}
      <Card variant="outlined" padding="md">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-2xl" aria-hidden>🔥</span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{t('Streak')}</p>
              <p className="text-xl font-extrabold text-slate-900 dark:text-white">
                {stats.streak === 1 ? t('1 day') : t('{n} days', { n: stats.streak })}
              </p>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="font-medium text-slate-600 dark:text-slate-300">{t('Last 7 days')}</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">{t('{n}/3 sessions', { n: stats.recentWorkouts })}</span>
            </div>
            <div
              className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"
              role="progressbar"
              aria-valuenow={stats.recentWorkouts}
              aria-valuemin={0}
              aria-valuemax={3}
              aria-label={t('Weekly session goal')}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
                style={{ width: `${Math.min(100, (stats.recentWorkouts / 3) * 100)}%` }}
              />
            </div>
          </div>
          {stats.nextDayName && (
            <div className="sm:text-right shrink-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{t('Next up')}</p>
              <p className="font-semibold text-emerald-600 dark:text-emerald-400">{stats.nextDayName}</p>
            </div>
          )}
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title={t('Workouts This Week')}
          value={stats.recentWorkouts}
          subtitle={t('sessions')}
          icon="📅"
          trend={{ value: stats.recentWorkouts - stats.priorWorkouts, label: t('vs last week') }}
          href="/dashboard/workout"
        />
        <StatCard
          title={t('Total Sets')}
          value={stats.totalSets.toLocaleString()}
          subtitle={t('sets')}
          icon="🔢"
          trend={{ value: stats.recentSets - stats.priorSets, label: t('vs last week') }}
          href="/dashboard/progress"
        />
        <StatCard
          title={t('Total Volume')}
          value={fmtWt(stats.totalVolume, unit).toLocaleString()}
          subtitle={t('{unit}×reps', { unit })}
          icon="📊"
          trend={{ value: fmtWt(stats.recentVolume - stats.priorVolume, unit), label: t('vs last week') }}
          href="/dashboard/progress"
        />
        <StatCard
          title={t('Total Training Time')}
          value={Math.round(stats.totalDuration / 60)}
          subtitle={t('hours')}
          icon="⏱️"
          trend={{ value: Math.round((stats.recentDuration - stats.priorDuration) / 60), label: t('vs last week') }}
          href="/dashboard/progress"
        />
      </div>

      {/* Training charts: last 14 days + muscle split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="outlined" padding="md">
          <CardTitle className="mb-1">{t('Volume · Last 14 Days')}</CardTitle>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
            {fmtWt(stats.daily14.reduce((a, d) => a + d.volume, 0), unit).toLocaleString()} {unit} {t('total')}
          </p>
          <div className="flex items-end gap-1.5 h-32" role="img" aria-label={t('Daily workout volume for the last 14 days')}>
            {stats.daily14.map((d) => (
              <div
                key={d.key}
                className="flex-1 rounded-t bg-emerald-500/85 transition-colors hover:bg-emerald-400"
                style={{ height: `${maxDaily ? Math.max((d.volume / maxDaily) * 100, d.volume > 0 ? 4 : 0) : 0}%` }}
                title={`${new Date(d.key).toLocaleDateString(localeTag(lang), { month: 'short', day: 'numeric' })} · ${fmtWt(d.volume, unit).toLocaleString()} ${unit}`}
              />
            ))}
          </div>
          <div className="mt-1.5 flex gap-1.5">
            {stats.daily14.map((d, i) => (
              <span
                key={d.key}
                className={`flex-1 text-center text-[10px] ${i === 13 ? 'font-bold text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'}`}
              >
                {d.dom}
              </span>
            ))}
          </div>
        </Card>

        <Card variant="outlined" padding="md">
          <CardTitle className="mb-1">{t('Volume by Muscle · Last 30 Days')}</CardTitle>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{t('Primary muscle share')}</p>
          {stats.muscles.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">{t('No volume in the last 30 days')}</p>
          ) : (
            <div className="space-y-3">
              {stats.muscles.map((m) => (
                <div key={m.name}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700 dark:text-slate-300">{muscle(m.name)}</span>
                    <span className="text-slate-500 dark:text-slate-400">{fmtWt(m.volume, unit).toLocaleString()} {unit}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
                      style={{ width: `${maxMuscle ? (m.volume / maxMuscle) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <LatestWorkout />
          <PersonalRecords />
        </div>

        <div className="space-y-6">
          {/* Body trends: weight, body fat, waist with sparklines */}
          <Card variant="outlined" padding="md">
            <CardTitle className="mb-1">{t('Body Trends')}</CardTitle>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{t('Since your first measurement')}</p>
            {hasMeasurements ? (
              <div>
                <TrendRow label={t('Body Weight')} series={measureSeries.weight.map(s => ({ v: fromKg(s.v, unit) }))} unit={unit} className="text-emerald-500" />
                <TrendRow label={t('Body Fat')} series={measureSeries.bodyFat} unit="%" className="text-blue-500" />
                <TrendRow label={t('Waist')} series={measureSeries.waist} unit="cm" className="text-purple-500" />
              </div>
            ) : (
              <p className="py-4 text-center text-slate-500 dark:text-slate-400">{t('No body measurements yet')}</p>
            )}
            <Link href="/dashboard/settings" className="mt-4 block text-center text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
              {t('Log Measurements →')}
            </Link>
          </Card>

          <QuickActions />
        </div>
      </div>
    </div>
  );
}
