import React, { useState, useRef } from 'react';
import { Input, Button, Card } from '@/components/ui';
import { useStore } from '@/lib/store';
import { useT } from '@/lib/i18n';
import { useLang } from '@/lib/i18n';
import { pickName } from '@/lib/i18n';
import { fmtWt } from '@/lib/units';
import type { WorkoutSet } from '@/types';

interface SetRowProps {
  set: WorkoutSet;
  setIndex: number;
  exerciseId: string;
  onUpdate: (exerciseId: string, setId: string, updates: Partial<WorkoutSet>) => void;
  onRemove: (exerciseId: string, setId: string) => void;
  onStartRestTimer: (exerciseId: string, setId: string, seconds?: number) => void;
}

export function SetRow({ 
  set, 
  setIndex,
  exerciseId,
  onUpdate,
  onRemove,
  onStartRestTimer,
}: SetRowProps) {
  const t = useT();
  const lang = useLang();
  const [editingReps, setEditingReps] = useState<string>(String(set.reps));
  const [editingWeight, setEditingWeight] = useState<string>(String(set.weight));
  const [showingRPE, setShowingRPE] = useState(false);
  const [editingRPE, setEditingRPE] = useState<string>(set.rpe ? String(set.rpe) : '');

  const handleToggleComplete = () => {
    onUpdate(exerciseId, set.id, { completed: !set.completed });
  };

  const handleSaveReps = () => {
    const reps = parseInt(editingReps) || 0;
    onUpdate(exerciseId, set.id, { reps });
  };

  const handleSaveWeight = () => {
    const weight = parseFloat(editingWeight) || 0;
    onUpdate(exerciseId, set.id, { weight });
  };

  const handleSaveRPE = () => {
    const rpe = editingRPE ? parseFloat(editingRPE) : undefined;
    onUpdate(exerciseId, set.id, { rpe });
    setShowingRPE(false);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 transition-colors hover:border-emerald-300 dark:hover:border-emerald-700">
      <div className="w-8 h-8 flex items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 font-bold text-sm shrink-0">
        {setIndex + 1}
      </div>
      
      <Button
        variant={set.completed ? 'primary' : 'ghost'}
        size="sm"
        onClick={handleToggleComplete}
        className="w-10 h-10 flex-shrink-0"
      >
        {set.completed ? '✓' : '○'}
      </Button>
      
      <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">{t('Reps')}</label>
          <Input
            type="number"
            inputMode="numeric"
            value={editingReps}
            onChange={(e) => setEditingReps(e.target.value)}
            onBlur={handleSaveReps}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSaveReps(); }}
            className="w-20 px-2 py-2 text-center text-base"
            min="0"
            max="999"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">{t('Weight')}</label>
          <Input
            type="number"
            inputMode="decimal"
            step="0.5"
            value={editingWeight}
            onChange={(e) => setEditingWeight(e.target.value)}
            onBlur={handleSaveWeight}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSaveWeight(); }}
            className="w-24 px-2 py-2 text-center text-base"
            min="0"
            max="999"
          />
        </div>

        <Button variant="ghost" size="sm" onClick={() => setShowingRPE(!showingRPE)} className="flex items-center gap-1 px-3 py-2 min-h-[44px]">
          {showingRPE ? '📏' : '📏'} 
          {showingRPE ? (set.rpe ? `${set.rpe}` : 'RPE') : (set.rpe ? `${set.rpe}` : 'RPE')}
        </Button>
        
        {showingRPE && (
          <div className="flex items-center gap-2">
            <Input
              type="number"
              inputMode="decimal"
              step="0.5"
              min="1"
              max="10"
              value={editingRPE}
              onChange={(e) => setEditingRPE(e.target.value)}
              onBlur={handleSaveRPE}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSaveRPE(); }}
              className="w-20 px-2 py-2 text-center text-base"
              autoFocus
            />
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => onStartRestTimer(exerciseId, set.id)} className="min-h-[44px] px-3">
          ⏱️ {t('Rest')}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onRemove(exerciseId, set.id)} className="min-h-[44px] min-w-[44px] px-3">
          🗑️
        </Button>
      </div>
    </div>
  );
}