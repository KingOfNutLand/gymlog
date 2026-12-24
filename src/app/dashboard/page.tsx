'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { Button, Card, CardTitle } from '@/components/ui';
import { formatDistanceToNow } from 'date-fns';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: string;
  trend?: { value: number; label: string };
  href?: string;
}

function StatCard({ title, value, subtitle, icon, trend, href }: StatCardProps) {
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
              <span className={trend.value >= 0 ? 'text-emerald-600' : 'text-red-600'}>
                {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}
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
          View details →
        </Link>
      )}
    </Card>
  );
}

function EmptyState() {
  return (
    <Card variant="outlined" padding="lg" className="text-center">
      <div className="text-6xl mb-4">🏋️</div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
        Welcome to GymLog
      </h2>
      <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
        Start logging your first workout to track progress, analyze data, and achieve your muscle-building goals
      </p>
      <Link href="/dashboard/workout" className="inline-block">
        <Button size="lg" className="w-full sm:w-auto">
          Start Workout
        </Button>
      </Link>
      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/dashboard/exercises" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
          📚 Browse Exercise Library
        </Link>
        <Link href="/dashboard/progress" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
          📈 View Progress
        </Link>
      </div>
    </Card>
  );
}

function LatestWorkout() {
  const { userData } = useStore();
  const latestWorkout = userData.workouts[0];

  if (!latestWorkout) return null;

  const date = new Date(latestWorkout.startedAt);

  return (
    <Card variant="outlined" padding="md">
      <div className="flex items-start justify-between mb-4">
        <CardTitle>Latest Workout</CardTitle>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {formatDistanceToNow(date, { addSuffix: true })}
        </span>
      </div>

      <div className="space-y-3">
        {latestWorkout.exercises.map((exercise) => (
          <div key={exercise.id} className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">{exercise.name.en}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {exercise.sets.filter(s => s.completed).length} sets •{' '}
                {exercise.sets.reduce((sum, s) => sum + (s.completed ? s.weight * s.reps : 0), 0)} kg volume
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <Link href="/dashboard/workout" className="flex-1">
          <Button variant="ghost" className="w-full">
            New Workout
          </Button>
        </Link>
        <Link href="/dashboard/progress" className="flex-1">
          <Button variant="secondary" className="w-full">
            View Details
          </Button>
        </Link>
      </div>
    </Card>
  );
}

function QuickActions() {
  const actions = [
    { href: '/dashboard/workout', label: 'Start Workout', icon: '🏋️', primary: true },
    { href: '/dashboard/exercises', label: 'Exercise Library', icon: '📚', primary: false },
    { href: '/dashboard/progress', label: 'Progress', icon: '📈', primary: false },
    { href: '/dashboard/settings', label: 'Settings', icon: '⚙️', primary: false },
  ];

  return (
    <Card variant="outlined" padding="md">
      <CardTitle className="mb-4">Quick Actions</CardTitle>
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

  // Calculate PRs from workout history
  const prMap = new Map<string, { weight: number; reps: number; date: number; exerciseId: string; exerciseName: string }>();

  for (const workout of userData.workouts) {
    for (const exercise of workout.exercises) {
      for (const set of exercise.sets) {
        if (set.completed) {
          const key = exercise.exerciseId;
          const current = prMap.get(key);
          const volume = set.weight * set.reps;
          const currentVolume = current ? current.weight * current.reps : 0;

          if (!current || volume > currentVolume) {
            prMap.set(key, {
              weight: set.weight,
              reps: set.reps,
              date: workout.startedAt,
              exerciseId: exercise.exerciseId,
              exerciseName: exercise.name.en,
            });
          }
        }
      }
    }
  }

  const prs = Array.from(prMap.values())
    .sort((a, b) => b.date - a.date)
    .slice(0, 5);

  if (prs.length === 0) return null;

  return (
    <Card variant="outlined" padding="md">
      <CardTitle className="mb-4">Recent Personal Records</CardTitle>
      <div className="space-y-3">
        {prs.map((pr, index) => (
          <div key={pr.exerciseId} className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 font-bold">
                {index + 1}
              </span>
              <span className="font-medium text-slate-900 dark:text-white">{pr.exerciseName}</span>
            </div>
            <div className="text-right">
              <p className="font-semibold text-slate-900 dark:text-white">
                {pr.weight} kg × {pr.reps} reps
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {new Date(pr.date).toLocaleDateString(undefined)}
              </p>
            </div>
          </div>
        ))}
      </div>
      <Link href="/dashboard/progress" className="mt-4 block text-center text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
        View All Records →
      </Link>
    </Card>
  );
}

export default function DashboardPage() {
  const { userData, refreshData } = useStore();
  const [now] = useState(() => Date.now());

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const stats = useMemo(() => {
    const weekAgo = now - 7 * 24 * 60 * 60 * 1000;
    const workoutsThisWeek = userData.workouts.filter(w => w.startedAt >= weekAgo).length;

    let totalSets = 0;
    let totalVolume = 0;
    let totalDuration = 0;

    for (const workout of userData.workouts) {
      totalDuration += workout.duration || 0;
      for (const exercise of workout.exercises) {
        for (const set of exercise.sets) {
          if (set.completed) {
            totalSets++;
            totalVolume += set.weight * set.reps;
          }
        }
      }
    }

    // Latest body measurements
    const latestWeight = userData.bodyMeasurements.find(m => m.weight)?.weight || null;
    const latestWaist = userData.bodyMeasurements.find(m => m.waist)?.waist || null;

    return {
      workoutsThisWeek,
      totalSets,
      totalVolume,
      totalDuration,
      latestWeight,
      latestWaist,
    };
  }, [userData, now]);

  if (userData.workouts.length === 0) {
    return (
      <div className="space-y-6">
        <EmptyState />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Workouts This Week"
          value={stats.workoutsThisWeek}
          subtitle="sessions"
          icon="📅"
          href="/dashboard/progress"
        />
        <StatCard
          title="Total Sets"
          value={stats.totalSets.toLocaleString()}
          subtitle="sets"
          icon="🔢"
          href="/dashboard/progress"
        />
        <StatCard
          title="Total Volume"
          value={stats.totalVolume.toLocaleString()}
          subtitle="kg×reps"
          icon="📊"
          href="/dashboard/progress"
        />
        <StatCard
          title="Total Training Time"
          value={Math.round(stats.totalDuration / 60)}
          subtitle="hours"
          icon="⏱️"
          href="/dashboard/progress"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <LatestWorkout />
          <PersonalRecords />
        </div>

        <div className="space-y-6">
          {/* Body Measurements */}
          <Card variant="outlined" padding="md">
            <CardTitle className="mb-4">Latest Body Measurements</CardTitle>
            <div className="space-y-4">
              {stats.latestWeight !== null && (
                <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">⚖️</span>
                    <span className="font-medium text-slate-900 dark:text-white">Body Weight</span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {stats.latestWeight} kg
                  </span>
                </div>
              )}
              {stats.latestWaist !== null && (
                <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📏</span>
                    <span className="font-medium text-slate-900 dark:text-white">Waist</span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {stats.latestWaist} cm
                  </span>
                </div>
              )}
              {(stats.latestWeight === null && stats.latestWaist === null) && (
                <p className="text-center text-slate-500 dark:text-slate-400 py-4">
                  No body measurements yet
                </p>
              )}
            </div>
            <Link href="/dashboard/settings" className="mt-4 block text-center text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
              Log Measurements →
            </Link>
          </Card>

          <QuickActions />
        </div>
      </div>
    </div>
  );
}
