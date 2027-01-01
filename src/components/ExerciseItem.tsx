import React, { useState, useRef } from 'react';
import { Card, Button } from '@/components/ui';
import { useStore } from '@/lib/store';
import { useT } from '@/lib/i18n';
import { useLang } from '@/lib/i18n';
import { pickName } from '@/lib/i18n';
import { fmtWt } from '@/lib/units';
import { SetRow } from './SetRow';
import type { WorkoutExercise, WorkoutSet } from '@/types';

interface ExerciseItemProps {
  exercise: WorkoutExercise;
  exerciseIndex: number;
  onAddSet: (exerciseId: string) => void;
  onUpdateSet: (exerciseId: string, setId: string, updates: Partial<WorkoutSet>) => void;
  onRemoveSet: (exerciseId: string, setId: string) => void;
  onRemoveExercise: (exerciseId: string) => void;
  onStartRestTimer: (exerciseId: string, setId: string, seconds?: number) => void;
  onSetNotes: (notes: string) => void;
  onReorderExercise: (exerciseId: string, step: number) => void;
}

export function ExerciseItem({
  exercise,
  exerciseIndex,
  onAddSet,
  onUpdateSet,
  onRemoveSet,
  onRemoveExercise,
  onStartRestTimer,
  onSetNotes,
  onReorderExercise,
}: ExerciseItemProps) {
  const { userData } = useStore();
  const unit = userData.unit;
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
            📝 {t('Notes')}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onReorderExercise(exercise.id, -1)} title="Move up">
            ⬆️ {t('Move up')}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onReorderExercise(exercise.id, 1)} title="Move down">
            ⬇️ {t('Move down')}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onAddSet(exercise.id)}>
            {t('+ Set')}
          </Button>
          <Button variant="danger" size="sm" onClick={() => onRemoveExercise(exercise.id)}>
            🗑️ {t('Delete')}
          </Button>
        </div>
      </div>
      <div className="flex gap-2 mb-4">
        <Button variant="ghost" size="sm" onClick={() => onReorderExercise(exercise.id, -1)} title="Move up">
          ⬆️ {t('Move up')}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onReorderExercise(exercise.id, 1)} title="Move down">
          ⬇️ {t('Move down')}
        </Button>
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
      <Button variant="secondary" size="sm" className="w-full" onClick={() => onAddSet(exercise.id)}>
        {t('+ Add Set')}
      </Button>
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
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500 dark:text-slate-400">{exercise.notes}</span>
              <Button variant="ghost" size="sm" onClick={() => setEditingNotes(exercise.notes || '')}>
                📝
              </Button>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

// Keep SetRow as is (from original file)