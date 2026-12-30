import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { UserData, WorkoutSession, BodyMeasurement, Exercise, WorkoutDay } from '@/types';

interface GymNutDB extends DBSchema {
  userData: {
    key: string;
    value: UserData;
  };
  exercises: {
    key: string;
    value: Exercise;
  };
  workoutSessions: {
    key: string;
    value: WorkoutSession;
    indexes: { 'by-date': number };
  };
  bodyMeasurements: {
    key: string;
    value: BodyMeasurement;
    indexes: { 'by-date': number };
  };
}

const DB_NAME = 'gymlog-db';
const DB_VERSION = 2;

let dbPromise: Promise<IDBPDatabase<GymNutDB>> | null = null;

export function getDB(): Promise<IDBPDatabase<GymNutDB>> {
  if (!dbPromise) {
    dbPromise = openDB<GymNutDB>(DB_NAME, DB_VERSION, {
      upgrade(db, oldVersion) {
        if (!db.objectStoreNames.contains('userData')) {
          db.createObjectStore('userData');
        }
        if (!db.objectStoreNames.contains('exercises')) {
          db.createObjectStore('exercises', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('workoutSessions')) {
          const wsStore = db.createObjectStore('workoutSessions', { keyPath: 'id' });
          wsStore.createIndex('by-date', 'startedAt');
        }
        if (!db.objectStoreNames.contains('bodyMeasurements')) {
          const bmStore = db.createObjectStore('bodyMeasurements', { keyPath: 'id' });
          bmStore.createIndex('by-date', 'date');
        }
        // Migration for existing v1 databases
        if (oldVersion < 2) {
          // Add workoutDays index if needed - stored in userData, no separate store needed
        }
      },
    });
  }
  return dbPromise;
}

const DEFAULT_USER_DATA: UserData = {
  workouts: [],
  workoutDays: [],
  customExercises: [],
  bodyMeasurements: [],
  deletedWorkouts: [],
  language: 'en',
  theme: 'system',
  unit: 'kg',
};

// ---------- Backup reminder ----------

const BACKUP_KEY = 'gymlog-last-backup';

/** Timestamp of the last export/import; localStorage so it survives IndexedDB clears. */
export function getLastBackupAt(): number | null {
  const ts = Number(localStorage.getItem(BACKUP_KEY));
  return ts > 0 ? ts : null;
}

export function markBackedUp(ts = Date.now()): void {
  localStorage.setItem(BACKUP_KEY, String(ts));
}

export async function getUserData(): Promise<UserData> {
  const db = await getDB();
  const data = await db.get('userData', 'main');
  if (!data) return DEFAULT_USER_DATA;
  // Migrate data saved before workout days / custom exercises / trash existed
  return {
    ...DEFAULT_USER_DATA,
    ...data,
    language: data.language === 'th' ? 'th' : 'en',
    workouts: data.workouts ?? [],
    workoutDays: data.workoutDays ?? [],
    customExercises: data.customExercises ?? [],
    bodyMeasurements: data.bodyMeasurements ?? [],
    deletedWorkouts: data.deletedWorkouts ?? [],
  };
}

export async function saveUserData(data: UserData): Promise<void> {
  const db = await getDB();
  await db.put('userData', data, 'main');
}

export async function updateUserData(updater: (data: UserData) => UserData): Promise<UserData> {
  const data = await getUserData();
  const updated = updater(data);
  await saveUserData(updated);
  return updated;
}

export async function addWorkoutSession(session: WorkoutSession): Promise<void> {
  const db = await getDB();
  const tx = db.transaction('workoutSessions', 'readwrite');
  await tx.store.put(session);
  await tx.done;
  
  await updateUserData(d => ({
    ...d,
    workouts: [session, ...d.workouts].slice(0, 500)
  }));
}

export async function getWorkoutSessions(limit = 50): Promise<WorkoutSession[]> {
  const db = await getDB();
  const sessions = await db.getAllFromIndex('workoutSessions', 'by-date', undefined, limit);
  return sessions.reverse();
}

export async function getWorkoutSession(id: string): Promise<WorkoutSession | undefined> {
  const db = await getDB();
  return db.get('workoutSessions', id);
}

export async function updateWorkoutSession(session: WorkoutSession): Promise<void> {
  const db = await getDB();
  await db.put('workoutSessions', session);
  await updateUserData(d => ({
    ...d,
    workouts: d.workouts.map(w => (w.id === session.id ? session : w)),
  }));
}

export async function deleteWorkoutSession(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('workoutSessions', id);
  await updateUserData(d => ({
    ...d,
    workouts: d.workouts.filter(w => w.id !== id),
  }));
}

export async function addBodyMeasurement(measurement: BodyMeasurement): Promise<void> {
  const db = await getDB();
  const tx = db.transaction('bodyMeasurements', 'readwrite');
  await tx.store.put(measurement);
  await tx.done;
  
  await updateUserData(d => ({
    ...d,
    bodyMeasurements: [measurement, ...d.bodyMeasurements].slice(0, 200)
  }));
}

export async function getBodyMeasurements(limit = 50): Promise<BodyMeasurement[]> {
  const db = await getDB();
  const measurements = await db.getAllFromIndex('bodyMeasurements', 'by-date', undefined, limit);
  return measurements.reverse();
}

export async function deleteBodyMeasurement(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('bodyMeasurements', id);
  await updateUserData(d => ({
    ...d,
    bodyMeasurements: d.bodyMeasurements.filter(m => m.id !== id)
  }));
}

// ---------- Custom Exercises ----------

export async function getCustomExercises(): Promise<Exercise[]> {
  const userData = await getUserData();
  return userData.customExercises;
}

export async function addCustomExercise(exercise: Exercise): Promise<void> {
  const db = await getDB();
  const tx = db.transaction('exercises', 'readwrite');
  await tx.store.put(exercise);
  await tx.done;
  await updateUserData(d => ({
    ...d,
    customExercises: [...d.customExercises.filter(e => e.id !== exercise.id), exercise]
  }));
}

export async function updateCustomExercise(exercise: Exercise): Promise<void> {
  const db = await getDB();
  const tx = db.transaction('exercises', 'readwrite');
  await tx.store.put(exercise);
  await tx.done;
  await updateUserData(d => ({
    ...d,
    customExercises: [...d.customExercises.filter(e => e.id !== exercise.id), exercise]
  }));
}

export async function deleteCustomExercise(id: string): Promise<void> {
  const db = await getDB();
  const tx = db.transaction('exercises', 'readwrite');
  await tx.store.delete(id);
  await tx.done;
  await updateUserData(d => ({
    ...d,
    customExercises: d.customExercises.filter(e => e.id !== id)
  }));
}

// ---------- Workout Days ----------

export async function getWorkoutDays(): Promise<WorkoutDay[]> {
  const userData = await getUserData();
  return userData.workoutDays;
}

export async function addWorkoutDay(day: WorkoutDay): Promise<void> {
  await updateUserData(d => ({
    ...d,
    workoutDays: [...d.workoutDays.filter(wd => wd.id !== day.id), day]
  }));
}

export async function deleteWorkoutDay(id: string): Promise<void> {
  const db = await getDB();
  const tx = db.transaction(['userData', 'workoutSessions'], 'readwrite');

  const data = await tx.objectStore('userData').get('main');
  if (data) {
    const updated: UserData = {
      ...DEFAULT_USER_DATA,
      ...data,
      workouts: (data.workouts ?? []).map(w => w.workoutDayId === id ? { ...w, workoutDayId: undefined } : w),
      workoutDays: (data.workoutDays ?? []).filter(wd => wd.id !== id),
    };
    await tx.objectStore('userData').put(updated, 'main');
  }

  const sessions = await tx.objectStore('workoutSessions').getAll();
  for (const session of sessions) {
    if (session.workoutDayId === id) {
      await tx.objectStore('workoutSessions').put({ ...session, workoutDayId: undefined });
    }
  }

  await tx.done;
}

// ---------- Export / Import ----------

export async function exportData(): Promise<string> {
  const userData = await getUserData();
  const db = await getDB();
  const workouts = await db.getAll('workoutSessions');
  const measurements = await db.getAll('bodyMeasurements');
  
  const exportData = {
    version: 2,
    exportedAt: Date.now(),
    userData,
    workouts,
    measurements,
  };

  markBackedUp();
  return JSON.stringify(exportData, null, 2);
}

type ImportMode = 'replace' | 'merge';

interface ImportedData {
  version: number;
  exportedAt: number;
  userData: UserData;
  workouts: WorkoutSession[];
  measurements: BodyMeasurement[];
}

function isValidImport(data: unknown): data is ImportedData {
  if (!data || typeof data !== 'object') return false;
  const d = data as Record<string, unknown>;
  if (!Array.isArray(d.workouts)) return false;
  if (!Array.isArray(d.measurements)) return false;
  if (!d.userData || typeof d.userData !== 'object') return false;
  const ud = d.userData as Record<string, unknown>;
  if (!Array.isArray(ud.workouts)) return false;
  if (!Array.isArray(ud.workoutDays)) return false;
  if (!Array.isArray(ud.customExercises)) return false;
  if (!Array.isArray(ud.bodyMeasurements)) return false;
  return true;
}

export async function importData(json: string, mode: ImportMode = 'replace'): Promise<void> {
  const data = JSON.parse(json);

  if (!isValidImport(data)) {
    throw new Error('Invalid backup file');
  }

  if (mode === 'replace') {
    await saveUserData(data.userData);

    const db = await getDB();
    const tx = db.transaction(['workoutSessions', 'bodyMeasurements', 'exercises'], 'readwrite');
    // Clear existing data so stale sessions don't resurface on next export.
    await tx.objectStore('workoutSessions').clear();
    await tx.objectStore('bodyMeasurements').clear();
    await tx.objectStore('exercises').clear();
    await tx.done;
  } else {
    // Merge: keep local data, overwrite matching ids, add new ones.
    const local = await getUserData();
    const mergedWorkouts = [...local.workouts];
    for (const bw of data.userData.workouts) {
      const idx = mergedWorkouts.findIndex(w => w.id === bw.id);
      if (idx >= 0) mergedWorkouts[idx] = bw;
      else mergedWorkouts.push(bw);
    }
    await saveUserData({
      ...data.userData,
      workouts: mergedWorkouts,
      workoutDays: [...(local.workoutDays ?? []), ...(data.userData.workoutDays ?? [])],
      customExercises: [...(local.customExercises ?? []), ...(data.userData.customExercises ?? [])],
      bodyMeasurements: [...(local.bodyMeasurements ?? []), ...(data.userData.bodyMeasurements ?? [])],
    });
  }

  const db = await getDB();
  const tx = db.transaction(['workoutSessions', 'bodyMeasurements', 'exercises'], 'readwrite');

  for (const workout of data.workouts) {
    await tx.objectStore('workoutSessions').put(workout);
  }

  for (const measurement of data.measurements) {
    await tx.objectStore('bodyMeasurements').put(measurement);
  }

  for (const ex of data.userData.customExercises) {
    await tx.objectStore('exercises').put(ex);
  }

  await tx.done;
  markBackedUp();
}

export async function clearAllData(): Promise<void> {
  const db = await getDB();
  const tx = db.transaction(['userData', 'workoutSessions', 'bodyMeasurements', 'exercises'], 'readwrite');
  await tx.objectStore('userData').clear();
  await tx.objectStore('workoutSessions').clear();
  await tx.objectStore('bodyMeasurements').clear();
  await tx.objectStore('exercises').clear();
  await tx.done;
  // Wiping the data also wipes anything previously backed up.
  localStorage.removeItem(BACKUP_KEY);
  dbPromise = null;
}