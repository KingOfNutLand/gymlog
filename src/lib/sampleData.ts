import { WorkoutSession, WorkoutDay, BodyMeasurement, WorkoutExercise, WorkoutSet } from '@/types';
import { exercises } from '@/lib/exercises';

const DAY = 24 * 60 * 60 * 1000;

// [exerciseId, week-0 weight (kg), sets, reps]
type SampleExercise = [string, number, number, number];

const PLANS: { dayId: string; ex: SampleExercise[] }[] = [
  {
    dayId: 'push',
    ex: [
      ['bench_press', 60, 4, 8],
      ['overhead_press', 40, 3, 8],
      ['chest_fly', 30, 3, 12],
      ['cable_tricep_pushdown', 25, 3, 12],
      ['dumbbell_lateral_raise', 10, 3, 15],
    ],
  },
  {
    dayId: 'pull',
    ex: [
      ['pull_up', 0, 3, 8], // bodyweight
      ['barbell_row', 55, 4, 8],
      ['lat_pulldown', 55, 3, 10],
      ['face_pull', 20, 3, 15],
      ['dumbbell_bicep_curl', 12, 3, 10],
    ],
  },
  {
    dayId: 'legs',
    ex: [
      ['squat', 80, 4, 6],
      ['romanian_deadlift', 70, 3, 8],
      ['leg_press', 140, 3, 10],
      ['leg_curl', 45, 3, 12],
      ['calf_raise', 60, 4, 15],
    ],
  },
];

/** ~2.5%/week, snapped to plate-friendly increments; bodyweight stays 0. */
const weightAt = (base: number, week: number) => {
  if (base <= 0) return 0;
  const w = base * (1 + week * 0.025);
  return base >= 40 ? Math.round(w / 2.5) * 2.5 : Math.round(w);
};

/**
 * Builds 8 weeks of realistic demo history (3 sessions/week + weekly body
 * measurements) so a fresh install isn't an empty shell.
 */
export function buildSampleData(now: number): {
  workouts: WorkoutSession[];
  workoutDays: WorkoutDay[];
  bodyMeasurements: BodyMeasurement[];
} {
  const lib = new Map(exercises.map((e) => [e.id, e]));
  let n = 0;

  const workoutDays: WorkoutDay[] = [
    { id: 'push', name: { th: 'วันผลัก', en: 'Push Day' }, color: '#3b82f6' },
    { id: 'pull', name: { th: 'วันดึง', en: 'Pull Day' }, color: '#8b5cf6' },
    { id: 'legs', name: { th: 'วันขา', en: 'Leg Day' }, color: '#10b981' },
  ];

  const workouts: WorkoutSession[] = [];
  for (let week = 0; week < 8; week++) {
    PLANS.forEach((plan, p) => {
      // Week 0 sits 2–6 days back, one session every other day; older weeks trail behind.
      const startedAt = new Date(now - (week * 7 + 6 - p * 2) * DAY);
      startedAt.setHours(18, 0, 0, 0);

      let totalVolume = 0;
      let totalSets = 0;
      const list: WorkoutExercise[] = plan.ex.map(([id, base, sets, reps], i) => {
        const weight = weightAt(base, week);
        const done: WorkoutSet[] = Array.from({ length: sets }, (_, s) => {
          totalVolume += weight * reps;
          totalSets++;
          return {
            id: `s-${n}-${i}-${s}`,
            exerciseId: id,
            reps,
            weight,
            completed: true,
            order: s,
          };
        });
        return {
          id: `e-${n}-${i}`,
          exerciseId: id,
          name: lib.get(id)?.name ?? { th: id, en: id },
          sets: done,
          order: i,
        };
      });

      const duration = (60 + ((week + p) % 3) * 5) * 60; // seconds
      workouts.push({
        id: `w-${n++}`,
        workoutDayId: plan.dayId,
        startedAt: startedAt.getTime(),
        endedAt: startedAt.getTime() + duration * 1000,
        exercises: list,
        duration,
        totalVolume,
        totalSets,
        estimatedCalories: Math.round(5 * 70 * (duration / 3600)),
      });
    });
  }
  workouts.sort((a, b) => b.startedAt - a.startedAt);

  const bodyMeasurements: BodyMeasurement[] = [];
  for (let weeksAgo = 0; weeksAgo <= 8; weeksAgo++) {
    const date = new Date(now - weeksAgo * 7 * DAY);
    date.setHours(8, 0, 0, 0);
    bodyMeasurements.push({
      id: `bm-${weeksAgo}`,
      date: date.getTime(),
      weight: Math.round((78 - (8 - weeksAgo) * 0.4) * 10) / 10,
      waist: Math.round(86 - (8 - weeksAgo) * 0.5),
      bodyFat: Math.round((22 - (8 - weeksAgo) * 0.3) * 10) / 10,
    });
  }

  return { workouts, workoutDays, bodyMeasurements };
}
