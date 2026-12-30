'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { Button, Card, CardTitle } from '@/components/ui';
import { WorkoutSession } from '@/types';
import { fmtWt } from '@/lib/units';
import { localeTag, pickName, useLang, useT } from '@/lib/i18n';

export default function TrashPage() {
  const router = useRouter();
  const { userData, restoreWorkout, permanentlyDeleteWorkout, purgeExpiredTrash } = useStore();
  const t = useT();
  const lang = useLang();
  const unit = userData.unit;
  const [restoring, setRestoring] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [purging, setPurging] = useState(false);
  const [showConfirm, setShowConfirm] = useState<string | null>(null);

  const deletedWorkouts = userData.deletedWorkouts || [];
  const now = Date.now();
  const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

  const getDaysUntilExpiry = (deletedAt?: number) => {
    if (!deletedAt) return null;
    const diff = deletedAt + THIRTY_DAYS - now;
    if (diff <= 0) return 0;
    return Math.ceil(diff / (24 * 60 * 60 * 1000));
  };

  if (deletedWorkouts.length === 0) {
    return (
      <div className="max-w-3xl mx-auto text-center py-16">
        <p className="text-6xl mb-4">🗑️</p>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          {t('Trash is empty')}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          {t('Deleted workouts will appear here. You can restore or permanently delete them.')}
        </p>
        <Button onClick={() => router.push('/dashboard/workout')}>
          ← {t('Back to History')}
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {t('Trash')} ({deletedWorkouts.length})
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t('Workouts in trash can be restored or permanently deleted. Auto-deleted after 30 days.')}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-amber-600 dark:text-amber-400"
          onClick={async () => {
            setPurging(true);
            await purgeExpiredTrash();
            setPurging(false);
          }}
          disabled={purging}
        >
          {purging ? t('Purging...') : t('Purge Expired Now')}
        </Button>
      </div>

      <div className="space-y-4">
        {deletedWorkouts.map((workout, index) => {
          const date = new Date(workout.startedAt);
          const totalVolume = workout.exercises.reduce((sum, ex) =>
            sum + ex.sets.filter(s => s.completed).reduce((s, set) => s + set.weight * set.reps, 0), 0);
          const totalSets = workout.exercises.reduce((sum, ex) =>
            sum + ex.sets.filter(s => s.completed).length, 0);
          const daysLeft = getDaysUntilExpiry(workout.deletedAt);
          const isExpired = daysLeft === 0;

          return (
            <Card variant="outlined" padding="md" key={workout.id} className={`opacity-70 ${isExpired ? 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20' : ''}`}>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold text-lg shrink-0">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {t('Workout')} — {date.toLocaleDateString(localeTag(lang), { weekday: 'short', month: 'short', day: 'numeric' })}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {t('{sets} sets • {volume} {unit}', { sets: totalSets, volume: fmtWt(totalVolume, unit).toLocaleString(), unit })}
                    </p>
                    {workout.deletedAt && daysLeft !== null && (
                      <p className={`text-xs mt-1 ${isExpired ? 'text-red-600 dark:text-red-400 font-medium' : 'text-amber-600 dark:text-amber-400'}`}>
                        {isExpired
                          ? t('Expired — will be permanently deleted')
                          : t('Auto-delete in {days} day(s)', { days: daysLeft })}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setRestoring(workout.id)}
                    disabled={restoring === workout.id}
                  >
                    {restoring === workout.id ? t('Restoring...') : t('Restore')}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-600 dark:text-red-400"
                    onClick={() => setShowConfirm(workout.id)}
                    disabled={deleting === workout.id}
                  >
                    {deleting === workout.id ? t('Deleting...') : t('Permanently Delete')}
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Permanently Delete Confirm Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowConfirm(null)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{t('Permanently Delete')}</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              {t('This action cannot be undone. The workout will be permanently removed.')}
            </p>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowConfirm(null)}>{t('Cancel')}</Button>
              <Button
                variant="danger"
                onClick={async () => {
                  if (showConfirm) {
                    setDeleting(showConfirm);
                    await permanentlyDeleteWorkout(showConfirm);
                    setDeleting(null);
                    setShowConfirm(null);
                  }
                }}
              >
                {t('Permanently Delete')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}