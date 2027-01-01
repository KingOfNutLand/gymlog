export interface WorkoutTemplate {
  id: string;
  name: { th: string; en: string };
  // list of exercise ids with optional default set count
  exercises: { exerciseId: string; sets?: number }[];
}

export const templates: WorkoutTemplate[] = [
  {
    id: 'full_body',
    name: { th: 'ฟูลบอดี้', en: 'Full Body' },
    exercises: [
      { exerciseId: 'squat', sets: 3 },
      { exerciseId: 'bench_press', sets: 3 },
      { exerciseId: 'deadlift', sets: 3 },
    ],
  },
  {
    id: 'push_pull_legs',
    name: { th: 'พุช-พูล-เลกส์', en: 'Push Pull Legs' },
    exercises: [
      { exerciseId: 'bench_press', sets: 3 },
      { exerciseId: 'overhead_press', sets: 3 },
      { exerciseId: 'deadlift', sets: 3 },
      { exerciseId: 'lat_pulldown', sets: 3 },
      { exerciseId: 'leg_press', sets: 3 },
    ],
  },
];
