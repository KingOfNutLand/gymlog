import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { UserData, WorkoutSession, BodyMeasurement, Exercise, WorkoutSet, WorkoutExercise, WorkoutDay } from '@/types';
import { exercises } from '@/lib/exercises';
import { getUserData, saveUserData, addWorkoutSession, updateWorkoutSession, deleteWorkoutSession, getWorkoutSession, addBodyMeasurement, addCustomExercise, updateCustomExercise, deleteCustomExercise, addWorkoutDay, deleteWorkoutDay, updateUserData } from '@/lib/storage';
import { buildSampleData } from '@/lib/sampleData';

interface StoreState {
  userData: UserData;
  currentWorkout: WorkoutSession | null;
  isWorkoutActive: boolean;
  workoutStartTime: number | null;
  workoutTimerRunning: boolean;
  workoutAccumulatedMs: number;
  workoutLastResumeAt: number | null;
  setTheme: (theme: UserData['theme']) => void;
  setUnit: (unit: UserData['unit']) => void;
  setLanguage: (language: UserData['language']) => void;
  repeatLastWorkout: () => void;
  loadSampleData: () => Promise<void>;
  startWorkout: (workoutDayId?: string) => void;
  toggleWorkoutTimer: () => void;
  resetWorkoutClock: () => void;
  endWorkout: () => Promise<WorkoutSession | null>;
  addExerciseToWorkout: (exerciseId: string) => void;
  removeExerciseFromWorkout: (exerciseId: string) => void;
  addSet: (exerciseId: string) => void;
  updateSet: (exerciseId: string, setId: string, updates: Partial<WorkoutSet>) => void;
  removeSet: (exerciseId: string, setId: string) => void;
  reorderExercises: (exerciseIds: string[]) => void;
  moveExercise: (exerciseId: string, step: number) => void;
  reorderSets: (exerciseId: string, setIds: string[]) => void;
  addExerciseWithSets: (exerciseId: string, setCount: number) => void;
  setWorkoutNotes: (notes: string) => void;
  setExerciseNotes: (exerciseId: string, notes: string) => void;
  addBodyMeasurement: (measurement: BodyMeasurement) => Promise<void>;
  deleteBodyMeasurement: (id: string) => Promise<void>;
  updateWorkout: (id: string, updater: (w: WorkoutSession) => WorkoutSession) => Promise<void>;
  deleteWorkout: (id: string) => Promise<void>;
  moveWorkoutToTrash: (id: string) => Promise<void>;
  restoreWorkout: (id: string) => Promise<void>;
  permanentlyDeleteWorkout: (id: string) => Promise<void>;
  purgeExpiredTrash: () => Promise<void>;
  addCustomExercise: (exercise: Exercise) => Promise<void>;
  updateCustomExercise: (exercise: Exercise) => Promise<void>;
  deleteCustomExercise: (id: string) => Promise<void>;
  addWorkoutDay: (day: WorkoutDay) => Promise<void>;
  createWorkoutDay: (name: string) => Promise<WorkoutDay>;
  deleteWorkoutDay: (id: string) => Promise<void>;
  refreshData: () => Promise<void>;
  resetStore: () => void;
  allExercises: Exercise[];
}

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

const calculateWorkoutStats = (workout: WorkoutSession, allExercises: Exercise[], durationSeconds: number) => {
  let totalVolume = 0;
  let totalSets = 0;

  for (const exercise of workout.exercises) {
    for (const set of exercise.sets) {
      if (set.completed) {
        totalVolume += set.weight * set.reps;
        totalSets++;
      }
    }
  }

  // Calories = MET x body weight (kg) x hours, using the hardest exercise performed.
  const performedMet = workout.exercises.flatMap(exercise =>
    exercise.sets.some(set => set.completed)
      ? [allExercises.find(e => e.id === exercise.exerciseId)?.metValue ?? 3]
      : []
  );
  const met = performedMet.length ? Math.max(...performedMet) : 3;
  const estimatedCalories = Math.round(met * 70 * (durationSeconds / 3600));

  return { totalVolume, totalSets, estimatedCalories };
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      userData: {
        workouts: [],
        workoutDays: [],
        customExercises: [],
        bodyMeasurements: [],
        language: 'en',
        theme: 'system',
        unit: 'kg',
      },
      currentWorkout: null,
      isWorkoutActive: false,
      workoutStartTime: null,
      // Timer never runs until the user presses Start.
      workoutTimerRunning: false,
      workoutAccumulatedMs: 0,
      workoutLastResumeAt: null,
      allExercises: exercises,

      setTheme: (theme) => set((state) => {
        const newUserData = { ...state.userData, theme };
        saveUserData(newUserData);
        return { userData: newUserData };
      }),

      setUnit: (unit) => set((state) => {
        const newUserData = { ...state.userData, unit };
        saveUserData(newUserData);
        return { userData: newUserData };
      }),

      setLanguage: (language) => set((state) => {
        const newUserData = { ...state.userData, language };
        saveUserData(newUserData);
        return { userData: newUserData };
      }),

      repeatLastWorkout: () => {
        const { userData, isWorkoutActive } = get();
        if (isWorkoutActive) return;
        const last = userData.workouts[0];
        if (!last || last.exercises.length === 0) return;

        set({
          currentWorkout: {
            id: generateId(),
            workoutDayId: last.workoutDayId,
            startedAt: Date.now(),
            // Same exercises and loads as last time; sets start unticked.
            exercises: last.exercises.map((ex, i) => ({
              id: generateId(),
              exerciseId: ex.exerciseId,
              name: ex.name,
              notes: ex.notes, // Preserve exercise notes
              sets: ex.sets.map((s, j) => ({
                id: generateId(),
                exerciseId: ex.exerciseId,
                reps: s.reps,
                weight: s.weight,
                completed: false,
                order: j,
              })),
              order: i,
            })),
            totalVolume: 0,
            totalSets: 0,
            estimatedCalories: 0,
          },
          isWorkoutActive: true,
          workoutStartTime: Date.now(),
          workoutTimerRunning: false,
          workoutAccumulatedMs: 0,
          workoutLastResumeAt: null,
        });
      },

      loadSampleData: async () => {
        // Sample replaces history only; the user's own exercises and settings survive.
        const merged: UserData = { ...(await getUserData()), ...buildSampleData(Date.now()) };
        await saveUserData(merged);
        set({ userData: merged });
      },

      startWorkout: (workoutDayId) => {
        const newWorkout: WorkoutSession = {
          id: generateId(),
          workoutDayId,
          startedAt: Date.now(),
          exercises: [],
          totalVolume: 0,
          totalSets: 0,
          estimatedCalories: 0,
        };
        set({
          currentWorkout: newWorkout,
          isWorkoutActive: true,
          workoutStartTime: Date.now(),
          // Clock starts paused at 0:00 — the user presses Start to begin timing.
          workoutTimerRunning: false,
          workoutAccumulatedMs: 0,
          workoutLastResumeAt: null,
        });
      },

      toggleWorkoutTimer: () => set((state) => {
        if (!state.isWorkoutActive) return state;
        if (state.workoutTimerRunning) {
          const extra = state.workoutLastResumeAt ? Date.now() - state.workoutLastResumeAt : 0;
          // Guard against double-pause: if extra is negative or unreasonably large, ignore
          if (extra < 0 || extra > 60 * 60 * 1000) return state;
          return {
            workoutTimerRunning: false,
            workoutAccumulatedMs: state.workoutAccumulatedMs + extra,
            workoutLastResumeAt: null,
          };
        }
        // Guard against double-start
        if (state.workoutLastResumeAt !== null) return state;
        return { workoutTimerRunning: true, workoutLastResumeAt: Date.now() };
      }),

      // Zero the elapsed clock; stays paused until the user presses Start.
      resetWorkoutClock: () => set({
        workoutTimerRunning: false,
        workoutAccumulatedMs: 0,
        workoutLastResumeAt: null,
      }),

      endWorkout: async () => {
        const {
          currentWorkout, workoutStartTime, allExercises,
          workoutTimerRunning, workoutAccumulatedMs, workoutLastResumeAt,
        } = get();
        if (!currentWorkout || !workoutStartTime) return null;

        const endedAt = Date.now();
        // Duration = only the time the timer actually ran, excluding pauses.
        const elapsedMs = workoutAccumulatedMs +
          (workoutTimerRunning && workoutLastResumeAt ? endedAt - workoutLastResumeAt : 0);
        const duration = Math.max(1, Math.round(elapsedMs / 1000));
        const stats = calculateWorkoutStats(currentWorkout, allExercises, duration);

        const completedWorkout: WorkoutSession = {
          ...currentWorkout,
          endedAt,
          duration,
          ...stats,
        };

        await addWorkoutSession(completedWorkout);
        
        const userData = await getUserData();
        
        set({ 
          currentWorkout: null, 
          isWorkoutActive: false, 
          workoutStartTime: null,
          workoutTimerRunning: false,
          workoutAccumulatedMs: 0,
          workoutLastResumeAt: null,
          userData 
        });
        
        // Clean up audio context when workout ends
        const { closeAudioContext } = await import('@/lib/alarm');
        closeAudioContext();
        
        return completedWorkout;
      },

      addExerciseToWorkout: (exerciseId) => set((state) => {
        if (!state.currentWorkout) return state;
        
        const exercise = state.allExercises.find(e => e.id === exerciseId);
        if (!exercise) return state;

        const newExercise: WorkoutExercise = {
          id: generateId(),
          exerciseId: exercise.id,
          name: exercise.name,
          sets: [{
            id: generateId(),
            exerciseId: exercise.id,
            reps: 10,
            weight: 0,
            completed: false,
            order: 0,
          }],
          order: state.currentWorkout.exercises.length,
        };

        return {
          currentWorkout: {
            ...state.currentWorkout,
            exercises: [...state.currentWorkout.exercises, newExercise],
          },
        };
      }),
      addExerciseWithSets: (exerciseId, setCount) => set((state) => {
        if (!state.currentWorkout) return state;
        const exercise = state.allExercises.find(e => e.id === exerciseId);
        if (!exercise) return state;
        const sets = Array.from({ length: setCount }).map((_, i) => ({
          id: generateId(),
          exerciseId: exercise.id,
          reps: 10,
          weight: 0,
          completed: false,
          order: i,
        }));
        const newExercise: WorkoutExercise = {
          id: generateId(),
          exerciseId: exercise.id,
          name: exercise.name,
          sets,
          order: state.currentWorkout.exercises.length,
        };
        return {
          currentWorkout: {
            ...state.currentWorkout,
            exercises: [...state.currentWorkout.exercises, newExercise],
          },
        };
      }),

      removeExerciseFromWorkout: (exerciseId) => set((state) => {
        if (!state.currentWorkout) return state;
        return {
          currentWorkout: {
            ...state.currentWorkout,
            exercises: state.currentWorkout.exercises
              .filter(e => e.id !== exerciseId)
              .map((e, i) => ({ ...e, order: i })),
          },
        };
      }),

      addSet: (exerciseId) => set((state) => {
        if (!state.currentWorkout) return state;
        
        return {
          currentWorkout: {
            ...state.currentWorkout,
            exercises: state.currentWorkout.exercises.map(ex => {
              if (ex.id !== exerciseId) return ex;
              const newSet: WorkoutSet = {
                id: generateId(),
                exerciseId: ex.exerciseId,
                reps: 10,
                weight: 0,
                completed: false,
                order: ex.sets.length,
              };
              return { ...ex, sets: [...ex.sets, newSet] };
            }),
          },
        };
      }),

      updateSet: (exerciseId, setId, updates) => set((state) => {
        if (!state.currentWorkout) return state;
        
        return {
          currentWorkout: {
            ...state.currentWorkout,
            exercises: state.currentWorkout.exercises.map(ex => {
              if (ex.id !== exerciseId) return ex;
              return {
                ...ex,
                sets: ex.sets.map(s => s.id === setId ? { ...s, ...updates } : s),
              };
            }),
          },
        };
      }),

      removeSet: (exerciseId, setId) => set((state) => {
        if (!state.currentWorkout) return state;
        
        return {
          currentWorkout: {
            ...state.currentWorkout,
            exercises: state.currentWorkout.exercises.map(ex => {
              if (ex.id !== exerciseId) return ex;
              return {
                ...ex,
                sets: ex.sets
                  .filter(s => s.id !== setId)
                  .map((s, i) => ({ ...s, order: i })),
              };
            }),
          },
        };
      }),

      reorderExercises: (exerciseIds) => set((state) => {
        if (!state.currentWorkout) return state;
        const exerciseMap = new Map(state.currentWorkout.exercises.map(e => [e.id, e]));
        return {
          currentWorkout: {
            ...state.currentWorkout,
            exercises: exerciseIds.map((id, i) => {
              const exercise = exerciseMap.get(id);
              if (!exercise) return { id, order: i } as any; // Should not happen, but safe fallback
              return { ...exercise, order: i };
            }),
          },
        };
      }),

      moveExercise: (exerciseId, step) => set((state) => {
        if (!state.currentWorkout) return state;
        const exercises = [...state.currentWorkout.exercises];
        const index = exercises.findIndex(e => e.id === exerciseId);
        if (index === -1) return state;
        const newIndex = Math.max(0, Math.min(exercises.length - 1, index + step));
        if (newIndex === index) return state;
        const [moved] = exercises.splice(index, 1);
        exercises.splice(newIndex, 0, moved);
        return {
          currentWorkout: {
            ...state.currentWorkout,
            exercises: exercises.map((e, i) => ({ ...e, order: i })),
          },
        };
      }),

      reorderSets: (exerciseId, setIds) => set((state) => {
        if (!state.currentWorkout) return state;
        
        return {
          currentWorkout: {
            ...state.currentWorkout,
            exercises: state.currentWorkout.exercises.map(ex => {
              if (ex.id !== exerciseId) return ex;
              const setMap = new Map(ex.sets.map(s => [s.id, s]));
              return {
                ...ex,
                sets: setIds.map((id, i) => {
                  const set = setMap.get(id);
                  if (!set) return { id, order: i } as any; // Should not happen, but safe fallback
                  return { ...set, order: i };
                }),
              };
            }),
          },
        };
      }),

      setWorkoutNotes: (notes) => set((state) => {
        if (!state.currentWorkout) return state;
        return {
          currentWorkout: { ...state.currentWorkout, notes },
        };
      }),

      setExerciseNotes: (exerciseId, notes) => set((state) => {
        if (!state.currentWorkout) return state;
        return {
          currentWorkout: {
            ...state.currentWorkout,
            exercises: state.currentWorkout.exercises.map(ex => 
              ex.id === exerciseId ? { ...ex, notes } : ex
            ),
          },
        };
      }),

      addBodyMeasurement: async (measurement) => {
        await addBodyMeasurement(measurement);
        const userData = await getUserData();
        set({ userData });
      },

      deleteBodyMeasurement: async (id) => {
        const { deleteBodyMeasurement: deleteFromStorage } = await import('@/lib/storage');
        await deleteFromStorage(id);
        const userData = await getUserData();
        set({ userData });
      },

      updateWorkout: async (id, updater) => {
        const { userData } = get();
        const current = userData.workouts.find(w => w.id === id) ??
          await getWorkoutSession(id);
        if (!current) return;
        const updated = updater({ ...current });
        // Recompute volume/sets/calories so history and progress stay consistent.
        const stats = calculateWorkoutStats(updated, get().allExercises, updated.duration || 0);
        const session: WorkoutSession = { ...updated, ...stats };
        await updateWorkoutSession(session);
        const fresh = await getUserData();
        set({ userData: fresh });
      },

      deleteWorkout: async (id) => {
        await get().moveWorkoutToTrash(id);
      },

      moveWorkoutToTrash: async (id: string) => {
        const session = await getWorkoutSession(id);
        if (!session) return;
        await deleteWorkoutSession(id);
        const sessionWithTimestamp = { ...session, deletedAt: Date.now() };
        await updateUserData((d: UserData) => ({
          ...d,
          deletedWorkouts: [...(d.deletedWorkouts || []), sessionWithTimestamp],
        }));
        const fresh = await getUserData();
        set({ userData: fresh });
      },

      purgeExpiredTrash: async () => {
        const { userData } = get();
        const deletedWorkouts = userData.deletedWorkouts || [];
        const now = Date.now();
        const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;
        const expired = deletedWorkouts.filter(w => w.deletedAt && now - w.deletedAt > THIRTY_DAYS);
        if (expired.length === 0) return;
        const expiredIds = new Set(expired.map(w => w.id));
        await updateUserData((d: UserData) => ({
          ...d,
          deletedWorkouts: (d.deletedWorkouts || []).filter(w => !expiredIds.has(w.id)),
        }));
        const fresh = await getUserData();
        set({ userData: fresh });
      },

      restoreWorkout: async (id: string) => {
        const { userData } = get();
        const session = (userData.deletedWorkouts || []).find(w => w.id === id);
        if (!session) return;
        await addWorkoutSession(session);
        await updateUserData((d: UserData) => ({
          ...d,
          deletedWorkouts: (d.deletedWorkouts || []).filter(w => w.id !== id),
        }));
        const fresh = await getUserData();
        set({ userData: fresh });
      },

      permanentlyDeleteWorkout: async (id: string) => {
        await deleteWorkoutSession(id);
        await updateUserData((d: UserData) => ({
          ...d,
          deletedWorkouts: (d.deletedWorkouts || []).filter(w => w.id !== id),
        }));
        const fresh = await getUserData();
        set({ userData: fresh });
      },

      addCustomExercise: async (exercise) => {
        await addCustomExercise(exercise);
        const userData = await getUserData();
        set({
          allExercises: [...exercises, ...userData.customExercises.map(e => ({ ...e, isCustom: true }))],
          userData,
        });
      },

      updateCustomExercise: async (exercise: Exercise) => {
        await updateCustomExercise(exercise);
        const userData = await getUserData();
        set({
          allExercises: [...exercises, ...userData.customExercises.map(e => ({ ...e, isCustom: true }))],
          userData,
        });
      },

      deleteCustomExercise: async (id) => {
        await deleteCustomExercise(id);
        const userData = await getUserData();
        set({
          allExercises: [...exercises, ...userData.customExercises.map(e => ({ ...e, isCustom: true }))],
          userData,
        });
      },

      addWorkoutDay: async (day) => {
        await addWorkoutDay(day);
        const userData = await getUserData();
        set({ userData });
      },

      createWorkoutDay: async (name) => {
        const day: WorkoutDay = {
          id: generateId(),
          name: { th: name, en: name },
          color: '#10b981',
        };
        await get().addWorkoutDay(day);
        return day;
      },

      deleteWorkoutDay: async (id) => {
        await deleteWorkoutDay(id);
        const userData = await getUserData();
        set({ userData });
      },

      refreshData: async () => {
        await get().purgeExpiredTrash();
        const userData = await getUserData();
        set({
          userData,
          allExercises: [...exercises, ...userData.customExercises.map(e => ({ ...e, isCustom: true }))],
        });
      },

      resetStore: () => set({
        userData: { workouts: [], workoutDays: [], customExercises: [], bodyMeasurements: [], deletedWorkouts: [], language: 'en', theme: 'system', unit: 'kg' },
        currentWorkout: null,
        isWorkoutActive: false,
        workoutStartTime: null,
        workoutTimerRunning: false,
        workoutAccumulatedMs: 0,
        workoutLastResumeAt: null,
        allExercises: exercises,
      }),
    }),
    {
      name: 'gymlog-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        userData: state.userData,
        // Persist the in-progress workout so a refresh doesn't lose the session.
        currentWorkout: state.currentWorkout,
        isWorkoutActive: state.isWorkoutActive,
        workoutStartTime: state.workoutStartTime,
        workoutTimerRunning: state.workoutTimerRunning,
        workoutAccumulatedMs: state.workoutAccumulatedMs,
        workoutLastResumeAt: state.workoutLastResumeAt,
      }),
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<StoreState>;
        const userData = persisted.userData;
        const customExercises = userData?.customExercises ?? [];
        // Refresh pauses the clock: bank whatever ran since the last resume, then don't auto-restart.
        // FIX: Don't add ALL elapsed time since app close. Only add time if the timer was actually
        // running and we're hydrating within a reasonable window (e.g., < 1 hour).
        // If app was closed for a long time, just keep the accumulated time as-is.
        const now = Date.now();
        const MAX_REASONABLE_GAP = 60 * 60 * 1000; // 1 hour
        let bankedMs = persisted.workoutAccumulatedMs ?? 0;
        if (persisted.workoutTimerRunning && persisted.workoutLastResumeAt) {
          const gap = now - persisted.workoutLastResumeAt;
          if (gap > 0 && gap < MAX_REASONABLE_GAP) {
            bankedMs += gap;
          }
          // If gap is too large, don't add it - timer was likely not actually running
        }
        return {
          ...currentState,
          ...persisted,
          allExercises: [...exercises, ...customExercises.map(e => ({ ...e, isCustom: true }))],
          currentWorkout: persisted.currentWorkout ?? null,
          isWorkoutActive: persisted.isWorkoutActive ?? false,
          workoutStartTime: persisted.workoutStartTime ?? null,
          workoutTimerRunning: false,
          workoutAccumulatedMs: bankedMs,
          workoutLastResumeAt: null,
          userData: {
            ...currentState.userData,
            ...userData,
            language: userData?.language === 'th' ? 'th' : 'en',
            unit: userData?.unit ?? 'kg',
            workouts: userData?.workouts ?? [],
            workoutDays: userData?.workoutDays ?? [],
            customExercises,
            bodyMeasurements: userData?.bodyMeasurements ?? [],
          },
        };
      },
    }
  )
);