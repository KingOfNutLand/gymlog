'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { Button, Card, CardTitle, Select } from '@/components/ui';
import { fmtWt, fromKg } from '@/lib/units';
import { localeTag, pickName, useLang, useT } from '@/lib/i18n';

type TimeRange = 'week' | 'month' | 'quarter' | 'year' | 'all';

interface VolumeDataPoint {
  date: string;
  volume: number;
  workoutCount: number;
}

interface ExerciseProgress {
  exerciseId: string;
  exerciseName: { th: string; en: string };
  data: { date: number; weight: number; reps: number; volume: number; rpe?: number }[];
  maxWeight: number;
  maxVolume: number;
  maxReps: number;
}

const CHART_COLORS: Record<string, string> = {
  emerald: '#10b981',
  blue: '#3b82f6',
  red: '#ef4444',
  purple: '#8b5cf6',
};

export default function ProgressPage() {
  const { userData } = useStore();
  const t = useT();
  const lang = useLang();
  const unit = userData.unit;
  const [timeRange, setTimeRange] = useState<TimeRange>('month');
  const [selectedExercise, setSelectedExercise] = useState<string>('');
  const [showAllExercises, setShowAllExercises] = useState(false);
  const [reference] = useState(() => Date.now());

  const workouts = userData.workouts;

  // Calculate volume over time
  const volumeData = useMemo((): VolumeDataPoint[] => {
    let cutoff = 0;
    let groupBy: 'day' | 'week' | 'month' = 'day';

    switch (timeRange) {
      case 'week': cutoff = reference - 7 * 24 * 60 * 60 * 1000; groupBy = 'day'; break;
      case 'month': cutoff = reference - 30 * 24 * 60 * 60 * 1000; groupBy = 'day'; break;
      case 'quarter': cutoff = reference - 90 * 24 * 60 * 60 * 1000; groupBy = 'week'; break;
      case 'year': cutoff = reference - 365 * 24 * 60 * 60 * 1000; groupBy = 'month'; break;
      case 'all': cutoff = 0; groupBy = 'month'; break;
    }

    const filtered = workouts.filter(w => w.startedAt >= cutoff);
    const groups = new Map<string, { volume: number; workoutCount: number }>();

    for (const workout of filtered) {
      let key: string;
      const date = new Date(workout.startedAt);

      if (groupBy === 'day') {
        key = date.toISOString().split('T')[0];
      } else if (groupBy === 'week') {
        const weekStart = new Date(date);
        weekStart.setDate(date.getDate() - date.getDay());
        key = weekStart.toISOString().split('T')[0];
      } else {
        key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      }

      const existing = groups.get(key) || { volume: 0, workoutCount: 0 };
      groups.set(key, {
        volume: existing.volume + workout.totalVolume,
        workoutCount: existing.workoutCount + 1,
      });
    }

    return Array.from(groups.entries())
      .map(([date, data]) => ({ date, ...data }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [workouts, timeRange, reference]);

  // Calculate exercise progress
  const exerciseProgress = useMemo((): ExerciseProgress[] => {
    const progressMap = new Map<string, ExerciseProgress>();

    for (const workout of workouts) {
      for (const exercise of workout.exercises) {
        for (const set of exercise.sets) {
          if (set.completed) {
            let prog = progressMap.get(exercise.exerciseId);
            if (!prog) {
              prog = {
                exerciseId: exercise.exerciseId,
                exerciseName: exercise.name,
                data: [],
                maxWeight: 0,
                maxVolume: 0,
                maxReps: 0,
              };
              progressMap.set(exercise.exerciseId, prog);
            }

            const volume = set.weight * set.reps;
            prog.data.push({
              date: workout.startedAt,
              weight: set.weight,
              reps: set.reps,
              volume,
              rpe: set.rpe,
            });

            prog.maxWeight = Math.max(prog.maxWeight, set.weight);
            prog.maxVolume = Math.max(prog.maxVolume, volume);
            prog.maxReps = Math.max(prog.maxReps, set.reps);
          }
        }
      }
    }

    return Array.from(progressMap.values())
      .filter(p => p.data.length > 0)
      .sort((a, b) => b.data.length - a.data.length);
  }, [workouts]);

  // Selected exercise detail
  const selectedExerciseData = useMemo(() => {
    if (!selectedExercise) return null;
    return exerciseProgress.find(p => p.exerciseId === selectedExercise) || null;
  }, [exerciseProgress, selectedExercise]);

  // Body measurements progress
  const weightData = useMemo(() => {
    return userData.bodyMeasurements
      .filter(m => m.weight !== undefined)
      .map(m => ({ date: m.date, value: fromKg(m.weight!, unit) }))
      .sort((a, b) => a.date - b.date);
  }, [userData.bodyMeasurements, unit]);

  const waistData = useMemo(() => {
    return userData.bodyMeasurements
      .filter(m => m.waist !== undefined)
      .map(m => ({ date: m.date, value: m.waist! }))
      .sort((a, b) => a.date - b.date);
  }, [userData.bodyMeasurements]);

  if (workouts.length === 0) {
    return (
      <div className="max-w-3xl mx-auto">
        <Card variant="outlined" padding="lg" className="text-center">
          <div className="text-6xl mb-4">📈</div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            {t('No Progress Data Yet')}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mb-6">
            {t('Start logging workouts to see progress charts and analytics')}
          </p>
          <Link href="/dashboard/workout">
            <Button size="lg">{t('Start Workout')}</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {t('Progress')}
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            {t('Track and analyze your training progress')}
          </p>
        </div>
        <Select
          options={[
            { value: 'week', label: t('7 Days') },
            { value: 'month', label: t('30 Days') },
            { value: 'quarter', label: t('3 Months') },
            { value: 'year', label: t('1 Year') },
            { value: 'all', label: t('All Time') },
          ]}
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value as TimeRange)}
          className="w-full sm:w-48"
        />
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title={t('Total Workouts')}
          value={workouts.length}
          icon="🏋️"
        />
        <StatCard
          title={t('Total Sets')}
          value={workouts.reduce((sum, w) => sum + w.totalSets, 0).toLocaleString()}
          icon="🔢"
        />
        <StatCard
          title={t('Total Volume')}
          value={`${fmtWt(workouts.reduce((sum, w) => sum + w.totalVolume, 0), unit).toLocaleString()} ${unit}`}
          icon="📊"
        />
        <StatCard
          title={t('Total Time')}
          value={`${Math.round(workouts.reduce((sum, w) => sum + (w.duration || 0), 0) / 3600)}h`}
          icon="⏱️"
        />
      </div>

      {/* Volume Chart */}
      <Card variant="outlined" padding="md" className="overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <CardTitle>{t('Volume Over Time')}</CardTitle>
        </div>
        <VolumeChart data={volumeData} />
      </Card>

      {/* Body Measurements */}
      {(weightData.length > 0 || waistData.length > 0) && (
        <Card variant="outlined" padding="md">
          <CardTitle className="mb-4">{t('Body Measurements')}</CardTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {weightData.length > 0 && (
              <MeasurementChart
                data={weightData}
                title={t('Body Weight ({unit})', { unit })}
                unit={unit}
                color="emerald"
              />
            )}
            {waistData.length > 0 && (
              <MeasurementChart
                data={waistData}
                title={t('Waist (cm)')}
                unit="cm"
                color="blue"
              />
            )}
          </div>
        </Card>
      )}

      {/* Exercise Progress */}
      <Card variant="outlined" padding="md">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <CardTitle>{t('Exercise Progress')}</CardTitle>
          {exerciseProgress.length > 0 && (
            <Select
              options={[
                { value: '', label: t('Select exercise...') },
                ...exerciseProgress.map(p => ({ value: p.exerciseId, label: pickName(p.exerciseName, lang) }))
              ]}
              value={selectedExercise}
              onChange={(e) => setSelectedExercise(e.target.value)}
              className="w-full sm:w-64"
            />
          )}
        </div>

        {exerciseProgress.length === 0 ? (
          <p className="text-center text-slate-500 dark:text-slate-400 py-8">
            {t('No exercise data yet')}
          </p>
        ) : selectedExerciseData ? (
          <ExerciseDetailChart data={selectedExerciseData} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(showAllExercises ? exerciseProgress : exerciseProgress.slice(0, 12)).map((prog) => (
              <ExerciseSummaryCard key={prog.exerciseId} prog={prog}
                onClick={() => setSelectedExercise(prog.exerciseId)} />
            ))}
            {exerciseProgress.length > 12 && (
              <div className="col-span-full text-center">
                <Button variant="ghost" onClick={() => setShowAllExercises(v => !v)}>
                  {showAllExercises
                    ? t('Show fewer exercises')
                    : t('Show {n} more', { n: exerciseProgress.length - 12 })}
                </Button>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Personal Records */}
      <Card variant="outlined" padding="md">
        <CardTitle className="mb-4">{t('Personal Records')}</CardTitle>
        <PersonalRecordsTable progress={exerciseProgress} />
      </Card>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string; value: string | number; icon: string }) {
  return (
    <Card variant="outlined" padding="md" className="text-center">
      <div className="text-3xl mb-2">{icon}</div>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{title}</p>
      <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
    </Card>
  );
}

function VolumeChart({ data }: { data: VolumeDataPoint[] }) {
  const unit = useStore((s) => s.userData.unit);
  const t = useT();
  const lang = useLang();
  if (data.length === 0) {
    return <p className="text-center text-slate-500 dark:text-slate-400 py-8">{t('No data')}</p>;
  }

  const maxVolume = Math.max(...data.map(d => d.volume));

  return (
    <div className="relative h-64">
      {/* Y-axis labels */}
      <div className="absolute left-0 top-0 bottom-12 flex flex-col justify-between pr-2 text-xs text-slate-500 dark:text-slate-400">
        <span>{fmtWt(maxVolume, unit).toLocaleString()}</span>
        <span>{fmtWt(maxVolume / 2, unit).toLocaleString()}</span>
        <span>0</span>
      </div>

      {/* Chart bars */}
      <div className="absolute left-16 right-4 bottom-12 top-[-4px] flex items-end gap-1 min-h-[200px]">
        {data.map((point) => (
          <div key={point.date} className="flex-1 flex flex-col items-center min-w-[30px]">
            <div
              className="w-full bg-emerald-500 rounded-t transition-all duration-300 hover:bg-emerald-400"
              style={{
                height: `${maxVolume > 0 ? (point.volume / maxVolume) * 100 : 0}%`,
                minHeight: point.volume > 0 ? '4px' : '0'
              }}
              title={`${fmtWt(point.volume, unit).toLocaleString()} ${unit}`}
            />
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 transform -translate-x-1/2 left-1/2 relative whitespace-nowrap">
              {new Date(point.date).toLocaleDateString(localeTag(lang), { month: 'short', day: 'numeric' })}
            </span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="absolute bottom-0 left-16 right-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>{t('Volume ({unit})', { unit })}</span>
        <span>{t('Sessions')}</span>
      </div>
    </div>
  );
}

function MeasurementChart({ data, title, unit, color }: {
  data: { date: number; value: number }[];
  title: string;
  unit: string;
  color: string;
}) {
  if (data.length === 0) return null;

  const maxVal = Math.max(...data.map(d => d.value));
  const minVal = Math.min(...data.map(d => d.value));
  const range = maxVal - minVal || 1;
  const stroke = CHART_COLORS[color] ?? color;

  return (
    <div>
      <h4 className="font-medium text-slate-900 dark:text-white mb-3">{title}</h4>
      <div className="relative h-48">
        <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between pr-2 text-xs text-slate-500 dark:text-slate-400">
          <span>{maxVal.toFixed(1)} {unit}</span>
          <span>{((maxVal + minVal) / 2).toFixed(1)} {unit}</span>
          <span>{minVal.toFixed(1)} {unit}</span>
        </div>

        <svg className="absolute left-16 right-4 top-0 bottom-8" viewBox="0 0 400 200" preserveAspectRatio="none">
          <polyline
            fill="none"
            stroke={stroke}
            strokeWidth="2"
            points={data.map((point, i) => {
              const x = (i / (data.length - 1 || 1)) * 384 + 8;
              const y = 192 - ((point.value - minVal) / range) * 184;
              return `${x},${y}`;
            }).join(' ')}
          />
          {data.map((point, i) => (
            <circle
              key={point.date}
              cx={(i / (data.length - 1 || 1)) * 384 + 8}
              cy={192 - ((point.value - minVal) / range) * 184}
              r="4"
              fill={stroke}
            />
          ))}
        </svg>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 text-center">
        {data[data.length - 1].value.toFixed(1)} {unit}
        ({data.length > 1
          ? (data[data.length - 1].value - data[0].value >= 0 ? '+' : '') + (data[data.length - 1].value - data[0].value).toFixed(1)
          : '—'
        } {unit})
      </p>
    </div>
  );
}

function ExerciseDetailChart({ data }: { data: ExerciseProgress }) {
  const unit = useStore((s) => s.userData.unit);
  const t = useT();
  const lang = useLang();
  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
          <p className="text-sm text-slate-500 dark:text-slate-400">{t('Max Weight')}</p>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{fmtWt(data.maxWeight, unit)} {unit}</p>
        </div>
        <div className="text-center p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20">
          <p className="text-sm text-slate-500 dark:text-slate-400">{t('Max Volume')}</p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{fmtWt(data.maxVolume, unit).toLocaleString()}</p>
        </div>
        <div className="text-center p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20">
          <p className="text-sm text-slate-500 dark:text-slate-400">{t('Max Reps')}</p>
          <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{data.maxReps}</p>
        </div>
      </div>

      {/* Weight Progress Chart */}
      <div>
        <h4 className="font-medium text-slate-900 dark:text-white mb-3">{t('Weight Over Time')}</h4>
        <ProgressLineChart
          data={data.data.map(d => ({ date: d.date, value: fromKg(d.weight, unit) }))}
          color="emerald"
        />
      </div>

      {/* Volume Progress Chart */}
      <div>
        <h4 className="font-medium text-slate-900 dark:text-white mb-3">{t('Volume Over Time')}</h4>
        <ProgressLineChart
          data={data.data.map(d => ({ date: d.date, value: fromKg(d.volume, unit) }))}
          color="blue"
        />
      </div>

      {/* Recent Sets Table */}
      <div>
        <h4 className="font-medium text-slate-900 dark:text-white mb-3">{t('Recent Sets')}</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
                <th className="pb-2">{t('Date')}</th>
                <th className="pb-2 text-center">{t('Weight')}</th>
                <th className="pb-2 text-center">{t('Reps')}</th>
                <th className="pb-2 text-center">{t('Volume')}</th>
                <th className="pb-2 text-center">RIR</th>
              </tr>
            </thead>
            <tbody>
              {data.data.slice(0, 10).map((set, i) => (
                <tr key={i} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-2">{new Date(set.date).toLocaleDateString(localeTag(lang))}</td>
                  <td className="py-2 text-center font-mono">{fmtWt(set.weight, unit)} {unit}</td>
                  <td className="py-2 text-center font-mono">{set.reps}</td>
                  <td className="py-2 text-center font-mono font-semibold text-emerald-600 dark:text-emerald-400">{fmtWt(set.volume, unit).toLocaleString()}</td>
                  <td className="py-2 text-center">{set.rpe || '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ProgressLineChart({ data, color }: { data: { date: number; value: number }[]; color: string }) {
  const t = useT();
  if (data.length < 2) {
    return <p className="text-center text-slate-500 dark:text-slate-400 py-8 h-48">{t('Need more data points')}</p>;
  }

  const maxVal = Math.max(...data.map(d => d.value));
  const minVal = Math.min(...data.map(d => d.value));
  const range = maxVal - minVal || 1;
  const stroke = CHART_COLORS[color] ?? color;

  return (
    <div className="relative h-48">
      <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={stroke} stopOpacity="0.3" />
            <stop offset="100%" stopColor={stroke} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#gradient-${color})`}
          d={[
            `M${8},${192}`,
            data.map((point, i) => {
              const x = (i / (data.length - 1)) * 384 + 8;
              const y = 192 - ((point.value - minVal) / range) * 184;
              return `${i === 0 ? 'M' : 'L'}${x},${y}`;
            }).join(' '),
            `L${392},${192} Z`
          ].join(' ')}
        />
        <polyline
          fill="none"
          stroke={stroke}
          strokeWidth="2"
          points={data.map((point, i) => {
            const x = (i / (data.length - 1)) * 384 + 8;
            const y = 192 - ((point.value - minVal) / range) * 184;
            return `${x},${y}`;
          }).join(' ')}
        />
      </svg>
    </div>
  );
}

function ExerciseSummaryCard({ prog, onClick }: { prog: ExerciseProgress; onClick: () => void }) {
  const unit = useStore((s) => s.userData.unit);
  const t = useT();
  const lang = useLang();
  // data is newest→oldest; compare first (newest) against last (oldest).
  const latestSession = prog.data[0];
  const firstSession = prog.data[prog.data.length - 1];
  const weightChange = latestSession.weight - firstSession.weight;
  const volumeChange = latestSession.volume - firstSession.volume;

  return (
    <button
      onClick={onClick}
      className="w-full text-left p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-slate-900 dark:text-white break-words">{pickName(prog.exerciseName, lang)}</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('{n} sets over {d} days', {
              n: prog.data.length,
              d: new Set(prog.data.map(d => new Date(d.date).toDateString())).size,
            })}
          </p>
        </div>
        <span className="text-2xl">📈</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 text-center">
        <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800">
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{fmtWt(prog.maxWeight, unit)} {unit}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t('Max Weight')}</p>
        </div>
        <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800">
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{fmtWt(prog.maxVolume, unit).toLocaleString()}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t('Max Volume')}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-4 text-sm">
        <span className={weightChange >= 0 ? 'text-emerald-600' : 'text-red-600'}>
          {weightChange >= 0 ? '↑' : '↓'} {fmtWt(Math.abs(weightChange), unit)} {unit}
        </span>
        <span className={volumeChange >= 0 ? 'text-emerald-600' : 'text-red-600'}>
          {volumeChange >= 0 ? '↑' : '↓'} {fmtWt(Math.abs(volumeChange), unit)} {t('vol')}
        </span>
      </div>
    </button>
  );
}

function PersonalRecordsTable({ progress }: { progress: ExerciseProgress[] }) {
  const unit = useStore((s) => s.userData.unit);
  const t = useT();
  const lang = useLang();
  const prs = progress
    .filter(p => p.data.length > 0)
    .map(p => {
      const maxWeightSet = p.data.reduce((max, d) => d.weight > max.weight ? d : max);
      const maxVolumeSet = p.data.reduce((max, d) => d.volume > max.volume ? d : max);
      const maxRepsSet = p.data.reduce((max, d) => d.reps > max.reps ? d : max);
      return { ...p, maxWeightSet, maxVolumeSet, maxRepsSet };
    })
    .sort((a, b) => b.maxWeightSet.weight - a.maxWeightSet.weight);

  if (prs.length === 0) {
    return <p className="text-center text-slate-500 dark:text-slate-400 py-8">{t('No records yet')}</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
            <th className="pb-2 pr-4">#</th>
            <th className="pb-2 pr-4">{t('Exercise')}</th>
            <th className="pb-2 pr-4 text-center">{t('Max Weight')}</th>
            <th className="pb-2 pr-4 text-center">{t('Max Volume')}</th>
            <th className="pb-2 pr-4 text-center">{t('Max Reps')}</th>
            <th className="pb-2 text-center">{t('Date')}</th>
          </tr>
        </thead>
        <tbody>
          {prs.slice(0, 20).map((pr, index) => (
            <tr key={pr.exerciseId} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
              <td className="py-3 font-medium text-slate-500 dark:text-slate-400">{index + 1}</td>
              <td className="py-3 font-medium text-slate-900 dark:text-white">{pickName(pr.exerciseName, lang)}</td>
              <td className="py-3 text-center font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                {fmtWt(pr.maxWeightSet.weight, unit)} {unit} × {pr.maxWeightSet.reps}
              </td>
              <td className="py-3 text-center font-mono font-semibold text-blue-600 dark:text-blue-400">
                {fmtWt(pr.maxVolumeSet.volume, unit).toLocaleString()}
              </td>
              <td className="py-3 text-center font-mono font-semibold text-purple-600 dark:text-purple-400">
                {pr.maxRepsSet.reps} @ {fmtWt(pr.maxRepsSet.weight, unit)} {unit}
              </td>
              <td className="py-3 text-center text-slate-500 dark:text-slate-400">
                {new Date(pr.maxWeightSet.date).toLocaleDateString(localeTag(lang))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
