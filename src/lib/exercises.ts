import { Exercise } from '@/types';

export const exercises: Exercise[] = [
  {
    id: 'squat',
    name: { th: 'สควอท', en: 'Squat' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves', 'Core'],
    equipment: ['Barbell', 'Squat Rack'],
    instructions: {
      th: 'วางบาร์เบลบนไหล่ หลังตรง เข่าพับลงจนขนานพื้น แล้วยืนขึ้น',
      en: 'Place barbell on upper back, keep chest up, squat until thighs parallel, drive up'
    },
    metValue: 6.0
  },
  {
    id: 'deadlift',
    name: { th: 'เดดลิฟท์', en: 'Deadlift' },
    primaryMuscles: ['Hamstrings', 'Glutes', 'Lower Back'],
    secondaryMuscles: ['Quadriceps', 'Traps', 'Forearms'],
    equipment: ['Barbell'],
    instructions: {
      th: 'จับบาร์เบลจากพื้น หลังตรง ดึงขึ้นจนขาสตรง แล้วค่อยๆ วางลง',
      en: 'Grip bar from floor, flat back, drive through heels to stand, lower controlled'
    },
    metValue: 6.0
  },
  {
    id: 'bench_press',
    name: { th: 'เบนช์เพรส', en: 'Bench Press' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Triceps', 'Front Delts'],
    equipment: ['Barbell', 'Bench'],
    instructions: {
      th: 'นอนบนเตียงจับบาร์กว้างกว่าบ่า มือตั้งฉากพื้น ดันขึ้น-ลงควบคุม',
      en: 'Lie on bench, grip wider than shoulders, forearms vertical, press up and down controlled'
    },
    metValue: 5.0
  },
  {
    id: 'pull_up',
    name: { th: 'พูลอัพ', en: 'Pull-up' },
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Biceps', 'Rear Delts', 'Core'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'จับบาร์กว้างกว่าบ่า ดึงตัวขึ้นจนคางเกินบาร์ แล้วลงช้า',
      en: 'Grip bar wider than shoulders, pull until chin clears bar, lower slowly'
    },
    metValue: 8.0
  },
  {
    id: 'barbell_row',
    name: { th: 'บาร์เบล โรว', en: 'Barbell Row' },
    primaryMuscles: ['Lats', 'Rhomboids'],
    secondaryMuscles: ['Rear Delts', 'Biceps', 'Lower Back'],
    equipment: ['Barbell'],
    instructions: {
      th: 'คางตัวไปหน้า หลังแบน ดึงบาร์ขึ้นสู่ท้องล่าง แล้วค่อยๆ ลง',
      en: 'Hinge at hips, flat back, pull bar to lower abs, lower controlled'
    },
    metValue: 5.5
  },
  {
    id: 'overhead_press',
    name: { th: 'โอเวอร์เฮดเพรส', en: 'Overhead Press' },
    primaryMuscles: ['Shoulders'],
    secondaryMuscles: ['Triceps', 'Upper Chest', 'Core'],
    equipment: ['Barbell'],
    instructions: {
      th: 'ยืนจับบาร์ระดับคอ ดันขึ้นเหนือหัวจนแขนตรง แล้วลงช้า',
      en: 'Stand, bar at collarbone, press overhead until arms locked, lower slowly'
    },
    metValue: 4.5
  },
  {
    id: 'lat_pulldown',
    name: { th: 'ลัท พูลดาวน์', en: 'Lat Pulldown' },
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Biceps', 'Rear Delts'],
    equipment: ['Cable Machine'],
    instructions: {
      th: 'นั่งจับบาร์กว้าง ดึงลงสู่หน้าอก ควบคุมขึ้นช้า',
      en: 'Sit, wide grip, pull bar to upper chest, control up slowly'
    },
    metValue: 4.5
  },
  {
    id: 'leg_press',
    name: { th: 'เลกเพรส', en: 'Leg Press' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves'],
    equipment: ['Leg Press Machine'],
    instructions: {
      th: 'นั่งวางเท้ากว้างบ่า บีบน้ำหนักขึ้น จนเข่าพับ 90 องศา แล้วดันขึ้น',
      en: 'Sit, feet shoulder-width, lower until 90 deg knees, press up'
    },
    metValue: 4.0
  },
  {
    id: 'leg_curl',
    name: { th: 'เลกคิร์ล', en: 'Leg Curl' },
    primaryMuscles: ['Hamstrings'],
    secondaryMuscles: ['Calves'],
    equipment: ['Leg Curl Machine'],
    instructions: {
      th: 'นอนหน้าหรือนั่ง ข้อเข่าตรงขอบที่นั่ง โค้งเข่าดึงน้ำหนักขึ้น',
      en: 'Lie or sit, knees at pad edge, curl weight up by bending knees'
    },
    metValue: 3.5
  },
  {
    id: 'dumbbell_bench_press',
    name: { th: 'ดัมเบลล์ เบนช์เพรส', en: 'Dumbbell Bench Press' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Triceps', 'Front Delts'],
    equipment: ['Dumbbells', 'Bench'],
    instructions: {
      th: 'นอนถือดัมเบลล์แต่ละมือ ดันขึ้นจนแขนตรง แล้วลงช้า',
      en: 'Lie holding dumbbells, press up until arms extended, lower controlled'
    },
    metValue: 5.0
  },
  {
    id: 'dumbbell_row',
    name: { th: 'ดัมเบลล์ โรว', en: 'Dumbbell Row' },
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Rhomboids', 'Rear Delts', 'Biceps'],
    equipment: ['Dumbbell', 'Bench'],
    instructions: {
      th: 'หนึ่งขาลงบนเตียง อีกขายืน ดึงดัมเบลล์ขึ้นสู่สะโพก',
      en: 'One knee on bench, other foot planted, pull dumbbell to hip'
    },
    metValue: 4.5
  },
  {
    id: 'dumbbell_shoulder_press',
    name: { th: 'ดัมเบลล์ ชูลเดอร์เพรส', en: 'Dumbbell Shoulder Press' },
    primaryMuscles: ['Shoulders'],
    secondaryMuscles: ['Triceps', 'Upper Chest'],
    equipment: ['Dumbbells'],
    instructions: {
      th: 'ยืมหรือนั่งถือดัมเบลล์ระดับหู ดันขึ้นเหนือหัว แล้วลงช้า',
      en: 'Stand or sit, dumbbells at ears, press overhead, lower controlled'
    },
    metValue: 4.0
  },
  {
    id: 'dumbbell_lateral_raise',
    name: { th: 'ดัมเบลล์ แลทอรัล เรส', en: 'Dumbbell Lateral Raise' },
    primaryMuscles: ['Side Delts'],
    secondaryMuscles: ['Front Delts', 'Traps'],
    equipment: ['Dumbbells'],
    instructions: {
      th: 'ยืนถือดัมเบลล์ข้างต้น ยกข้างจนขนานพื้น แล้วลงช้า',
      en: 'Stand, dumbbells at sides, raise arms out to sides until parallel, lower slowly'
    },
    metValue: 3.0
  },
  {
    id: 'dumbbell_bicep_curl',
    name: { th: 'ดัมเบลล์ ไบเซ็ปคิร์ล', en: 'Dumbbell Bicep Curl' },
    primaryMuscles: ['Biceps'],
    secondaryMuscles: ['Forearms'],
    equipment: ['Dumbbells'],
    instructions: {
      th: 'ยืนถือดัมเบลล์ มือหงายหน้า โค้งศอ้ดึงขึ้น แล้วลงช้า',
      en: 'Stand, palms forward, curl up by bending elbows, lower controlled'
    },
    metValue: 3.0
  },
  {
    id: 'dumbbell_tricep_extension',
    name: { th: 'ดัมเบลล์ ไทเซ็ปเอ็กซ์เตนชั่น', en: 'Dumbbell Tricep Extension' },
    primaryMuscles: ['Triceps'],
    secondaryMuscles: [],
    equipment: ['Dumbbell'],
    instructions: {
      th: 'ถือดัมเบลล์สองมือเหนือหัว บิดข้อมือลงหลังหัว แล้วดันขึ้น',
      en: 'Hold dumbbell overhead both hands, lower behind head, extend up'
    },
    metValue: 3.0
  },
  {
    id: 'incline_dumbbell_press',
    name: { th: 'อินไคลน์ ดัมเบลล์ เพรส', en: 'Incline Dumbbell Press' },
    primaryMuscles: ['Upper Chest'],
    secondaryMuscles: ['Front Delts', 'Triceps'],
    equipment: ['Dumbbells', 'Incline Bench'],
    instructions: {
      th: 'นอนเตียงเอียง 30-45 องศา ดันดัมเบลล์ขึ้น แล้วลงช้า',
      en: 'Lie on 30-45 deg incline bench, press dumbbells up, lower controlled'
    },
    metValue: 5.0
  },
  {
    id: 'decline_bench_press',
    name: { th: 'ดิคลายน์ เบนช์เพรส', en: 'Decline Bench Press' },
    primaryMuscles: ['Lower Chest'],
    secondaryMuscles: ['Triceps', 'Front Delts'],
    equipment: ['Barbell', 'Decline Bench'],
    instructions: {
      th: 'นอนเตียงเอียงลง จับบาร์ ดันขึ้นจากหน้าอกล่าง',
      en: 'Lie on decline bench, grip bar, press from lower chest'
    },
    metValue: 5.0
  },
  {
    id: 'chest_fly',
    name: { th: 'เชสต์ ฟลาย', en: 'Chest Fly' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Front Delts'],
    equipment: ['Dumbbells', 'Bench'],
    instructions: {
      th: 'นอนถือดัมเบลล์ มือหันเข้ากัน แกว่งมือกว้าง แล้วรวมกลับ',
      en: 'Lie, palms facing, open arms wide in arc, bring back together'
    },
    metValue: 3.5
  },
  {
    id: 'cable_fly',
    name: { th: 'เคเบิล ฟลาย', en: 'Cable Fly' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Front Delts'],
    equipment: ['Cable Machine'],
    instructions: {
      th: 'ยืนระหว่างเคเบิล ดึงสายรวมหน้าอก ควบคุมกลับ',
      en: 'Stand between cables, pull handles together at chest, control back'
    },
    metValue: 3.5
  },
  {
    id: 'seated_cable_row',
    name: { th: 'ซีทเดด เคเบิล โรว', en: 'Seated Cable Row' },
    primaryMuscles: ['Lats', 'Rhomboids'],
    secondaryMuscles: ['Rear Delts', 'Biceps'],
    equipment: ['Cable Machine'],
    instructions: {
      th: 'นั่งจับแฮนด์ดิล ดึงสู่ท้อง คว่ำบาคูไหล่ แล้วค่อยปล่อย',
      en: 'Sit, pull handle to abdomen, squeeze shoulder blades, control return'
    },
    metValue: 4.0
  },
  {
    id: 't_bar_row',
    name: { th: 'ที-บาร์ โรว', en: 'T-Bar Row' },
    primaryMuscles: ['Lats', 'Rhomboids'],
    secondaryMuscles: ['Rear Delts', 'Biceps'],
    equipment: ['T-Bar Row Machine', 'Landmine'],
    instructions: {
      th: 'ยืนคางตัว ดึงแฮนด์ดิลขึ้นสู่ท้อง แล้วลงช้า',
      en: 'Stand hinged, pull handles to lower chest, lower controlled'
    },
    metValue: 5.0
  },
  {
    id: 'face_pull',
    name: { th: 'เฟซ พูล', en: 'Face Pull' },
    primaryMuscles: ['Rear Delts', 'Rotator Cuff'],
    secondaryMuscles: ['Traps'],
    equipment: ['Cable Machine', 'Rope Attachment'],
    instructions: {
      th: 'จับเชือก ดึงมุหน้า ยิ้มคว่ำบาคูหลัง แล้วค่อยปล่อย',
      en: 'Pull rope to face, externally rotate, squeeze rear delts, control back'
    },
    metValue: 3.0
  },
  {
    id: 'romanian_deadlift',
    name: { th: 'โรมาเนียน เดดลิฟท์', en: 'Romanian Deadlift' },
    primaryMuscles: ['Hamstrings', 'Glutes'],
    secondaryMuscles: ['Lower Back', 'Forearms'],
    equipment: ['Barbell', 'Dumbbells'],
    instructions: {
      th: 'ยืนจับบาร์ หลังตรง คางตัวไปหน้าจนรู้สึกทาย 뒤 แล้วยืนขึ้น',
      en: 'Stand, flat back, hinge hips back until hamstring stretch, stand up'
    },
    metValue: 5.5
  },
  {
    id: 'hip_thrust',
    name: { th: 'ฮิป ธรัสต์', en: 'Hip Thrust' },
    primaryMuscles: ['Glutes'],
    secondaryMuscles: ['Hamstrings', 'Quadriceps'],
    equipment: ['Barbell', 'Bench'],
    instructions: {
      th: 'หลังสนับเตียง บาร์บนสะโพก ดันสะโพกขึ้นจนตรง แล้วลงช้า',
      en: 'Upper back on bench, bar on hips, drive hips up to full extension, lower slowly'
    },
    metValue: 5.0
  },
  {
    id: 'bulgarian_split_squat',
    name: { th: 'บัลแกเรีย สปลิต สควอท', en: 'Bulgarian Split Squat' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves'],
    equipment: ['Dumbbells', 'Bench'],
    instructions: {
      th: 'ขาหนึ่งหลังวางบนเตียง อีกข้างสควอทลง แล้วขึ้น',
      en: 'Rear foot on bench, front leg squats down, drive up'
    },
    metValue: 6.0
  },
  {
    id: 'walking_lunge',
    name: { th: 'วอลคิ้ง ลันจ์', en: 'Walking Lunge' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves', 'Core'],
    equipment: ['Dumbbells', 'Bodyweight'],
    instructions: {
      th: 'ก้าวหน้าพับเข่า 90 องศา ลงแล้วก้าวขาอื่นต่อเนื่อง',
      en: 'Step forward, drop back knee to 90 deg, step through with other leg'
    },
    metValue: 5.0
  },
  {
    id: 'leg_extension',
    name: { th: 'เลกเอ็กซ์เตนชั่น', en: 'Leg Extension' },
    primaryMuscles: ['Quadriceps'],
    secondaryMuscles: [],
    equipment: ['Leg Extension Machine'],
    instructions: {
      th: 'นั่งข้อเข่าตรงขอบ ยกขาขึ้นจนตรง แล้วลงช้า',
      en: 'Sit, knees at edge, extend legs fully, lower controlled'
    },
    metValue: 3.5
  },
  {
    id: 'calf_raise',
    name: { th: 'คาล์ฟ เรส', en: 'Calf Raise' },
    primaryMuscles: ['Calves'],
    secondaryMuscles: [],
    equipment: ['Calf Raise Machine', 'Dumbbells', 'Smith Machine'],
    instructions: {
      th: 'ยืนปลายเท้าบนขอบ ยกปิดหน้าขึ้นจนสุด แล้วลงช้า',
      en: 'Stand on edge, rise onto toes fully, lower slowly below level'
    },
    metValue: 3.0
  },
  {
    id: 'plank',
    name: { th: 'แพลนก์', en: 'Plank' },
    primaryMuscles: ['Core', 'Abs'],
    secondaryMuscles: ['Shoulders', 'Glutes'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ท่าแพลนก์ มือจับพื้น กระดูกสันหลังตรง ทรงตัวให้นานที่สุด',
      en: 'Forearms on floor, straight line head to heels, hold'
    },
    metValue: 3.0
  },
  {
    id: 'hanging_leg_raise',
    name: { th: 'แฮงกิ้ง เลก เรส', en: 'Hanging Leg Raise' },
    primaryMuscles: ['Abs', 'Hip Flexors'],
    secondaryMuscles: ['Forearms', 'Lats'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'แขวนจับบาร์ ยกขาขึ้นจนขนานพื้น หรือเกิน แล้วลงช้า',
      en: 'Hang from bar, raise legs to parallel or higher, lower controlled'
    },
    metValue: 4.5
  },
  {
    id: 'russian_twist',
    name: { th: 'รัสเซียน ทวิสต์', en: 'Russian Twist' },
    primaryMuscles: ['Obliques', 'Abs'],
    secondaryMuscles: ['Hip Flexors'],
    equipment: ['Dumbbell', 'Medicine Ball', 'Bodyweight'],
    instructions: {
      th: 'นั่งก้มตัวก้อน ไหว้ถ้ำน้ำหนักซ้าย-ขวา',
      en: 'Sit leaned back, rotate torso side to side touching weight'
    },
    metValue: 3.0
  },
  {
    id: 'dumbbell_pullover',
    name: { th: 'ดัมเบลล์ พูลออเวอร์', en: 'Dumbbell Pullover' },
    primaryMuscles: ['Chest', 'Lats'],
    secondaryMuscles: ['Triceps', 'Serratus Anterior'],
    equipment: ['Dumbbell', 'Bench'],
    instructions: {
      th: 'นอนข้ามเตียง ถือดัมเบลล์สองมือ แกว่งลงหลังหัว แล้วยกขึ้น',
      en: 'Lie across bench, hold dumbbell both hands, arc back over head, pull up'
    },
    metValue: 3.5
  },
  {
    id: 'push_up',
    name: { th: 'พุชอัพ', en: 'Push-up' },
    primaryMuscles: ['Chest', 'Triceps', 'Front Delts'],
    secondaryMuscles: ['Core'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ท่าปั๊ม มือกว้างบ่า ลงจนอกเกือบชนพื้น แล้วดันขึ้น',
      en: 'Hands shoulder-width, lower until chest near floor, push up'
    },
    metValue: 4.5
  },
  {
    id: 'dip',
    name: { th: 'ดิป', en: 'Dip' },
    primaryMuscles: ['Triceps', 'Lower Chest'],
    secondaryMuscles: ['Front Delts'],
    equipment: ['Dip Bars', 'Parallel Bars'],
    instructions: {
      th: 'จับบาร์สองข้าง ลงจนข้อมือ 90 องศา แล้วดันขึ้น',
      en: 'Grip bars, lower until elbows 90 deg, press up'
    },
    metValue: 5.0
  },
  {
    id: 'chin_up',
    name: { th: 'ชินอัพ', en: 'Chin-up' },
    primaryMuscles: ['Lats', 'Biceps'],
    secondaryMuscles: ['Rear Delts', 'Forearms'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'จับบาร์มือหงายหน้า ดึงตัวขึ้นจนคางเกินบาร์',
      en: 'Underhand grip, pull until chin clears bar, lower slowly'
    },
    metValue: 8.0
  },
  {
    id: 'machine_chest_press',
    name: { th: 'แมชชีน เชสต์เพรส', en: 'Machine Chest Press' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Triceps', 'Front Delts'],
    equipment: ['Chest Press Machine'],
    instructions: {
      th: 'นั่งจับแฮนด์ดิล ดันหน้าอก ควบคุมกลับ',
      en: 'Sit, press handles forward, control return'
    },
    metValue: 4.0
  },
  {
    id: 'machine_shoulder_press',
    name: { th: 'แมชชีน ชูลเดอร์เพรส', en: 'Machine Shoulder Press' },
    primaryMuscles: ['Shoulders'],
    secondaryMuscles: ['Triceps'],
    equipment: ['Shoulder Press Machine'],
    instructions: {
      th: 'นั่งจับแฮนด์ดิล ดันขึ้นเหนือหัว แล้วลงช้า',
      en: 'Sit, press handles overhead, lower controlled'
    },
    metValue: 4.0
  },
  {
    id: 'cable_tricep_pushdown',
    name: { th: 'เคเบิล ไทเซ็ป พุชดาวน์', en: 'Cable Tricep Pushdown' },
    primaryMuscles: ['Triceps'],
    secondaryMuscles: [],
    equipment: ['Cable Machine', 'Straight Bar', 'Rope', 'V-Bar'],
    instructions: {
      th: 'ยืนจับแฮนด์ดิล ดันลงจนแขนตรง ควบคุมขึ้น',
      en: 'Stand, push down until arms extended, control up'
    },
    metValue: 3.0
  },
  {
    id: 'preacher_curl',
    name: { th: 'พรีชเชอร์ คิร์ล', en: 'Preacher Curl' },
    primaryMuscles: ['Biceps'],
    secondaryMuscles: ['Forearms'],
    equipment: ['Preacher Curl Bench', 'EZ Bar', 'Dumbbell'],
    instructions: {
      th: 'วางข้อมือบนแพด โค้งดัมเบลล์/บาร์ขึ้น แล้วลงช้า',
      en: 'Arms on pad, curl weight up, lower slowly'
    },
    metValue: 3.0
  },
  {
    id: 'hammer_curl',
    name: { th: 'แฮมเมอร์ คิร์ล', en: 'Hammer Curl' },
    primaryMuscles: ['Biceps', 'Brachialis', 'Forearms'],
    secondaryMuscles: [],
    equipment: ['Dumbbells'],
    instructions: {
      th: 'ยืนถือดัมเบลล์ มือหันเข้ากัน โค้งขึ้น แล้วลงช้า',
      en: 'Stand, neutral grip, curl up, lower controlled'
    },
    metValue: 3.0
  },
];

export const muscleGroups = [
  'Chest',
  'Back',
  'Shoulders',
  'Arms',
  'Legs',
  'Core',
  'Glutes',
];

export const equipmentList = [
  'Barbell',
  'Dumbbells',
  'Cable Machine',
  'Machine',
  'Bodyweight',
  'Pull-up Bar',
  'Bench',
  'Smith Machine',
  'Landmine',
];

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find(e => e.id === id);
}

export function getExercisesByMuscleGroup(muscle: string): Exercise[] {
  return exercises.filter(e => 
    e.primaryMuscles.includes(muscle) || e.secondaryMuscles.includes(muscle)
  );
}

export function getExercisesByEquipment(equipment: string): Exercise[] {
  return exercises.filter(e => e.equipment.includes(equipment));
}

export function searchExercises(query: string): Exercise[] {
  const lower = query.toLowerCase();
  return exercises.filter(e => 
    e.name.en.toLowerCase().includes(lower) ||
    e.primaryMuscles.some(m => m.toLowerCase().includes(lower)) ||
    e.secondaryMuscles.some(m => m.toLowerCase().includes(lower)) ||
    e.equipment.some(eq => eq.toLowerCase().includes(lower))
  );
}