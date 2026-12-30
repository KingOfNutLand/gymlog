export interface Exercise {
  id: string;
  name: { th: string; en: string };
  primaryMuscles: string[];
  secondaryMuscles: string[];
  equipment: string[];
  instructions: { th: string; en: string };
  metValue: number;
  isCustom?: boolean;
}

export interface WorkoutDay {
  id: string;
  name: { th: string; en: string };
  color: string;
}

export interface WorkoutSet {
  id: string;
  exerciseId: string;
  reps: number;
  weight: number;
  rpe?: number;
  completed: boolean;
  order: number;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  name: { th: string; en: string };
  sets: WorkoutSet[];
  notes?: string;
  order: number;
}

export interface WorkoutSession {
  id: string;
  workoutDayId?: string;
  startedAt: number;
  endedAt?: number;
  exercises: WorkoutExercise[];
  notes?: string;
  duration?: number;
  totalVolume: number;
  totalSets: number;
  estimatedCalories: number;
  deletedAt?: number; // timestamp when moved to trash (for auto-expiry)
}

export interface BodyMeasurement {
  id: string;
  date: number;
  weight?: number;
  waist?: number;
  bodyFat?: number;
  notes?: string;
}

export interface PersonalRecord {
  exerciseId: string;
  exerciseName: { th: string; en: string };
  weight: number;
  reps: number;
  date: number;
}

export interface UserData {
  deletedWorkouts?: WorkoutSession[];
  workouts: WorkoutSession[];
  workoutDays: WorkoutDay[];
  customExercises: Exercise[];
  bodyMeasurements: BodyMeasurement[];
  /** UI language. */
  language: 'en' | 'th';
  theme: 'light' | 'dark' | 'system';
  /** Display unit for weights; stored values are always kg. */
  unit: 'kg' | 'lb';
}

export interface ExerciseFilters {
  muscleGroup?: string;
  equipment?: string;
  search?: string;
}