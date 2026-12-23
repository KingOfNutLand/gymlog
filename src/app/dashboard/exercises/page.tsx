'use client';

import { useState, useMemo } from 'react';
import { muscleGroups, equipmentList } from '@/lib/exercises';
import { useStore } from '@/lib/store';
import { Button, Card, CardTitle, Input, Select } from '@/components/ui';
import { Exercise } from '@/types';

const muscleGroupOptions = [
  { value: '', label: 'All' },
  ...muscleGroups.map(m => ({ value: m, label: m })),
];

const equipmentOptions = [
  { value: '', label: 'All' },
  ...equipmentList.map(e => ({ value: e, label: e })),
];

const unique = (arr: string[]) => [...new Set(arr)];

export default function ExercisesPage() {
  const { userData, allExercises, addCustomExercise, updateCustomExercise, deleteCustomExercise, refreshData } = useStore();
  const [search, setSearch] = useState('');
  const [muscleFilter, setMuscleFilter] = useState('');
  const [equipmentFilter, setEquipmentFilter] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newExercise, setNewExercise] = useState({
    name: '',
    primaryMuscles: [''],
    secondaryMuscles: [''],
    equipment: [''],
    instructions: '',
    metValue: 3,
  });

  const allExercisesList = useMemo(() => [...allExercises], [allExercises]);

  const filteredExercises = useMemo(() => {
    let result = allExercisesList;

    if (search) {
      const lower = search.toLowerCase();
      result = result.filter(e =>
        e.name.en.toLowerCase().includes(lower) ||
        e.primaryMuscles.some(m => m.toLowerCase().includes(lower)) ||
        e.secondaryMuscles.some(m => m.toLowerCase().includes(lower)) ||
        e.equipment.some(eq => eq.toLowerCase().includes(lower))
      );
    }

    if (muscleFilter) {
      result = result.filter(e =>
        e.primaryMuscles.includes(muscleFilter) || e.secondaryMuscles.includes(muscleFilter)
      );
    }

    if (equipmentFilter) {
      result = result.filter(e => e.equipment.includes(equipmentFilter));
    }

    return result;
  }, [search, muscleFilter, equipmentFilter, allExercisesList]);

  const handleAddCustomExercise = async () => {
    const name = newExercise.name.trim();
    const instructions = newExercise.instructions.trim();
    const ex: Exercise = {
      id: `custom-${Date.now()}`,
      name: { th: name, en: name },
      primaryMuscles: unique(newExercise.primaryMuscles.filter(Boolean)),
      secondaryMuscles: unique(newExercise.secondaryMuscles.filter(Boolean)),
      equipment: unique(newExercise.equipment.filter(Boolean)),
      instructions: { th: instructions, en: instructions },
      metValue: newExercise.metValue,
      isCustom: true,
    };
    await addCustomExercise(ex);
    setShowAddModal(false);
    setNewExercise({
      name: '',
      primaryMuscles: [''],
      secondaryMuscles: [''],
      equipment: [''],
      instructions: '',
      metValue: 3,
    });
    await refreshData();
  };

  const handleEditCustomExercise = async () => {
    const name = newExercise.name.trim();
    const instructions = newExercise.instructions.trim();
    if (!editingId || !name) return;
    const ex: Exercise = {
      id: editingId,
      name: { th: name, en: name },
      primaryMuscles: unique(newExercise.primaryMuscles.filter(Boolean)),
      secondaryMuscles: unique(newExercise.secondaryMuscles.filter(Boolean)),
      equipment: unique(newExercise.equipment.filter(Boolean)),
      instructions: { th: instructions, en: instructions },
      metValue: newExercise.metValue,
      isCustom: true,
    };
    await updateCustomExercise(ex);
    setShowAddModal(false);
    setEditingId(null);
    setNewExercise({
      name: '',
      primaryMuscles: [''],
      secondaryMuscles: [''],
      equipment: [''],
      instructions: '',
      metValue: 3,
    });
    await refreshData();
  };

  const openEdit = (ex: Exercise) => {
    setEditingId(ex.id);
    setNewExercise({
      name: ex.name.en,
      primaryMuscles: [...ex.primaryMuscles, ''],
      secondaryMuscles: [...ex.secondaryMuscles, ''],
      equipment: [...ex.equipment, ''],
      instructions: ex.instructions.en,
      metValue: ex.metValue,
    });
    setShowAddModal(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Exercise Library
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Found {filteredExercises.length} exercises out of {allExercises.length} total
          </p>
        </div>
        <Button onClick={() => { setEditingId(null); setNewExercise({ name: '', primaryMuscles: [''], secondaryMuscles: [''], equipment: [''], instructions: '', metValue: 3 }); setShowAddModal(true); }}>
          + Create Exercise
        </Button>
      </div>

      {/* Filters */}
      <Card variant="outlined" padding="md">
        <div className="flex flex-col sm:flex-row gap-4">
          <Input
            placeholder="Search exercises..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 max-w-xs"
          />
          <Select
            label="Muscle Group"
            options={muscleGroupOptions}
            value={muscleFilter}
            onChange={(e) => setMuscleFilter(e.target.value)}
            className="w-full sm:w-48"
          />
          <Select
            label="Equipment"
            options={equipmentOptions}
            value={equipmentFilter}
            onChange={(e) => setEquipmentFilter(e.target.value)}
            className="w-full sm:w-48"
          />
          {(search || muscleFilter || equipmentFilter) && (
            <Button
              variant="ghost"
              onClick={() => { setSearch(''); setMuscleFilter(''); setEquipmentFilter(''); }}
              className="self-end mt-auto"
            >
              Clear Filters
            </Button>
          )}
        </div>
      </Card>

      {/* Exercise Grid */}
      {filteredExercises.length === 0 ? (
        <Card variant="outlined" padding="lg" className="text-center">
          <div className="text-4xl mb-4">🔍</div>
          <p className="text-slate-500 dark:text-slate-400">
            No exercises match your filters
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredExercises.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      )}

      {/* Create Custom Exercise Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowAddModal(false)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              {editingId ? 'Edit Exercise' : 'Create New Exercise'}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                  Name
                </label>
                <input
                  value={newExercise.name}
                  onChange={(e) => setNewExercise({ ...newExercise, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                  Instructions
                </label>
                <textarea
                  value={newExercise.instructions}
                  onChange={(e) => setNewExercise({ ...newExercise, instructions: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                  Primary Muscles (comma-separated)
                </label>
                <input
                  value={newExercise.primaryMuscles.join(', ')}
                  onChange={(e) => setNewExercise({ ...newExercise, primaryMuscles: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                  Equipment (comma-separated)
                </label>
                <input
                  value={newExercise.equipment.join(', ')}
                  onChange={(e) => setNewExercise({ ...newExercise, equipment: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  MET Value
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  step="0.5"
                  value={newExercise.metValue}
                  onChange={(e) => setNewExercise({ ...newExercise, metValue: parseFloat(e.target.value) || 3 })}
                  className="w-20 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
            <div className="mt-6 flex gap-3 justify-end">
              <Button variant="ghost" size="sm" onClick={() => setShowAddModal(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={editingId ? handleEditCustomExercise : handleAddCustomExercise} disabled={!newExercise.name.trim()}>
                {editingId ? 'Save Changes' : 'Save Exercise'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Exercises List */}
      {userData.customExercises.length > 0 && (
        <Card variant="outlined" padding="md">
          <div className="flex items-center justify-between mb-4">
            <CardTitle>Your Custom Exercises</CardTitle>
          </div>
          <div className="space-y-2">
            {userData.customExercises.map((ex) => (
              <div key={ex.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{ex.name.en}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{ex.primaryMuscles.join(', ')}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 dark:text-slate-500">MET {ex.metValue}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEdit(ex)}
                    className="text-slate-400 hover:text-emerald-500"
                    aria-label={`Edit ${ex.name.en}`}
                    title="Edit exercise"
                  >
                    ✏️
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteCustomExercise(ex.id)}
                    className="text-slate-400 hover:text-red-500"
                    aria-label={`Delete ${ex.name.en}`}
                    title="Delete exercise"
                  >
                    🗑️
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const primaryMuscle = exercise.primaryMuscles[0];
  const muscleColors: Record<string, string> = {
    'Chest': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    'Back': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
    'Shoulders': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
    'Arms': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
    'Legs': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
    'Glutes': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300',
    'Core': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
    'Quadriceps': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
    'Hamstrings': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
    'Calves': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
    'Lats': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
    'Rhomboids': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
    'Rear Delts': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
    'Front Delts': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
    'Side Delts': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
    'Triceps': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
    'Biceps': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
    'Forearms': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
    'Lower Back': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
    'Traps': 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
    'Upper Chest': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    'Lower Chest': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    'Abs': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
    'Obliques': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
    'Hip Flexors': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
    'Serratus Anterior': 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300',
    'Rotator Cuff': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  };

  return (
    <Card variant="outlined" padding="md" className="h-full transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-900 dark:text-white truncate">{exercise.name.en}</h3>
          {exercise.isCustom && (
            <span className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300">
              Custom
            </span>
          )}
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap shrink-0 ${muscleColors[primaryMuscle] || 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'}`}>
          {primaryMuscle}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {exercise.equipment.map((eq) => (
          <span key={eq} className="px-2 py-0.5 rounded text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {eq}
          </span>
        ))}
      </div>

      <div className="mb-3">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Primary:</p>
        <div className="flex flex-wrap gap-1">
          {exercise.primaryMuscles.map((muscle) => (
            <span key={muscle} className={`px-2 py-0.5 rounded text-xs ${muscleColors[muscle] || 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'}`}>
              {muscle}
            </span>
          ))}
        </div>
        {exercise.secondaryMuscles.length > 0 && (
          <div className="mt-2">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Secondary:</p>
            <div className="flex flex-wrap gap-1">
              {exercise.secondaryMuscles.map((muscle) => (
                <span key={muscle} className={`px-2 py-0.5 rounded text-xs ${muscleColors[muscle] || 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'}`}>
                  {muscle}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mb-3">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Equipment:</p>
        <div className="flex flex-wrap gap-1">
          {exercise.equipment.map((eq) => (
            <span key={eq} className="px-2 py-0.5 rounded text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {eq}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Instructions</p>
        <p className="text-sm text-slate-700 dark:text-slate-300">{exercise.instructions.en}</p>
      </div>

      <div className="mt-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">MET Value (calorie est.):</span>
        <span className="text-xs font-medium text-slate-900 dark:text-white ml-1">{exercise.metValue}</span>
      </div>
    </Card>
  );
}
