'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { Button, Card, CardTitle, Input, Select } from '@/components/ui';
import { fmtWt } from '@/lib/units';
import { localeTag, pickName, useLang, useT } from '@/lib/i18n';

export default function HistoryPage() {
  const router = useRouter();
  const { userData } = useStore();
  const t = useT();
  const lang = useLang();
  const unit = userData.unit;
  const workoutDays = userData.workoutDays;
  const [search, setSearch] = useState('');
  const [dayFilter, setDayFilter] = useState('');
  const [limit, setLimit] = useState(20);

  const filtered = userData.workouts.filter(w => {
    if (dayFilter) {
      const day = workoutDays.find(d => d.id === w.workoutDayId);
      if (day?.id !== dayFilter) return false;
    }
    if (search) {
      const q = search.toLowerCase();
      const dayName = w.workoutDayId
        ? pickName(workoutDays.find(d => d.id === w.workoutDayId)?.name ?? { en: '' }, lang).toLowerCase()
        : '';
      const hasMatch = w.exercises.some(ex => pickName(ex.name, lang).toLowerCase().includes(q)) || dayName.includes(q);
      if (!hasMatch) return false;
    }
    return true;
  });

  const shown = filtered.slice(0, limit);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{t('Workout History')}</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          {t('{n} workouts recorded', { n: userData.workouts.length })}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          type="search"
          placeholder={t('Search...')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1"
          aria-label={t('Search...')}
        />
        <Select
          value={dayFilter}
          onChange={(e) => setDayFilter(e.target.value)}
          className="sm:w-48"
          aria-label={t('All')}
          options={[
            { value: '', label: t('All') },
            ...workoutDays.map(d => ({ value: d.id, label: pickName(d.name, lang) })),
          ]}
        />
      </div>

      {userData.workouts.length === 0 ? (
        <Card variant="outlined" padding="md">
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🏋️</div>
            <p className="text-slate-500 dark:text-slate-400 mb-6">{t('No workout history yet')}</p>
            <Button onClick={() => router.push('/dashboard/workout')}>{t('Start Workout')}</Button>
          </div>
        </Card>
      ) : filtered.length === 0 ? (
        <Card variant="outlined" padding="md">
          <p className="text-center text-slate-500 dark:text-slate-400 py-8">
            {t('No workouts match your search')}
          </p>
        </Card>
      ) : (
        <Card variant="outlined" padding="md">
          <CardTitle className="mb-4">{t('Previous Workouts')}</CardTitle>
          <div className="space-y-3">
            {shown.map((workout) => {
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
          {filtered.length > limit && (
            <Button variant="secondary" className="mt-4 w-full" onClick={() => setLimit(l => l + 20)}>
              {t('Show more')} ({filtered.length - limit})
            </Button>
          )}
        </Card>
      )}
    </div>
  );
}
