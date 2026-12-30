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
    id: 'bent_arm_pullover',
    name: { th: 'เบนท์-อาร์ม พูลออเวอร์', en: 'Bent-Arm Pullover' },
    // Bent-Arm Pullover: พูลออเวอร์แบบงอศอก (ไม่ใช่ straight-arm) เน้นลัท+หน้าอก ศอกงอค้างราว 90 องศาตลอดการเคลื่อนไหว
    primaryMuscles: ['Lats', 'Chest'],
    secondaryMuscles: ['Triceps', 'Serratus Anterior'],
    equipment: ['Dumbbell', 'Bench'],
    instructions: {
      th: 'นอนบนเตียง ถือดัมเบลล์สองมือ งอศอกค้างราว 90 องศา แกว่งลงหลังหัวจนแขนขนานพื้น รู้สึกยืดลัทและหน้าอก แล้วดึงกลับขึ้นมาเหนือหน้าอก ศอกงอค้างตลอด ควบคุมช้าๆ',
      en: 'Lie on bench, hold a dumbbell with both hands, elbows bent and locked at ~90 deg, arc back over head until upper arms are parallel to the floor, feel the lat and chest stretch, then pull back up over your chest, elbows bent throughout, slow control'
    },
    metValue: 3.5
  },
  {
    id: 'bent_arm_sagittal_pullover',
    name: { th: 'ซาจิจจัล พูลออเวอร์ งอศอก', en: 'Bent-Arm Sagittal Pullover' },
    // Bent-Arm Sagittal Pullover: พูลออเวอร์งอศอกระนาบซาจิจจัล (หันหน้าเข้าเครื่อง ดึงต้นแขนจากด้านหน้าลงหลัง)
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Chest', 'Triceps'],
    equipment: ['Cable Machine', 'Dumbbell'],
    instructions: {
      th: 'งอศอกค้างราว 90 องศา หันหน้าเข้าเครื่อง รอกสูงเหนือหัว ดึงต้นแขนจากด้านหน้าลงและไปด้านหลังจนชิดลำตัว ลำตัวนิ่ง ควบคุมช้าๆ แล้วสลับข้าง',
      en: 'Keep elbow bent and locked at ~90 deg, face the stack with the pulley above head height, pull the upper arm from in front of the torso down and back to your side, torso still, slow control, alternate sides'
    },
    metValue: 3.5
  },
  {
    id: 'bent_arm_frontal_pullover',
    name: { th: 'ฟรอนทัล พูลออเวอร์ งอศอก', en: 'Bent-Arm Frontal Pullover' },
    // Bent-Arm Frontal Pullover: พูลออเวอร์งอศอกระนาบฟรอนทัล (ยืนเฉียง ดึงต้นแขนจากด้านข้างลงชิดชายโครง)
    primaryMuscles: ['Lats', 'Chest'],
    secondaryMuscles: ['Triceps'],
    equipment: ['Cable Machine', 'Dumbbell'],
    instructions: {
      th: 'งอศอกค้างราว 90 องศา ยืนเฉียงกับเครื่อง รอกระดับไหล่ ดึงต้นแขนจากด้านข้างลงมาชิดชายโครง ลำตัวนิ่ง ควบคุมช้าๆ แล้วสลับข้าง',
      en: 'Keep elbow bent and locked at ~90 deg, stand side-on with the pulley at shoulder height, pull the upper arm from out at the side down toward your ribs, torso still, slow control, alternate sides'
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

  // === ADDITIONAL EXERCISES ===

  // Chest
  {
    id: 'incline_barbell_press',
    name: { th: 'อินไคลน์ บาร์เบล เพรส', en: 'Incline Barbell Press' },
    primaryMuscles: ['Upper Chest'],
    secondaryMuscles: ['Front Delts', 'Triceps'],
    equipment: ['Barbell', 'Incline Bench'],
    instructions: {
      th: 'นอนเตียงเอียง 30-45 องศา จับบาร์กว้างบ่า ดันขึ้น แล้วลงช้า',
      en: 'Lie on 30-45 deg incline bench, grip bar shoulder-width, press up, lower controlled'
    },
    metValue: 5.0
  },
  {
    id: 'decline_dumbbell_press',
    name: { th: 'ดิคลายน์ ดัมเบลล์ เพรส', en: 'Decline Dumbbell Press' },
    primaryMuscles: ['Lower Chest'],
    secondaryMuscles: ['Triceps', 'Front Delts'],
    equipment: ['Dumbbells', 'Decline Bench'],
    instructions: {
      th: 'นอนเตียงเอียงลง ถือดัมเบลล์ ดันจากหน้าอกล่าง ขึ้น แล้วลงช้า',
      en: 'Lie on decline bench, press dumbbells from lower chest up, lower controlled'
    },
    metValue: 5.0
  },
  {
    id: 'machine_fly',
    name: { th: 'แมชชีน ฟลาย', en: 'Machine Fly (Pec Deck)' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Front Delts'],
    equipment: ['Pec Deck Machine'],
    instructions: {
      th: 'นั่งจับแฮนด์ดิล มือตรงหน้า รวมมือหน้าอก แล้วค่อยปล่อย',
      en: 'Sit, arms forward, bring handles together at chest, control return'
    },
    metValue: 3.5
  },
  {
    id: 'svend_press',
    name: { th: 'สเวนด์ เพรส', en: 'Svend Press' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Front Delts', 'Triceps'],
    equipment: ['Weight Plate'],
    instructions: {
      th: 'ยืนบีบแผ่นน้ำหนักระหว่างมือ ดันตรงหน้า แล้วดึงกลับหน้าอก',
      en: 'Stand, squeeze plate between palms, press forward, pull back to chest'
    },
    metValue: 3.5
  },

  // Back
  {
    id: 'single_arm_dumbbell_row',
    name: { th: 'ซิงเกิลอาร์ม ดัมเบลล์ โรว', en: 'Single-Arm Dumbbell Row' },
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Rhomboids', 'Rear Delts', 'Biceps'],
    equipment: ['Dumbbell', 'Bench'],
    instructions: {
      th: 'หนึ่งขาลงบนเตียง อีกขายืน ดึงดัมเบลล์ขึ้นสู่สะโพก ควบคุมลง',
      en: 'One knee on bench, pull dumbbell to hip, squeeze lat, lower controlled'
    },
    metValue: 4.5
  },
  {
    id: 'chest_supported_row',
    name: { th: 'เชสต์ ซัพพอร์ตเดด โรว', en: 'Chest-Supported Row' },
    primaryMuscles: ['Lats', 'Rhomboids'],
    secondaryMuscles: ['Rear Delts', 'Biceps'],
    equipment: ['Chest-Supported Row Machine', 'Incline Bench', 'Dumbbells'],
    instructions: {
      th: 'นอนหน้าบนเตียงเอียง ถือดัมเบลล์ ดึงขึ้น คว่ำบาคูหลัง แล้วลงช้า',
      en: 'Lie chest on incline bench, pull dumbbells to hips, squeeze shoulder blades'
    },
    metValue: 4.5
  },
  {
    id: 'pull_over',
    name: { th: 'พูลออเวอร์', en: 'Pull-Over (Barbell/Dumbbell)' },
    primaryMuscles: ['Lats', 'Chest'],
    secondaryMuscles: ['Triceps', 'Serratus Anterior'],
    equipment: ['Barbell', 'Dumbbell', 'Bench'],
    instructions: {
      th: 'นอนข้ามเตียง ถือน้ำหนักสองมือ แกว่งลงหลังหัว แล้วยกขึ้นมาหน้าอก',
      en: 'Lie across bench, hold weight overhead, arc back behind head, pull to chest'
    },
    metValue: 3.5
  },
  {
    id: 'straight_arm_pulldown',
    name: { th: 'สเตรทอาร์ม พูลดาวน์', en: 'Straight-Arm Pulldown' },
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Triceps', 'Rear Delts'],
    equipment: ['Cable Machine', 'Straight Bar'],
    instructions: {
      th: 'ยืนจับบาร์ตรงหน้า แขนตรง ดึงลงสู่สะโพก ควบคุมขึ้น',
      en: 'Stand, arms straight, pull bar down to hips, control return'
    },
    metValue: 4.0
  },
  {
    id: 'inverted_row',
    name: { th: 'อินเวอร์เต็ด โรว', en: 'Inverted Row' },
    primaryMuscles: ['Lats', 'Rhomboids'],
    secondaryMuscles: ['Rear Delts', 'Biceps', 'Core'],
    equipment: ['Barbell', 'Smith Machine', 'TRX'],
    instructions: {
      th: 'นอนใต้บาร์ จับกว้างบ่า ดึงอกขึ้นชนบาร์ แล้วลงช้า',
      en: 'Lie under bar, grip wide, pull chest to bar, lower controlled'
    },
    metValue: 5.0
  },

  // Shoulders
  {
    id: 'arnold_press',
    name: { th: 'อาร์นอลด์ เพรส', en: 'Arnold Press' },
    primaryMuscles: ['Shoulders'],
    secondaryMuscles: ['Triceps', 'Front Delts'],
    equipment: ['Dumbbells'],
    instructions: {
      th: 'นั่งถือดัมเบลล์หน้าอก มือหงายเข้ากัน ดันขึ้นพร้อมบิดมือหงายออกไป',
      en: 'Sit, dumbbells at chest palms facing, press up rotating palms forward'
    },
    metValue: 4.0
  },
  {
    id: 'upright_row',
    name: { th: 'อัปไรท์ โรว', en: 'Upright Row' },
    primaryMuscles: ['Side Delts', 'Traps'],
    secondaryMuscles: ['Front Delts', 'Biceps'],
    equipment: ['Barbell', 'Dumbbells', 'Cable Machine', 'EZ Bar'],
    instructions: {
      th: 'ยืนจับบาร์กว้างสะโพก ดึงขึ้นจนถึงคอ ขอสูงกว่ามือ แล้วลงช้า',
      en: 'Stand, narrow grip, pull bar to chin with elbows higher than hands, lower slowly'
    },
    metValue: 4.0
  },
  {
    id: 'rear_delt_fly',
    name: { th: 'รีเดล ฟลาย', en: 'Rear Delt Fly' },
    primaryMuscles: ['Rear Delts'],
    secondaryMuscles: ['Traps', 'Rhomboids'],
    equipment: ['Dumbbells', 'Cable Machine', 'Pec Deck (reverse)'],
    instructions: {
      th: 'คางตัวไปหน้า ถือดัมเบลล์ แกว่งมือหลัง คว่ำบาคูหลัง แล้วลงช้า',
      en: 'Hinge forward, arms slightly bent, fly arms back squeezing rear delts'
    },
    metValue: 3.0
  },
  {
    id: 'cable_lateral_raise',
    name: { th: 'เคเบิล แลทอรัล เรส', en: 'Cable Lateral Raise' },
    primaryMuscles: ['Side Delts'],
    secondaryMuscles: ['Front Delts'],
    equipment: ['Cable Machine', 'Single Handle'],
    instructions: {
      th: 'ยืนข้างเคเบิล จับแฮนด์ดิลข้ามตัว ยกข้างจนขนานพื้น แล้วลงช้า',
      en: 'Stand sideways to cable, pull handle across body up to side, lower controlled'
    },
    metValue: 3.0
  },
  {
    id: 'front_raise',
    name: { th: 'ฟรอนท์ เรส', en: 'Front Raise' },
    primaryMuscles: ['Front Delts'],
    secondaryMuscles: ['Side Delts'],
    equipment: ['Dumbbells', 'Barbell', 'Cable Machine', 'Weight Plate'],
    instructions: {
      th: 'ยืนถือน้ำหนักหน้าสะโพก ยกตรงหน้าจนขนานพื้น แล้วลงช้า',
      en: 'Stand, raise weight forward to shoulder height, lower controlled'
    },
    metValue: 3.0
  },

  // Arms
  {
    id: 'concentration_curl',
    name: { th: 'คอนเซนทริชั่น คิร์ล', en: 'Concentration Curl' },
    primaryMuscles: ['Biceps'],
    secondaryMuscles: ['Forearms'],
    equipment: ['Dumbbell'],
    instructions: {
      th: 'นั่งข้อศอกจับสะโพกใน โค้งดัมเบลล์ขึ้นคว่ำไบเซ็ป แล้วลงช้า',
      en: 'Sit, elbow against inner thigh, curl dumbbell up squeezing bicep, lower slow'
    },
    metValue: 3.0
  },
  {
    id: 'spider_curl',
    name: { th: 'สไปเดอร์ คิร์ล', en: 'Spider Curl' },
    primaryMuscles: ['Biceps'],
    secondaryMuscles: ['Forearms'],
    equipment: ['Dumbbells', 'EZ Bar', 'Incline Bench'],
    instructions: {
      th: 'นอนหน้าบนเตียงเอียง แขนแขวน โค้งน้ำหนักขึ้น แล้วลงช้า',
      en: 'Lie chest on incline bench, arms hanging, curl weight up, lower controlled'
    },
    metValue: 3.0
  },
  {
    id: 'zottman_curl',
    name: { th: 'ซอตต์มาน คิร์ล', en: 'Zottman Curl' },
    primaryMuscles: ['Biceps', 'Brachialis', 'Forearms'],
    secondaryMuscles: [],
    equipment: ['Dumbbells'],
    instructions: {
      th: 'โค้งขึ้นมือหงายหน้า บนสุดบิดมือหงายหลัง ลงช้ามือหงายหลัง',
      en: 'Curl up palms up, rotate palms down at top, lower palms down, rotate back'
    },
    metValue: 3.0
  },
  {
    id: 'cable_bicep_curl',
    name: { th: 'เคเบิล ไบเซ็ป คิร์ล', en: 'Cable Bicep Curl' },
    primaryMuscles: ['Biceps'],
    secondaryMuscles: ['Forearms'],
    equipment: ['Cable Machine', 'Straight Bar', 'Rope', 'EZ Bar'],
    instructions: {
      th: 'ยืนจับแฮนด์ดิลเคเบิล โค้งขึ้น คว่ำไบเซ็ป แล้วควบคุมลง',
      en: 'Stand facing cable, curl handle up, squeeze bicep, control down'
    },
    metValue: 3.0
  },
  {
    id: 'overhead_tricep_extension',
    name: { th: 'โอเวอร์เฮด ไทเซ็ป เอ็กซ์เตนชั่น', en: 'Overhead Tricep Extension' },
    primaryMuscles: ['Triceps'],
    secondaryMuscles: [],
    equipment: ['Dumbbell', 'EZ Bar', 'Cable Machine'],
    instructions: {
      th: 'ถือน้ำหนักเหนือหัว บิดข้อมือลงหลังหัว แล้วดันขึ้นจนแขนตรง',
      en: 'Hold weight overhead, lower behind head, extend arms up'
    },
    metValue: 3.0
  },
  {
    id: 'close_grip_bench_press',
    name: { th: 'โคลสกริป เบนช์เพรส', en: 'Close-Grip Bench Press' },
    primaryMuscles: ['Triceps'],
    secondaryMuscles: ['Chest', 'Front Delts'],
    equipment: ['Barbell', 'Bench'],
    instructions: {
      th: 'นอนจับบาร์กว้างไหล่ ดันขึ้นจากหน้าอก เน้นไทเซ็ป',
      en: 'Lie on bench, shoulder-width grip, press emphasizing triceps'
    },
    metValue: 5.0
  },
  {
    id: 'diamond_push_up',
    name: { th: 'ไดมอนด์ พุชอัพ', en: 'Diamond Push-up' },
    primaryMuscles: ['Triceps'],
    secondaryMuscles: ['Chest', 'Front Delts'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ท่าปั๊ม มือจับกันรูปไดมอนด์ ใต้หน้าอก ลง-ขึ้น เน้นไทเซ็ป',
      en: 'Hands close forming diamond under chest, lower and press focusing triceps'
    },
    metValue: 5.0
  },
  {
    id: 'bench_dip',
    name: { th: 'เบนช์ ดิป', en: 'Bench Dip' },
    primaryMuscles: ['Triceps'],
    secondaryMuscles: ['Front Delts', 'Lower Chest'],
    equipment: ['Bench', 'Bodyweight'],
    instructions: {
      th: 'นั่งขอบเตียง มือจับขอบ ลงจนข้อมือ 90 องศา แล้วดันขึ้น',
      en: 'Hands on bench edge behind, lower until elbows 90 deg, press up'
    },
    metValue: 4.0
  },

  // Legs
  {
    id: 'romanian_deadlift_dumbbell',
    name: { th: 'โรมาเนียน เดดลิฟท์ ดัมเบลล์', en: 'Dumbbell Romanian Deadlift' },
    primaryMuscles: ['Hamstrings', 'Glutes'],
    secondaryMuscles: ['Lower Back', 'Forearms'],
    equipment: ['Dumbbells'],
    instructions: {
      th: 'ยืนถือดัมเบลล์ หลังตรง คางตัวไปหน้าจนรู้สึกทาย 뒤 แล้วยืนขึ้น',
      en: 'Hold dumbbells, flat back, hinge hips back until hamstring stretch, stand up'
    },
    metValue: 5.5
  },
  {
    id: 'single_leg_rdl',
    name: { th: 'ซิงเกิลเล็ก อาร์ดีแอล', en: 'Single-Leg RDL' },
    primaryMuscles: ['Hamstrings', 'Glutes'],
    secondaryMuscles: ['Core', 'Lower Back'],
    equipment: ['Dumbbell', 'Kettlebell', 'Bodyweight'],
    instructions: {
      th: 'ยืนขาข้างเดียว ถือน้ำหนักมือตรงข้าม คางตัวไปหน้า ขาอีกข้างยกหลัง',
      en: 'Stand on one leg, hold weight opposite hand, hinge forward, back leg rises'
    },
    metValue: 6.0
  },
  {
    id: 'glute_bridge',
    name: { th: 'กลูต บริดจ์', en: 'Glute Bridge' },
    primaryMuscles: ['Glutes'],
    secondaryMuscles: ['Hamstrings', 'Core'],
    equipment: ['Bodyweight', 'Barbell', 'Dumbbell', 'Resistance Band'],
    instructions: {
      th: 'นอนหลัง เข่าพับ วางน้ำหนักบนสะโพก ดันสะโพกขึ้นจนตรง คว่ำกลูต',
      en: 'Lie on back, knees bent, drive hips up squeezing glutes, lower controlled'
    },
    metValue: 4.0
  },
  {
    id: 'cable_kickback',
    name: { th: 'เคเบิล คิกแบ็ก', en: 'Cable Kickback' },
    primaryMuscles: ['Glutes'],
    secondaryMuscles: ['Hamstrings'],
    equipment: ['Cable Machine', 'Ankle Strap'],
    instructions: {
      th: 'ต่อสายข้อเท้า ยืนหน้าเคเบิล เตะข้างล่างหลัง คว่ำกลูต แล้วควบคุมกลับ',
      en: 'Ankle strap on, face machine, kick leg back squeezing glute, control return'
    },
    metValue: 4.0
  },
  {
    id: 'sumo_squat',
    name: { th: 'ซูโมะ สควอท', en: 'Sumo Squat' },
    primaryMuscles: ['Glutes', 'Quadriceps', 'Inner Thighs'],
    secondaryMuscles: ['Hamstrings', 'Calves', 'Core'],
    equipment: ['Dumbbell', 'Kettlebell', 'Barbell', 'Bodyweight'],
    instructions: {
      th: 'ยืนกว้างกว่าบ่า เท้าหงายออก ถือน้ำหนักระหว่างขา สควอทลง แล้วขึ้น',
      en: 'Wide stance toes out, hold weight between legs, squat down, drive up'
    },
    metValue: 6.0
  },
  {
    id: 'goblet_squat',
    name: { th: 'ก็อบเล็ท สควอท', en: 'Goblet Squat' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves', 'Core'],
    equipment: ['Dumbbell', 'Kettlebell'],
    instructions: {
      th: 'จับดัมเบลล์/เคทเทิลหน้าอก สควอทลงจนขนานพื้น แล้วดันขึ้น',
      en: 'Hold weight at chest, squat until thighs parallel, drive up'
    },
    metValue: 5.5
  },
  {
    id: 'step_up',
    name: { th: 'สเต็ปอัพ', en: 'Step-Up' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves'],
    equipment: ['Bench', 'Box', 'Dumbbells'],
    instructions: {
      th: 'ยืนหน้าเตียง/กล่อง ก้าวขาขึ้นเต็มขา ดันตัวขึ้น แล้วลงช้า',
      en: 'Stand facing box, step up driving through heel, step down controlled'
    },
    metValue: 5.0
  },
  {
    id: 'reverse_lunge',
    name: { th: 'ริเวิร์ส ลันจ์', en: 'Reverse Lunge' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves', 'Core'],
    equipment: ['Dumbbells', 'Bodyweight'],
    instructions: {
      th: 'ยืน ก้าวถอยหลัง พับเข่าทั้งสอง 90 องศา แล้วดันขึ้น',
      en: 'Step back, drop both knees to 90 deg, drive through front heel to stand'
    },
    metValue: 5.0
  },
  {
    id: 'side_lunge',
    name: { th: 'ไซด์ ลันจ์', en: 'Side Lunge' },
    primaryMuscles: ['Quadriceps', 'Glutes', 'Inner Thighs'],
    secondaryMuscles: ['Hamstrings', 'Calves'],
    equipment: ['Dumbbells', 'Bodyweight', 'Kettlebell'],
    instructions: {
      th: 'ยืน ก้าวข้างกว้าง พับเข่าข้างนั้น อีกขายืดตรง แล้วดันกลับ',
      en: 'Wide step sideways, bend knee hip back, other leg straight, drive back'
    },
    metValue: 4.5
  },
  {
    id: 'leg_press_single_leg',
    name: { th: 'เลกเพรส ขาเดียว', en: 'Single-Leg Leg Press' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves'],
    equipment: ['Leg Press Machine'],
    instructions: {
      th: 'นั่ง ใช้ขาเดียว บีบน้ำหนักขึ้น แล้วควบคุมลงจนเข่า 90 องศา',
      en: 'Sit, one foot on platform, press up, lower until 90 deg knee'
    },
    metValue: 4.5
  },
  {
    id: 'seated_calf_raise',
    name: { th: 'ซีทเดด คาล์ฟ เรส', en: 'Seated Calf Raise' },
    primaryMuscles: ['Calves'],
    secondaryMuscles: [],
    equipment: ['Seated Calf Raise Machine', 'Dumbbell on Knees'],
    instructions: {
      th: 'นั่งเข่าพับ 90 องศา วางน้ำหนักบนขา ยกปิดหน้าขึ้นสุด แล้วลงต่ำกว่าระดับ',
      en: 'Sit knees 90 deg, weight on thighs, rise onto toes, lower below level'
    },
    metValue: 3.0
  },
  {
    id: 'standing_calf_raise_single_leg',
    name: { th: 'สแตนดิ้ง คาล์ฟ เรส ขาเดียว', en: 'Single-Leg Standing Calf Raise' },
    primaryMuscles: ['Calves'],
    secondaryMuscles: [],
    equipment: ['Bodyweight', 'Dumbbell', 'Calf Raise Machine'],
    instructions: {
      th: 'ยืนขาเดียวปลายเท้าบนขอบ ยกปิดหน้าขึ้นสุด แล้วลงช้าต่ำกว่าระดับ',
      en: 'Stand on one foot on edge, rise onto toes fully, lower slowly below level'
    },
    metValue: 3.0
  },

  // Core
  {
    id: 'side_plank',
    name: { th: 'ไซด์ แพลนก์', en: 'Side Plank' },
    primaryMuscles: ['Obliques', 'Core'],
    secondaryMuscles: ['Shoulders', 'Glutes'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'นอนซ้าง ตักตัวด้วยข้อมือ ขาเรียงกัน ทรงตัวให้ร่างกายตรง',
      en: 'Lie on side, forearm down, feet stacked, hold body in straight line'
    },
    metValue: 3.0
  },
  {
    id: 'bird_dog',
    name: { th: 'เบิร์ด ด็อก', en: 'Bird Dog' },
    primaryMuscles: ['Core', 'Lower Back', 'Glutes'],
    secondaryMuscles: ['Shoulders'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ท่าคนหมา ยกมือข้างหนึ่ง ขาข้างตรงข้าม ขนานพื้น สลับข้าง',
      en: 'On all fours, extend opposite arm and leg parallel to floor, alternate'
    },
    metValue: 2.5
  },
  {
    id: 'dead_bug',
    name: { th: 'เดด บั๊ก', en: 'Dead Bug' },
    primaryMuscles: ['Core', 'Abs'],
    secondaryMuscles: ['Hip Flexors'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'นอนหลัง มือ-ขาเอียง 90 องศา ลดมือข้างหนึ่ง-ขาข้างตรงข้าม สลับ',
      en: 'Lie on back, arms up legs 90 deg, lower opposite arm and leg, alternate'
    },
    metValue: 2.5
  },
  {
    id: 'cable_crunch',
    name: { th: 'เคเบิล ครันช์', en: 'Cable Crunch' },
    primaryMuscles: ['Abs'],
    secondaryMuscles: ['Obliques'],
    equipment: ['Cable Machine', 'Rope Attachment'],
    instructions: {
      th: 'กอดเชือกเคเบิลหลังคอ นั่งคว่ำตัวโค้งลง คว่ำอัพส์ แล้วขึ้นช้า',
      en: 'Kneel, rope behind head, crunch down squeezing abs, return controlled'
    },
    metValue: 3.5
  },
  {
    id: 'ab_wheel_rollout',
    name: { th: 'อับ วีล โรลเอาต์', en: 'Ab Wheel Rollout' },
    primaryMuscles: ['Abs', 'Core'],
    secondaryMuscles: ['Shoulders', 'Lats'],
    equipment: ['Ab Wheel', 'Barbell'],
    instructions: {
      th: 'กอดล้อ/บาร์ เดินมือไปหน้าจนตัวเกือบแบน แล้วดึงกลับ',
      en: 'Kneel, roll wheel forward until body nearly flat, pull back using abs'
    },
    metValue: 4.0
  },
  {
    id: 'toes_to_bar',
    name: { th: 'ทอส 투 บาร์', en: 'Toes to Bar' },
    primaryMuscles: ['Abs', 'Hip Flexors'],
    secondaryMuscles: ['Forearms', 'Lats'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'แขวนจับบาร์ ยกเท้าชนบาร์ แล้วควบคุมลง อย่าโค้งตัว',
      en: 'Hang from bar, raise toes to touch bar, control down, no swinging'
    },
    metValue: 5.0
  },
  {
    id: 'v_up',
    name: { th: 'วี-อัพ', en: 'V-Up' },
    primaryMuscles: ['Abs', 'Hip Flexors'],
    secondaryMuscles: ['Obliques'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'นอนหลัง มือเหนือหัว ยกมือ-เท้าพร้อมกันจนชนกัน รูป V แล้วลงช้า',
      en: 'Lie back, arms overhead, raise legs and torso simultaneously to touch, lower slow'
    },
    metValue: 3.5
  },

  // Full Body / Conditioning
  {
    id: 'burpee',
    name: { th: 'เบอร์พี', en: 'Burpee' },
    primaryMuscles: ['Full Body'],
    secondaryMuscles: ['Chest', 'Shoulders', 'Quadriceps', 'Core'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ยืน -> ก้มจับพื้น -> ข้ามขายังหลังท่าปั๊ม -> กระโดดขึ้นยืน',
      en: 'Stand -> squat hands down -> jump back to pushup -> jump up to stand'
    },
    metValue: 8.0
  },
  {
    id: 'kettlebell_swing',
    name: { th: 'เคทเทิลเบลล์ สวิง', en: 'Kettlebell Swing' },
    primaryMuscles: ['Glutes', 'Hamstrings', 'Core'],
    secondaryMuscles: ['Shoulders', 'Lower Back', 'Forearms'],
    equipment: ['Kettlebell'],
    instructions: {
      th: 'จับเคทเทิลระหว่างขา คางตัวสวิงขึ้นระดับอก ดันสะโพก แล้วปล่อยลง',
      en: 'Hinge hips, swing KB between legs, drive hips to swing to chest height'
    },
    metValue: 7.0
  },
  {
    id: 'turkish_get_up',
    name: { th: 'เตอร์กิช เก็ตอัพ', en: 'Turkish Get-Up' },
    primaryMuscles: ['Shoulders', 'Core', 'Glutes'],
    secondaryMuscles: ['Hip Flexors', 'Triceps'],
    equipment: ['Kettlebell', 'Dumbbell'],
    instructions: {
      th: 'นอนถือเคทเทิลเหนือหัว ขึ้นนั่ง -> ยืน -> นอนกลับ ตลอดคราวแขนตรง',
      en: 'Lie holding KB overhead, stand up keeping arm locked, reverse to lie down'
    },
    metValue: 5.5
  },
  {
    id: 'farmer_walk',
    name: { th: 'ฟาร์เมอร์ วอล์ก', en: 'Farmer Walk' },
    primaryMuscles: ['Forearms', 'Traps', 'Core', 'Glutes'],
    secondaryMuscles: ['Shoulders', 'Legs'],
    equipment: ['Dumbbells', 'Kettlebells', 'Farmer Walk Handles'],
    instructions: {
      th: 'ถือน้ำหนักหนักทั้งสองมือ เดินตรงไป ขั้นมั่น คว่ำโครงอก ไปให้ได้ไกลสุด',
      en: 'Hold heavy weights at sides, walk tall with shoulders back, go for distance'
    },
    metValue: 4.5
  },
  {
    id: 'clean_and_press',
    name: { th: 'คลีน แอนด์ เพรส', en: 'Clean and Press' },
    primaryMuscles: ['Full Body'],
    secondaryMuscles: ['Shoulders', 'Legs', 'Core', 'Back'],
    equipment: ['Barbell', 'Dumbbells', 'Kettlebells'],
    instructions: {
      th: 'จากพื้น ดึงน้ำหนักขึ้นระดับคอ (clean) แล้วดันขึ้นเหนือหัว (press)',
      en: 'From floor, explosively pull to shoulders, then press overhead'
    },
    metValue: 7.0
  },
  {
    id: 'thruster',
    name: { th: 'ธรัสเตอร์', en: 'Thruster' },
    primaryMuscles: ['Full Body'],
    secondaryMuscles: ['Quadriceps', 'Glutes', 'Shoulders', 'Triceps'],
    equipment: ['Barbell', 'Dumbbells', 'Kettlebells'],
    instructions: {
      th: 'ถือน้ำหนักระดับคอ สควอทลง แล้วดันขึ้นเหนือหัวทีเดียว',
      en: 'Hold weight at shoulders, front squat, drive up pressing overhead in one motion'
    },
    metValue: 8.0
  },
  {
    id: 'man_maker',
    name: { th: 'แมน เมเกอร์', en: 'Man Maker' },
    primaryMuscles: ['Full Body'],
    secondaryMuscles: ['Chest', 'Back', 'Shoulders', 'Legs', 'Core'],
    equipment: ['Dumbbells'],
    instructions: {
      th: 'พุชอัพถือดัมเบลล์ -> โรวสลับข้าง -> แคลน -> ฟรอนท์ สควอท -> โอเวอร์เฮด เพรส',
      en: 'Pushup on DBs -> alt rows -> clean -> front squat -> overhead press'
    },
    metValue: 9.0
  },

  // === SBL (Science Based Lifter) EXERCISES ===

  // Chest
  {
    id: 'incline_cable_press',
    name: { th: 'อินไคลน์ เคเบิล เพรส', en: 'Incline Cable Press' },
    primaryMuscles: ['Upper Chest'],
    secondaryMuscles: ['Front Delts', 'Triceps'],
    equipment: ['Cable Machine', 'Incline Bench'],
    instructions: {
      th: 'นั่งเตียงเอียงระหว่างเคเบิล ดันมือรวมกันบนหน้าอก ควบคุมกลับ',
      en: 'Sit incline bench between cables, press handles together at upper chest, control back'
    },
    metValue: 4.5
  },
  {
    id: 'dips_weighted',
    name: { th: 'ดิป ถ่วงน้ำหนัก', en: 'Weighted Dips' },
    primaryMuscles: ['Lower Chest', 'Triceps'],
    secondaryMuscles: ['Front Delts'],
    equipment: ['Dip Bars', 'Weight Belt', 'Dumbbell'],
    instructions: {
      th: 'สวมเข็มขัดถ่วงน้ำหนัก จับบาร์สองข้าง ลงจนข้อมือ 90 องศา แล้วดันขึ้น',
      en: 'Wear dip belt, grip bars, lower until elbows 90 deg, press up'
    },
    metValue: 6.0
  },

  // Back
  {
    id: 'machine_row',
    name: { th: 'แมชชีน โรว (Seated Row)', en: 'Machine Row' },
    primaryMuscles: ['Lats', 'Rhomboids'],
    secondaryMuscles: ['Rear Delts', 'Biceps'],
    equipment: ['Machine Row'],
    instructions: {
      th: 'นั่งจับแฮนด์ดิล ดึงสู่ท้อง คว่ำบาคูหลัง แล้วควบคุมกลับ',
      en: 'Sit, pull handle to abdomen, squeeze shoulder blades, control return'
    },
    metValue: 4.0
  },
  {
    id: 'good_morning',
    name: { th: 'กูด มอร์นิง', en: 'Good Morning' },
    primaryMuscles: ['Lower Back', 'Hamstrings'],
    secondaryMuscles: ['Glutes'],
    equipment: ['Barbell'],
    instructions: {
      th: 'วางบาร์บนไหล่ คางตัวไปหน้า หลังตรง จนรู้สึกทาย 뒤 แล้วยืนขึ้น',
      en: 'Bar on upper back, hinge hips flat back until hamstring stretch, stand up'
    },
    metValue: 5.0
  },
  {
    id: 'smith_squat',
    name: { th: 'สควอทสมิธ', en: 'Smith Machine Squat' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves'],
    equipment: ['Smith Machine'],
    instructions: {
      th: 'ยืนใต้บาร์สมิธ คางตัวสควอทลงจนขนานพื้น แล้วดันขึ้น',
      en: 'Stand under Smith bar, squat to parallel, drive up'
    },
    metValue: 6.0
  },

  // Shoulders
  {
    id: 'shrugs',
    name: { th: 'ชรักส์ (ยกไหล่)', en: 'Barbell Shrugs' },
    primaryMuscles: ['Traps'],
    secondaryMuscles: [],
    equipment: ['Barbell', 'Dumbbells'],
    instructions: {
      th: 'ยืนถือน้ำหนัก ยกไหล่ขึ้นหู ค้างไว้ แล้วค่อยปล่อย',
      en: 'Stand holding weight, shrug shoulders up to ears, hold, lower controlled'
    },
    metValue: 3.0
  },
  {
    id: 'face_pull_rope',
    name: { th: 'เฟซ พูล เชือก', en: 'Face Pull (Rope)' },
    primaryMuscles: ['Rear Delts', 'Rotator Cuff'],
    secondaryMuscles: ['Traps', 'Rhomboids'],
    equipment: ['Cable Machine', 'Rope'],
    instructions: {
      th: 'จับเชือก ดึงมุหน้า บิดข้อมือ คว่ำบาคูหลัง แล้วควบคุมกลับ',
      en: 'Pull rope to face, externally rotate, squeeze rear delts, control back'
    },
    metValue: 3.0
  },

  // Arms
  {
    id: 'incline_db_curl',
    name: { th: 'อินไคลน์ ดัมเบลล์ คิร์ล', en: 'Incline DB Curl' },
    primaryMuscles: ['Biceps'],
    secondaryMuscles: ['Forearms'],
    equipment: ['Dumbbells', 'Incline Bench'],
    instructions: {
      th: 'นอนเตียงเอียง ถือดัมเบลล์ทั้งสองข้าง โค้งขึ้น แล้วลงช้า',
      en: 'Lie on incline bench, hold dumbbells arms hanging, curl up, lower controlled'
    },
    metValue: 3.0
  },
  {
    id: 'tricep_rope_pushdown',
    name: { th: 'เคเบิล ไทเซ็ป พุชดาวน์ เชือก', en: 'Tricep Rope Pushdown' },
    primaryMuscles: ['Triceps'],
    secondaryMuscles: [],
    equipment: ['Cable Machine', 'Rope'],
    instructions: {
      th: 'จับเชือกเคเบิล ดันลงจนแขนตรง แยกเชือกออกเล็กน้อย แล้วควบคุมขึ้น',
      en: 'Push rope down until arms extended, slight flare at bottom, control up'
    },
    metValue: 3.0
  },
  {
    id: 'skullcrusher',
    name: { th: 'สกัลล์เครสเชอร์', en: 'Skullcrusher (Lying Tricep Extension)' },
    primaryMuscles: ['Triceps'],
    secondaryMuscles: [],
    equipment: ['EZ Bar', 'Dumbbells', 'Bench'],
    instructions: {
      th: 'นอนบนเตียง ถืออีซีบาร์เหนือหน้าอก ยืดข้อมือลงหลังหัว แล้วดันขึ้น',
      en: 'Lie on bench, hold EZ bar over chest, lower behind head, extend up'
    },
    metValue: 3.5
  },

  // Legs
  {
    id: 'hack_squat',
    name: { th: 'แฮ็ก สควอท', en: 'Hack Squat' },
    primaryMuscles: ['Quadriceps'],
    secondaryMuscles: ['Glutes', 'Calves'],
    equipment: ['Hack Squat Machine'],
    instructions: {
      th: 'หลังพิงแผ่น Hack Squat วางเท้าบนแพลตฟอร์ม สควอทลง แล้วดันขึ้น',
      en: 'Back on pad, feet on platform, squat down, press up'
    },
    metValue: 6.0
  },
  {
    id: 'nordic_curl',
    name: { th: 'นอร์ดิก เคิร์ล', en: 'Nordic Curl' },
    primaryMuscles: ['Hamstrings'],
    secondaryMuscles: ['Calves', 'Core'],
    equipment: ['Nordic Curl Bench', 'Bodyweight'],
    instructions: {
      th: 'คุกเข่าปลายเท้ายึด ค่อยๆ โน้มตัวลงหน้าจนสุด แล้วดึงกลับด้วยแฮมสตริง',
      en: 'Kneel feet anchored, lower body forward slowly, pull back with hamstrings'
    },
    metValue: 7.0
  },
  {
    id: 'leg_press_feet_high',
    name: { th: 'เลกเพรส วางเท้าสูง', en: 'Leg Press (High Feet)' },
    primaryMuscles: ['Glutes', 'Hamstrings'],
    secondaryMuscles: ['Quadriceps'],
    equipment: ['Leg Press Machine'],
    instructions: {
      th: 'นั่งวางเท้าสูงบนแพลตฟอร์ม บีบน้ำหนักขึ้น เน้นกลูตและแฮมสตริง',
      en: 'Sit, feet high on platform, press emphasizing glutes and hamstrings'
    },
    metValue: 4.0
  },

  // Core
  {
    id: 'leg_raise',
    name: { th: 'เลก เรส', en: 'Leg Raise' },
    primaryMuscles: ['Abs', 'Hip Flexors'],
    secondaryMuscles: ['Obliques'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'นอนหลัง มือสองข้างอยู่ข้างลำตัว ยกขาตรงขึ้นจนขนานพื้น แล้วลงช้า',
      en: 'Lie on back, arms at sides, raise straight legs to parallel, lower controlled'
    },
    metValue: 3.5
  },
  {
    id: 'plank_weighted',
    name: { th: 'แพลนก์ ถ่วงน้ำหนัก', en: 'Weighted Plank' },
    primaryMuscles: ['Core', 'Abs'],
    secondaryMuscles: ['Shoulders', 'Glutes'],
    equipment: ['Weight Plate', 'Bodyweight'],
    instructions: {
      th: 'วางแผ่นน้ำหนักบนหลัง ท่าแพลนก์ ทรงตัวให้นานที่สุด',
      en: 'Place plate on back, forearm plank, hold body straight'
    },
    metValue: 3.5
  },

  // === SBL SINGLE-ARM / ISOLATION EXERCISES ===

  {
    id: 'sa_recline_curl',
    name: { th: 'ซิงเกิลอาร์ม รีไคลน์ คิร์ล', en: 'Single Arm Recline Curl' },
    primaryMuscles: ['Biceps'],
    secondaryMuscles: ['Forearms'],
    equipment: ['Dumbbell', 'Incline Bench'],
    instructions: {
      th: 'นั่งเตียงเอียง ถือดัมเบลล์ข้างเดียว แขนห้อยลง โค้งขึ้น แล้วลงช้า',
      en: 'Sit on incline bench, hold dumbbell one arm hanging, curl up, lower controlled'
    },
    metValue: 3.0
  },
  {
    id: 'sa_machine_lateral_raise',
    name: { th: 'ซิงเกิลอาร์ม แมชชีน แลทอรัล เรส', en: 'Single Arm Machine Lateral Raise' },
    primaryMuscles: ['Side Delts'],
    secondaryMuscles: ['Front Delts', 'Traps'],
    equipment: ['Machine', 'Shoulder Press Machine'],
    instructions: {
      th: 'นั่งแมชชีน ยกข้างข้างเดียวจนขนานพื้น แล้วลงช้า',
      en: 'Sit on machine, raise one arm to side until parallel, lower controlled'
    },
    metValue: 3.0
  },
  {
    id: 'sa_pec_deck',
    name: { th: 'ซิงเกิลอาร์ม เพ็คเดก', en: 'Single Arm Pec Deck' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Front Delts'],
    equipment: ['Pec Deck Machine'],
    instructions: {
      th: 'นั่งเพ็คเดก รวมมือข้างเดียวเข้าหน้าอก แล้วควบคุมกลับ',
      en: 'Sit on pec deck, bring one arm together at chest, control back'
    },
    metValue: 3.5
  },
  {
    id: 'sa_kelso_shrug',
    name: { th: 'ซิงเกิลอาร์ม เคลโซ ชรัคส์', en: 'Single Arm Kelso Shrug' },
    primaryMuscles: ['Traps'],
    secondaryMuscles: [],
    equipment: ['Machine Row', 'Dumbbell'],
    instructions: {
      th: 'จับแฮนด์ดิลแมชชีนโรว ข้างเดียว ยกไหล่ขึ้นตรง คว่ำทราปิซิอัส แล้วปล่อย',
      en: 'Grip machine row handle one arm, shrug shoulder straight up squeeze traps, release'
    },
    metValue: 3.0
  },
  {
    id: 'supination',
    name: { th: 'ซุปิเนชั่น ข้อมือ', en: 'Supination (Forearm)' },
    primaryMuscles: ['Forearms'],
    secondaryMuscles: [],
    equipment: ['Dumbbell'],
    instructions: {
      th: 'ถือดัมเบลล์มือหงายหลัง บิดข้อมือหงายหน้า แล้วกลับ',
      en: 'Hold dumbbell palm down, rotate palm up, return'
    },
    metValue: 2.5
  },
  {
    id: 'supination_curl',
    name: { th: 'ซุปิเนชั่น (ไบเซ็ป)', en: 'Supination (Biceps)' },
    primaryMuscles: ['Biceps'],
    secondaryMuscles: ['Forearms'],
    equipment: ['Dumbbell'],
    instructions: {
      th: 'ยืนถือดัมเบลล์ฝ่ามือหงายลง งอข้อศอก 90 องศาค้างไว้ แล้วบิดฝ่ามือหงายขึ้นจนสุด ค่อยๆ บิดกลับ ข้อศอกไม่ขยับ',
      en: 'Hold dumbbells elbows bent 90 degrees fixed, rotate palms up to full supination, return slow, elbows stay pinned'
    },
    metValue: 2.5
  },
  {
    id: 'sa_wrist_extension',
    name: { th: 'ซิงเกิลอาร์ม วrist เอ็กซ์เตนชั่น เคเบิล', en: 'Single Arm Wrist Extension (Cable)' },
    primaryMuscles: ['Forearms'],
    secondaryMuscles: [],
    equipment: ['Cable Machine', 'Straight Bar'],
    instructions: {
      th: 'จับบาร์เคเบิลมือเดียว ฝ่ามือหงายลง ยกข้อมือขึ้น แล้วค่อยปล่อย',
      en: 'Grip cable bar one hand palm down, extend wrist up, lower controlled'
    },
    metValue: 2.5
  },
  {
    id: 'sa_carter_extension',
    name: { th: 'ซิงเกิลอาร์ม คาร์เตอร์ เอ็กซ์เตนชั่น', en: 'Single Arm Carter Extension' },
    primaryMuscles: ['Triceps'],
    secondaryMuscles: [],
    equipment: ['Cable Machine', 'Rope'],
    instructions: {
      th: 'จับเชือกเคเบิลมือเดียว ดันลงจนแขนตรง เน้นไทเซ็ป แล้วควบคุมขึ้น',
      en: 'Grip cable rope one hand, push down until arm extended focus tricep, control up'
    },
    metValue: 3.0
  },
  {
    id: 'sa_top_half_pullover',
    name: { th: 'ซิงเกิลอาร์ม ท็อปแฮฟ พูลออเวอร์', en: 'Single Arm Top Half Pullover' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Lats', 'Triceps'],
    equipment: ['Dumbbell', 'Cable Machine'],
    instructions: {
      th: 'ทำท่าพูลออเวอร์แค่ครึ่งบนของการเคลื่อนไหว ข้อศอมห้อยตรง',
      en: 'Perform pullover only top half of range elbow straight down'
    },
    metValue: 3.5
  },
  {
    id: 'sa_reverse_fly',
    name: { th: 'ซิงเกิลอาร์ม รีเวิร์ส ฟลาย', en: 'Single Arm Reverse Fly' },
    primaryMuscles: ['Rear Delts'],
    secondaryMuscles: ['Traps', 'Rhomboids'],
    equipment: ['Dumbbell', 'Cable Machine'],
    instructions: {
      th: 'คางตัวไปหน้า ถือน้ำหนักข้างเดียว แกว่งมือหลัง คว่ำบาคูหลัง แล้วลงช้า',
      en: 'Hinge forward hold weight one arm, fly back squeezing rear delts, lower controlled'
    },
    metValue: 3.0
  },
  {
    id: 'sa_cable_top_half_hammer_curl',
    name: { th: 'ซิงเกิลอาร์ม เคเบิล ท็อปแฮฟฟ์ แฮมเมอร์ คิร์ล', en: 'Single Arm Cable Top Half Hammer Curl' },
    primaryMuscles: ['Forearms'],
    secondaryMuscles: [],
    equipment: ['Cable Machine', 'Straight Bar'],
    instructions: {
      th: 'จับบาร์เคเบิลมือเดียวแบบ overhand grip โค้งครึ่งบน แล้วควบคุมลง',
      en: 'Grip cable bar one hand overhand grip, curl top half range, lower controlled'
    },
    metValue: 3.0
  },
  {
    id: 'sa_shoulder_flexion',
    name: { th: 'ซิงเกิลอาร์ม ชูลเดอร์ เฟลกซ์เชิน', en: 'Single Arm Shoulder Flexion' },
    primaryMuscles: ['Front Delts'],
    secondaryMuscles: ['Side Delts', 'Upper Chest'],
    equipment: ['Dumbbell', 'Cable Machine'],
    instructions: {
      th: 'ยกแขนตรงหน้าข้างเดียวจนขนานพื้น แล้วค่อยปล่อย',
      en: 'Raise one arm straight forward until parallel, lower controlled'
    },
    metValue: 2.5
  },
  {
    id: 'sa_incline_cable_fly',
    name: { th: 'ซิงเกิลอาร์ม อินไคลน์ เคเบิล ฟลาย', en: 'Single Arm Incline Cable Fly' },
    primaryMuscles: ['Upper Chest'],
    secondaryMuscles: ['Front Delts'],
    equipment: ['Cable Machine', 'Incline Bench'],
    instructions: {
      th: 'นั่งเตียงเอียงระหว่างเคเบิล รวมมือข้างเดียวขึ้นหน้าอกบน แล้วควบคุมกลับ',
      en: 'Sit incline bench between cables, bring one arm up to upper chest, control back'
    },
    metValue: 3.5
  },
  {
    id: 'sa_sagittal_pullover',
    name: { th: 'ซิงเกิลอาร์ม ซาจิจจัล พูลออเวอร์ แขนตรง', en: 'Single Arm Sagittal Pullover (Straight Arm)' },
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Chest', 'Triceps'],
    equipment: ['Cable Machine', 'Dumbbell'],
    instructions: {
      th: 'ทำท่าพูลออเวอร์แขนตรงในระนาบซาจิจจัล ออกแรงจากแขนที่ต่ำกว่าข้อศอก',
      en: 'Straight-arm pullover in sagittal plane, drive from below elbow'
    },
    metValue: 3.5
  },
  {
    id: 'sa_frontal_pullover',
    name: { th: 'ซิงเกิลอาร์ม ฟรอนทัล พูลออเวอร์ แขนตรง', en: 'Single Arm Frontal Pullover (Straight Arm)' },
    primaryMuscles: ['Lats', 'Chest'],
    secondaryMuscles: ['Triceps'],
    equipment: ['Cable Machine', 'Dumbbell'],
    instructions: {
      th: 'ทำท่าพูลออเวอร์แขนตรงในระนาบฟรอนทัล ออกแรงจากแขนที่ต่ำกว่าข้อศอก',
      en: 'Straight-arm pullover in frontal plane, drive from below elbow'
    },
    metValue: 3.5
  },
  {
    id: 'sa_wrist_flexion',
    name: { th: 'ซิงเกิลอาร์ม วrist เฟลกซ์เชิน เคเบิล', en: 'Single Arm Wrist Flexion (Cable)' },
    primaryMuscles: ['Forearms'],
    secondaryMuscles: [],
    equipment: ['Cable Machine', 'Straight Bar'],
    instructions: {
      th: 'จับบาร์เคเบิลมือเดียว ฝ่ามือหงายหน้า ยกข้อมือขึ้น คว่ำไขว้หน้า แล้วค่อยปล่อย',
      en: 'Grip cable bar one hand palm up, flex wrist up squeeze forearm, lower controlled'
    },
    metValue: 2.5
  },

  // === TWO-ARM (BILATERAL) VARIANTS OF SINGLE-ARM EXERCISES ===
  {
    id: 'machine_lateral_raise',
    name: { th: 'แมชชีน แลทอรัล เรส', en: 'Machine Lateral Raise' },
    primaryMuscles: ['Side Delts'],
    secondaryMuscles: ['Front Delts', 'Traps'],
    equipment: ['Machine', 'Shoulder Press Machine'],
    instructions: {
      th: 'นั่งแมชชีน ยกแขนสองข้างออกด้านข้างจนขนานพื้น แล้วลงช้า',
      en: 'Sit on machine, raise both arms to sides until parallel, lower controlled'
    },
    metValue: 3.0
  },
  {
    id: 'kelso_shrug',
    name: { th: 'เคลโซ ชรัคส์', en: 'Kelso Shrug' },
    primaryMuscles: ['Traps'],
    secondaryMuscles: [],
    equipment: ['Machine Row', 'Dumbbell'],
    instructions: {
      th: 'จับแฮนด์ดิลแมชชีนโรวสองมือ ยกไหล่ขึ้นตรง คว่ำทราปิซิอัส แล้วปล่อย',
      en: 'Grip machine row handles both hands, shrug shoulders straight up squeeze traps, release'
    },
    metValue: 3.0
  },
  {
    id: 'wrist_extension_cable',
    name: { th: 'เอ็กซ์เตนชั่น ข้อมือ เคเบิล', en: 'Wrist Extension (Cable)' },
    primaryMuscles: ['Forearms'],
    secondaryMuscles: [],
    equipment: ['Cable Machine', 'Straight Bar'],
    instructions: {
      th: 'จับบาร์เคเบิลด้วยสองมือ ฝ่ามือหงายลง ยกข้อมือขึ้น แล้วค่อยปล่อย',
      en: 'Grip cable bar with both hands palm down, extend wrists up, lower controlled'
    },
    metValue: 2.5
  },
  {
    id: 'wrist_extension_dumbbell',
    name: { th: 'เอ็กซ์เตนชั่น ข้อมือ ดัมเบลล์', en: 'Wrist Extension (Dumbbell)' },
    primaryMuscles: ['Forearms'],
    secondaryMuscles: [],
    equipment: ['Dumbbell'],
    instructions: {
      th: 'นั่ง แขนพาดเข่า ถือดัมเบลล์ฝ่ามือหงายลง ยกข้อมือขึ้น แล้วค่อยปล่อย',
      en: 'Sit forearm on thigh, hold dumbbell palm down, extend wrist up, lower controlled'
    },
    metValue: 2.5
  },
  {
    id: 'carter_extension',
    name: { th: 'คาร์เตอร์ เอ็กซ์เตนชั่น', en: 'Carter Extension' },
    primaryMuscles: ['Triceps'],
    secondaryMuscles: [],
    equipment: ['Cable Machine', 'Rope'],
    instructions: {
      th: 'จับเชือกเคเบิลด้วยสองมือ ดันลงจนแขนตรง เน้นไทเซ็ป แล้วควบคุมขึ้น',
      en: 'Grip cable rope with both hands, push down until arms extended focus triceps, control up'
    },
    metValue: 3.0
  },
  {
    id: 'top_half_pullover',
    name: { th: 'ท็อปแฮฟ พูลออเวอร์', en: 'Top Half Pullover' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Lats', 'Triceps'],
    equipment: ['Dumbbell', 'Cable Machine'],
    instructions: {
      th: 'ทำท่าพูลออเวอร์ทั้งสองมือแค่ครึ่งบนของการเคลื่อนไหว ข้อศอกห้อยตรง',
      en: 'Perform pullover with both hands only top half of range, elbows straight down'
    },
    metValue: 3.5
  },
  {
    id: 'cable_top_half_hammer_curl',
    name: { th: 'เคเบิล ท็อปแฮฟฟ์ แฮมเมอร์ คิร์ล', en: 'Cable Top Half Hammer Curl' },
    primaryMuscles: ['Forearms'],
    secondaryMuscles: ['Biceps'],
    equipment: ['Cable Machine', 'Straight Bar'],
    instructions: {
      th: 'จับบาร์เคเบิลด้วยสองมือแบบ overhand grip โค้งครึ่งบน แล้วควบคุมลง',
      en: 'Grip cable bar both hands overhand grip, curl top half range, lower controlled'
    },
    metValue: 3.0
  },
  {
    id: 'incline_cable_fly',
    name: { th: 'อินไคลน์ เคเบิล ฟลาย', en: 'Incline Cable Fly' },
    primaryMuscles: ['Upper Chest'],
    secondaryMuscles: ['Front Delts'],
    equipment: ['Cable Machine', 'Incline Bench'],
    instructions: {
      th: 'นั่งเตียงเอียงระหว่างเคเบิล รวมมือทั้งสองข้างขึ้นหน้าอกบน แล้วควบคุมกลับ',
      en: 'Sit incline bench between cables, bring both arms up to upper chest, control back'
    },
    metValue: 3.5
  },
  {
    id: 'frontal_pullover',
    name: { th: 'ฟรอนทัล พูลออเวอร์ แขนตรง', en: 'Frontal Pullover (Straight Arm)' },
    primaryMuscles: ['Lats', 'Chest'],
    secondaryMuscles: ['Triceps'],
    equipment: ['Cable Machine', 'Dumbbell'],
    instructions: {
      th: 'ทำท่าพูลออเวอร์แขนตรงทั้งสองข้างในระนาบฟรอนทัล ออกแรงจากแขนที่ต่ำกว่าข้อศอก',
      en: 'Straight-arm pullover with both arms in frontal plane, drive from below elbow'
    },
    metValue: 3.5
  },
  {
    id: 'wrist_flexion_cable',
    name: { th: 'เฟลกซ์ชัน ข้อมือ เคเบิล', en: 'Wrist Flexion (Cable)' },
    primaryMuscles: ['Forearms'],
    secondaryMuscles: [],
    equipment: ['Cable Machine', 'Straight Bar'],
    instructions: {
      th: 'จับบาร์เคเบิลด้วยสองมือ ฝ่ามือหงายหน้า ยกข้อมือขึ้น แล้วค่อยปล่อย',
      en: 'Grip cable bar both hands palm up, flex wrists up squeeze forearms, lower controlled'
    },
    metValue: 2.5
  },
  {
    id: 'wrist_flexion_dumbbell',
    name: { th: 'เฟลกซ์ชัน ข้อมือ ดัมเบลล์', en: 'Wrist Flexion (Dumbbell)' },
    primaryMuscles: ['Forearms'],
    secondaryMuscles: [],
    equipment: ['Dumbbell'],
    instructions: {
      th: 'นั่ง แขนพาดเข่า ถือดัมเบลล์ฝ่ามือหงายหน้า ยกข้อมือขึ้น แล้วค่อยปล่อย',
      en: 'Sit forearm on thigh, hold dumbbell palm up, flex wrist up squeeze forearm, lower controlled'
    },
    metValue: 2.5
  },

  {
    id: 'quinton_press',
    name: { th: 'ควอนตัน เพรส', en: 'Quinton Press' },
    // Quinton Press กล้ามเนื้อหลักคือไตรเซ็ปส์ (ดัมเบล overhead press เหมือน แต่จับหันหน้าเข้าหากัน)
    primaryMuscles: ['Triceps'],
    secondaryMuscles: ['Shoulders', 'Upper Chest'],
    equipment: ['Cable Machine'],
    instructions: {
      th: 'ยืนตัวตรง จับด้ามเคเบิลยกแขนขึ้นระดับหัวไหล่ ฝ่ามือหันหน้าเข้าหากัน หมุนข้อมือขึ้นแล้วดันขึ้นจนสุดแขน แล้วหมุนกลับตำแหน่งเดิม ทำสลับข้าง',
      en: 'Stand upright, hold cable handles at shoulder height palms facing each other, rotate wrists up and press overhead, lower back to start, alternate arms'
    },
    metValue: 4.5
  },

  {
    id: 'tnf_press',
    name: { th: 'ทีเอ็นเอฟ เพรส', en: 'TNF Press' },
    // TNF Press: ท่าเพรสเฉียงขึ้น (landmine style) เน้น upper chest เป็นหลัก
    primaryMuscles: ['Upper Chest'],
    secondaryMuscles: ['Front Delts', 'Triceps', 'Core'],
    equipment: ['Barbell'],
    instructions: {
      th: 'จับบาร์เบลปลายเดียวที่ไหล่ ฝ่ามือหันเข้าหาตัว ตัวตรง ดันขึ้นเฉียงเหนือหัวจนแขนตรง พร้อมก้าวเท้าหน้าเล็กน้อย แล้วลงกลับตำแหน่งเดิม สลับข้าง',
      en: 'Grip one end of a barbell at your shoulder, palm facing in, press up and forward diagonally overhead until arm is locked, small forward stance, lower controlled, alternate sides'
    },
    metValue: 4.5
  },

  {
    id: 'incline_push_up',
    name: { th: 'อินไคลน์ พุชอัพ', en: 'Incline Push-up' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Triceps', 'Front Delts'],
    equipment: ['Bodyweight', 'Bench'],
    instructions: {
      th: 'มือวางบนม้านั่งหรือขอบสูง ตัวตรง ดันขึ้น-ลง',
      en: 'Hands on bench or raised surface, body straight, press up and down'
    },
    metValue: 4.0
  },
  {
    id: 'decline_push_up',
    name: { th: 'ดีไคลน์ พุชอัพ', en: 'Decline Push-up' },
    primaryMuscles: ['Upper Chest'],
    secondaryMuscles: ['Front Delts', 'Triceps'],
    equipment: ['Bodyweight', 'Bench'],
    instructions: {
      th: 'เท้าพาดบนม้านั่ง มือวางพื้น ตัวตรง ดันขึ้น-ลง',
      en: 'Feet elevated on bench, hands on floor, body straight, press up and down'
    },
    metValue: 5.0
  },
  {
    id: 'wide_push_up',
    name: { th: 'ไวด์ พุชอัพ', en: 'Wide Push-up' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Front Delts', 'Triceps'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'มือวางกว้างกว่าบ่า ตัวตรง ดันขึ้น-ลงช้าๆ',
      en: 'Hands wider than shoulders, body straight, press up and lower slowly'
    },
    metValue: 4.5
  },
  {
    id: 'close_grip_push_up',
    name: { th: 'โคลสกริป พุชอัพ', en: 'Close-Grip Push-up' },
    primaryMuscles: ['Triceps'],
    secondaryMuscles: ['Chest', 'Front Delts'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'มือวางชิดกันใต้อก ศอกแนบลำตัว ดันขึ้น-ลง',
      en: 'Hands close under chest, elbows tucked, press up and down'
    },
    metValue: 4.5
  },
  {
    id: 'pike_push_up',
    name: { th: 'ไพค์ พุชอัพ', en: 'Pike Push-up' },
    primaryMuscles: ['Shoulders'],
    secondaryMuscles: ['Triceps', 'Upper Chest'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ชันตัวเป็นรูปตัว V วางมือที่พื้น ลดหัวลงใกล้พื้นแล้วดันกลับ',
      en: 'Hips high in pike position, lower head toward floor and press back up'
    },
    metValue: 5.0
  },
  {
    id: 'archer_push_up',
    name: { th: 'อาร์เชอร์ พุชอัพ', en: 'Archer Push-up' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Triceps', 'Core'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'มือวางกว้างมาก เลื่อนตัวไปข้างหนึ่งงอแขนข้างนั้น อีกแขนตึง แล้วสลับ',
      en: 'Wide hands, shift weight to one bent arm while other stays straight, alternate'
    },
    metValue: 5.5
  },
  {
    id: 'pseudo_planche_push_up',
    name: { th: 'ซูโด แพลนช์ พุชอัพ', en: 'Pseudo Planche Push-up' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Front Delts', 'Core'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'มือวางใกล้เอว นิ้วชี้ไปด้านข้าง เกร็งแกนกลาง ดันขึ้น-ลง',
      en: 'Hands by hips with fingers turned out, brace core, press up and down'
    },
    metValue: 6.0
  },
  {
    id: 'one_arm_push_up',
    name: { th: 'วันอาร์ม พุชอัพ', en: 'One-Arm Push-up' },
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Triceps', 'Core'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'วางมือข้างเดียวใต้อก เท้ากางกว้าง เกร็งลำตัว ดันขึ้น-ลง',
      en: 'One hand under chest, feet wide, brace body, press up and down'
    },
    metValue: 6.5
  },
  {
    id: 'wall_handstand_push_up',
    name: { th: 'วอล แฮนด์สแตนด์ พุชอัพ', en: 'Wall Handstand Push-up' },
    primaryMuscles: ['Shoulders'],
    secondaryMuscles: ['Triceps'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ทำแฮนด์สแตนด์พิงผนัง มือวางพื้น ลดหัวลงแตะพื้นแล้วดันขึ้น',
      en: 'Handstand against wall, lower head to floor, press back up'
    },
    metValue: 6.5
  },
  {
    id: 'handstand_push_up',
    name: { th: 'แฮนด์สแตนด์ พุชอัพ', en: 'Handstand Push-up' },
    primaryMuscles: ['Shoulders'],
    secondaryMuscles: ['Triceps', 'Core'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ทำแฮนด์สแตนด์อิสระ ลดหัวลงจนใกล้พื้น ดันตัวกลับขึ้น',
      en: 'Free handstand, lower head toward floor, press back up'
    },
    metValue: 7.0
  },
  {
    id: 'wall_handstand_hold',
    name: { th: 'วอล แฮนด์สแตนด์ โฮลด์', en: 'Wall Handstand Hold' },
    primaryMuscles: ['Shoulders'],
    secondaryMuscles: ['Core', 'Traps'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'เตะขาขึ้นพิงผนัง มือรับน้ำหนัก เกร็งลำตัว ค้างไว้',
      en: 'Kick up to handstand against wall, brace and hold'
    },
    metValue: 4.0
  },
  {
    id: 'handstand_hold',
    name: { th: 'แฮนด์สแตนด์ โฮลด์', en: 'Handstand Hold' },
    primaryMuscles: ['Shoulders'],
    secondaryMuscles: ['Core', 'Forearms'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'เตะขาขึ้นแฮนด์สแตนด์อิสระ เกร็งลำตัวและไหล่ ค้างไว้',
      en: 'Kick up to free handstand, brace core and shoulders, hold'
    },
    metValue: 4.5
  },
  {
    id: 'planche_lean',
    name: { th: 'แพลนช์ ลีน', en: 'Planche Lean' },
    primaryMuscles: ['Shoulders'],
    secondaryMuscles: ['Core', 'Chest'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'มือวางใกล้เอว แขนตึง เอนตัวไปข้างหน้า เกร็งลำตัว',
      en: 'Hands by hips, arms straight, lean forward while bracing core'
    },
    metValue: 4.0
  },
  {
    id: 'planche_lean_push_up',
    name: { th: 'แพลนช์ ลีน พุชอัพ', en: 'Planche Lean Push-up' },
    primaryMuscles: ['Shoulders'],
    secondaryMuscles: ['Chest', 'Triceps', 'Core'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'มือวางใกล้เอว นิ้วชี้ไปด้านข้าง เอนตัวไปข้างหน้า เกร็งลำตัว งอข้อศอกลงใกล้พื้นแล้วดันกลับ',
      en: 'Hands by hips with fingers turned out, lean forward bracing core, bend elbows toward floor and press back up'
    },
    metValue: 6.5
  },
  {
    id: 'tuck_planche',
    name: { th: 'ทัค แพลนช์', en: 'Tuck Planche' },
    primaryMuscles: ['Shoulders'],
    secondaryMuscles: ['Core', 'Chest'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'มือวางพื้น แขนตึง ชันเข่าขึ้นแนบอก ยกตัวลอยจากพื้น',
      en: 'Hands on floor, straight arms, knees tucked to chest, lift hips off floor'
    },
    metValue: 5.0
  },
  {
    id: 'shoulder_tap_plank',
    name: { th: 'แพลนก์แตะไหล่', en: 'Shoulder Tap Plank' },
    primaryMuscles: ['Core'],
    secondaryMuscles: ['Shoulders', 'Triceps'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ในท่าแพลงก์ แตะไหล่ซ้าย-ขวาสลับกัน โดยสะโพกไม่แกว่ง',
      en: 'In high plank, tap opposite shoulder while keeping hips still'
    },
    metValue: 3.5
  },
  {
    id: 'wide_pull_up',
    name: { th: 'ไวด์กริป พูลอัพ', en: 'Wide-Grip Pull-up' },
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Biceps', 'Rear Delts'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'จับบาร์กว้างกว่าบ่า ดึงตัวขึ้นจนคางพ้นบาร์ ลงช้า',
      en: 'Grip wider than shoulders, pull until chin clears bar, lower slowly'
    },
    metValue: 8.0
  },
  {
    id: 'close_grip_chin_up',
    name: { th: 'โคลสกริป ชินอัพ', en: 'Close-Grip Chin-up' },
    primaryMuscles: ['Biceps', 'Lats'],
    secondaryMuscles: ['Forearms', 'Core'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'จับบาร์คว่ำมือชิดกัน ดึงตัวขึ้นจนคางพ้นบาร์ ลงช้า',
      en: 'Underhand grip close together, pull until chin clears bar, lower slowly'
    },
    metValue: 8.0
  },
  {
    id: 'neutral_grip_pull_up',
    name: { th: 'นิวทรัลกริป พูลอัพ', en: 'Neutral-Grip Pull-up' },
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Biceps', 'Brachialis'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'จับบาร์แบบฝ่ามือหันเข้าหากัน ดึงตัวขึ้น ลงช้า',
      en: 'Neutral grip with palms facing each other, pull up and lower slowly'
    },
    metValue: 8.0
  },
  {
    id: 'commando_pull_up',
    name: { th: 'คอมมานโด พูลอัพ', en: 'Commando Pull-up' },
    primaryMuscles: ['Lats', 'Biceps'],
    secondaryMuscles: ['Obliques', 'Core'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'จับบาร์แบบมือสลับหน้า-หลัง ดึงตัวขึ้นข้างหนึ่งแล้วสลับข้าง',
      en: 'Alternate grip along the bar, pull up to one side, then switch sides'
    },
    metValue: 8.0
  },
  {
    id: 'archer_pull_up',
    name: { th: 'อาร์เชอร์ พูลอัพ', en: 'Archer Pull-up' },
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Biceps', 'Obliques'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'จับบาร์กว้าง ดึงตัวไปข้างหนึ่งจนแขนงอ อีกแขนตึง แล้วสลับ',
      en: 'Wide grip, pull toward one hand while other arm stays straight, alternate'
    },
    metValue: 8.5
  },
  {
    id: 'negative_pull_up',
    name: { th: 'เนกาทีฟ พูลอัพ', en: 'Negative Pull-up' },
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Biceps', 'Forearms'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'ขึ้นไปค้างบนบาร์ แล้วค่อยๆ ลงช้าๆ อย่างน้อย 3 วินาที',
      en: 'Start with chin over bar, lower yourself as slowly as possible'
    },
    metValue: 6.0
  },
  {
    id: 'assisted_pull_up',
    name: { th: 'แอสซิสต์ พูลอัพ', en: 'Assisted Pull-up' },
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Biceps', 'Core'],
    equipment: ['Pull-up Bar', 'Resistance Band'],
    instructions: {
      th: 'ใช้ยางยืดหรือเก้าอี้ช่วยพยุงตัว ดึงตัวขึ้นจนคางพ้นบาร์',
      en: 'Use band or chair for support, pull until chin clears bar'
    },
    metValue: 6.0
  },
  {
    id: 'scapular_pull_up',
    name: { th: 'สแคปูล่า พูลอัพ', en: 'Scapular Pull-up' },
    primaryMuscles: ['Traps'],
    secondaryMuscles: ['Lats', 'Rhomboids'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'ห้อยตัวบนบาร์ แขนตึง ดึงสะบักลงเพื่อยกตัวขึ้นเล็กน้อย แล้วผ่อน',
      en: 'Hang with straight arms, depress shoulder blades to lift slightly, lower'
    },
    metValue: 4.0
  },
  {
    id: 'dead_hang',
    name: { th: 'เดด แฮง', en: 'Dead Hang' },
    primaryMuscles: ['Forearms'],
    secondaryMuscles: ['Lats', 'Shoulders'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'จับบาร์ห้อยตัวแขนตึง ไหล่ผ่อน เกร็งมือค้างไว้',
      en: 'Hang from bar with straight arms and relaxed shoulders, grip and hold'
    },
    metValue: 3.5
  },
  {
    id: 'active_hang',
    name: { th: 'แอคทีฟ แฮง', en: 'Active Hang' },
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Forearms', 'Traps'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'ห้อยตัวบนบาร์ แขนตึง ดึงไหล่ลงห่างหู เกร็งลำตัวค้างไว้',
      en: 'Hang from bar, pull shoulders down away from ears, brace and hold'
    },
    metValue: 4.0
  },
  {
    id: 'australian_pull_up',
    name: { th: 'ออสเตรเลียน พูลอัพ', en: 'Australian Pull-up' },
    primaryMuscles: ['Lats', 'Rhomboids'],
    secondaryMuscles: ['Biceps', 'Rear Delts'],
    equipment: ['Pull-up Bar', 'Bodyweight'],
    instructions: {
      th: 'นอนใต้บาร์เตี้ย จับบาร์ ดึงอกขึ้นชนบาร์ ตัวตรง แล้วลงช้า',
      en: 'Lie under a low bar, pull chest to bar with straight body, lower slowly'
    },
    metValue: 4.5
  },
  {
    id: 'muscle_up',
    name: { th: 'มัสเซิลอัพ', en: 'Muscle-up' },
    primaryMuscles: ['Lats', 'Chest'],
    secondaryMuscles: ['Triceps', 'Biceps', 'Core'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'ดึงตัวขึ้นเหนือบาร์ แล้วพลิกข้อมือดันตัวขึ้นจนแขนตึง',
      en: 'Pull explosively above bar, rotate wrists and press up to support'
    },
    metValue: 8.5
  },
  {
    id: 'front_lever',
    name: { th: 'ฟรอนต์ เลเวอร์', en: 'Front Lever' },
    primaryMuscles: ['Lats', 'Core'],
    secondaryMuscles: ['Glutes', 'Shoulders'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'ห้อยตัวบนบาร์ แขนตึง ยกตัวจนลำตัวขนานพื้น ค้างไว้',
      en: 'Hang from bar, straight arms, raise body until horizontal, hold'
    },
    metValue: 5.0
  },
  {
    id: 'tuck_front_lever',
    name: { th: 'ทัค ฟรอนต์ เลเวอร์', en: 'Tuck Front Lever' },
    primaryMuscles: ['Lats', 'Core'],
    secondaryMuscles: ['Shoulders', 'Glutes'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'ห้อยตัวบนบาร์ แขนตึง ชันเข่าแนบอก ยกตัวขนานพื้น',
      en: 'Hang from bar, straight arms, tuck knees and raise body horizontal'
    },
    metValue: 4.5
  },
  {
    id: 'back_lever',
    name: { th: 'แบ็ค เลเวอร์', en: 'Back Lever' },
    primaryMuscles: ['Lats', 'Chest'],
    secondaryMuscles: ['Shoulders', 'Core'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'จากท่า invert บนบาร์ แขนตึง ลดตัวลงจนขนานพื้น ค้างไว้',
      en: 'From inverted hang, straight arms, lower body to horizontal and hold'
    },
    metValue: 4.5
  },
  {
    id: 'l_sit_hang',
    name: { th: 'แอล-ซิท แฮง', en: 'L-Sit Hang' },
    primaryMuscles: ['Core', 'Hip Flexors'],
    secondaryMuscles: ['Lats', 'Abs'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'ห้อยตัวบนบาร์ ยกขาขนานพื้นเป็นรูปตัว L ค้างไว้',
      en: 'Hang from bar, raise legs parallel to floor in an L shape, hold'
    },
    metValue: 4.0
  },
  {
    id: 'hanging_knee_raise',
    name: { th: 'แขวนเข่ายก', en: 'Hanging Knee Raise' },
    primaryMuscles: ['Abs', 'Hip Flexors'],
    secondaryMuscles: ['Core'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'ห้อยตัวบนบาร์ ยกเข่าขึ้นจนชิดอก แล้วลงควบคุม',
      en: 'Hang from bar, raise knees toward chest, lower controlled'
    },
    metValue: 4.0
  },
  {
    id: 'bodyweight_squat',
    name: { th: 'บอดี้เวท สควอท', en: 'Bodyweight Squat' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Core'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ยืนเท้าช่วงไหล่ งอเข่าลงจนต้นขาขนานพื้น แล้วยืนขึ้น',
      en: 'Feet shoulder-width, squat until thighs parallel, stand back up'
    },
    metValue: 4.0
  },
  {
    id: 'jump_squat',
    name: { th: 'จัมพ์ สควอท', en: 'Jump Squat' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Calves', 'Hamstrings'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'สควอทลงแล้วกระโดดขึ้นเต็มที่ ลงนุ่มๆ กลับสู่ท่าสควอท',
      en: 'Squat down, jump explosively, land softly back into squat'
    },
    metValue: 7.0
  },
  {
    id: 'bodyweight_lunge',
    name: { th: 'บอดี้เวท ลันจ์', en: 'Bodyweight Lunge' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ก้าวขาไปข้างหน้า งอเข่าทั้งสองลงจนต้นขาหน้าขนานพื้น แล้วกลับ',
      en: 'Step forward, lower both knees until front thigh is parallel, return'
    },
    metValue: 4.0
  },
  {
    id: 'reverse_lunge_bw',
    name: { th: 'รีเวิร์ส ลันจ์ (บอดี้เวท)', en: 'Reverse Lunge (Bodyweight)' },
    primaryMuscles: ['Glutes', 'Quadriceps'],
    secondaryMuscles: ['Hamstrings', 'Calves'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ก้าวขาไปข้างหลัง งอเข่าลงจนต้นขาหน้าขนานพื้น แล้วดันกลับ',
      en: 'Step back, lower until front thigh is parallel, drive back up'
    },
    metValue: 4.0
  },
  {
    id: 'bulgarian_split_squat_bw',
    name: { th: 'บัลแกเรีย สปลิต สควอท (บอดี้เวท)', en: 'Bulgarian Split Squat (Bodyweight)' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings'],
    equipment: ['Bodyweight', 'Bench'],
    instructions: {
      th: 'วางเท้าหลังบนม้านั่ง ขาหน้าสควอทลงจนต้นขาขนานพื้น แล้วขึ้น',
      en: 'Rear foot on bench, lower front leg until thigh parallel, drive up'
    },
    metValue: 5.0
  },
  {
    id: 'pistol_squat',
    name: { th: 'พิสทอล สควอท', en: 'Pistol Squat' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Core', 'Calves'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ยืนขาเดียว ยกอีกขาตรงไปข้างหน้า สควอทลงจนสุดแล้วยืนขึ้น',
      en: 'Stand on one leg, extend other leg forward, squat all the way down and up'
    },
    metValue: 5.5
  },
  {
    id: 'shrimp_squat',
    name: { th: 'ชริมพ์ สควอท', en: 'Shrimp Squat' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Core'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ยืนขาเดียว จับเท้าหลังไว้ งอเข่าลงจนเข่าหลังแตะพื้น แล้วยืนขึ้น',
      en: 'One-leg squat holding rear foot, lower until rear knee touches floor, stand'
    },
    metValue: 5.5
  },
  {
    id: 'cossack_squat',
    name: { th: 'คอสแซค สควอท', en: 'Cossack Squat' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Inner Thighs', 'Hamstrings'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ยืนเท้ากว้าง เลื่อนตัวไปข้างหนึ่ง งอเข่าลึก อีกขาตึง แล้วสลับ',
      en: 'Wide stance, shift weight to one side into deep squat, other leg straight, alternate'
    },
    metValue: 4.5
  },
  {
    id: 'wall_sit',
    name: { th: 'วอล ซิท', en: 'Wall Sit' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Core'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'พิงหลังกับผนัง งอเข่า 90 องศา ค้างไว้จนครบเวลา',
      en: 'Back against wall, knees bent 90 degrees, hold for time'
    },
    metValue: 3.5
  },
  {
    id: 'single_leg_glute_bridge',
    name: { th: 'ซิงเกิลเลก กลูต บริดจ์', en: 'Single-Leg Glute Bridge' },
    primaryMuscles: ['Glutes', 'Hamstrings'],
    secondaryMuscles: ['Core', 'Lower Back'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'นอนหงายชันเข่าข้างเดียว ยกสะโพกขึ้นด้วยขานั้น ค้างไว้ แล้วสลับ',
      en: 'Lie on back, one knee bent, drive hip up with that leg, hold, switch'
    },
    metValue: 3.5
  },
  {
    id: 'bodyweight_calf_raise',
    name: { th: 'บอดี้เวท คาล์ฟ เรส', en: 'Bodyweight Calf Raise' },
    primaryMuscles: ['Calves'],
    secondaryMuscles: [],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ยืนเขย่งปลายเท้าขึ้นสูงสุด ค้างไว้ แล้วลงช้า',
      en: 'Stand and rise onto toes as high as possible, pause, lower slowly'
    },
    metValue: 3.0
  },
  {
    id: 'single_leg_calf_raise',
    name: { th: 'ซิงเกิลเลก คาล์ฟ เรส', en: 'Single-Leg Calf Raise' },
    primaryMuscles: ['Calves'],
    secondaryMuscles: [],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ยืนขาเดียว เขย่งปลายเท้าขึ้นสูงสุดแล้วลงช้า แล้วสลับข้าง',
      en: 'Stand on one leg, raise heel as high as possible, lower slowly, switch'
    },
    metValue: 3.0
  },
  {
    id: 'sissy_squat',
    name: { th: 'ซิสซี่ สควอท', en: 'Sissy Squat' },
    primaryMuscles: ['Quadriceps'],
    secondaryMuscles: ['Core'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ยืนเขย่งปลายเท้า เอนเข่าลงข้างหน้าโดยสะโพกเหยียดตรง แล้วกลับขึ้น',
      en: 'Rise on toes, lean back while bending knees, keep hips extended, return'
    },
    metValue: 4.5
  },
  {
    id: 'box_jump',
    name: { th: 'บ็อกซ์ จัมพ์', en: 'Box Jump' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Calves', 'Hamstrings'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ย่อตัวแล้วกระโดดขึ้นกล่อง ลงนุ่มๆ ด้วยเท้าทั้งสอง',
      en: 'Dip and jump onto box, land softly on both feet'
    },
    metValue: 8.0
  },
  {
    id: 'broad_jump',
    name: { th: 'บรอด จัมพ์', en: 'Broad Jump' },
    primaryMuscles: ['Quadriceps', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Calves'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ย่อตัวแล้วกระโดดไปข้างหน้าไกลที่สุด ลงนุ่มๆ',
      en: 'Dip and jump forward as far as possible, land softly'
    },
    metValue: 8.0
  },
  {
    id: 'tuck_jump',
    name: { th: 'ทัค จัมพ์', en: 'Tuck Jump' },
    primaryMuscles: ['Full Body'],
    secondaryMuscles: ['Quadriceps', 'Glutes', 'Calves'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'กระโดดขึ้นชันเข่าทั้งสองแนบอก แล้วลงนุ่มๆ',
      en: 'Jump and tuck both knees to chest, land softly'
    },
    metValue: 8.0
  },
  {
    id: 'hollow_body_hold',
    name: { th: 'ฮอลโลว์ บอดี้ โฮลด์', en: 'Hollow Body Hold' },
    primaryMuscles: ['Abs', 'Core'],
    secondaryMuscles: ['Hip Flexors'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'นอนหงาย ยกไหล่และขาขึ้นจากพื้น หลังส่วนล่างแนบพื้น ค้างไว้',
      en: 'Lie on back, lift shoulders and legs, press lower back into floor, hold'
    },
    metValue: 3.5
  },
  {
    id: 'hollow_rock',
    name: { th: 'ฮอลโลว์ ร็อค', en: 'Hollow Rock' },
    primaryMuscles: ['Abs', 'Core'],
    secondaryMuscles: ['Hip Flexors'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'อยู่ในท่า hollow body แล้วแกว่งตัวไปข้างหน้า-หลังเบาๆ',
      en: 'From hollow body hold, rock gently forward and back'
    },
    metValue: 3.5
  },
  {
    id: 'bicycle_crunch',
    name: { th: 'ไบซิเคิล ครันช์', en: 'Bicycle Crunch' },
    primaryMuscles: ['Obliques', 'Abs'],
    secondaryMuscles: ['Hip Flexors'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'นอนหงาย มือแตะหลังหัว หมุนลำตัวให้ข้อศอกไปหาเข่าตรงข้าม สลับไปมา',
      en: 'Lie on back, hands behind head, rotate elbow toward opposite knee, alternate'
    },
    metValue: 3.5
  },
  {
    id: 'mountain_climber',
    name: { th: 'เมาน์เทน ไคลม์เมอร์', en: 'Mountain Climber' },
    primaryMuscles: ['Core'],
    secondaryMuscles: ['Shoulders', 'Quadriceps'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ในท่าแพลงก์ ดึงเข่าสลับข้างเข้าหาอกให้เร็ว',
      en: 'In plank, drive knees toward chest alternately at pace'
    },
    metValue: 6.0
  },
  {
    id: 'flutter_kick',
    name: { th: 'ฟลัตเตอร์ คิก', en: 'Flutter Kick' },
    primaryMuscles: ['Abs', 'Core'],
    secondaryMuscles: ['Hip Flexors'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'นอนหงาย ยกขาพ้นพื้นเล็กน้อย สลับขึ้น-ลงเบาๆ',
      en: 'Lie on back, lift legs slightly, kick up and down alternately'
    },
    metValue: 3.5
  },
  {
    id: 'scissor_kick',
    name: { th: 'ซิสเซอร์ คิก', en: 'Scissor Kick' },
    primaryMuscles: ['Abs', 'Core'],
    secondaryMuscles: ['Hip Flexors'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'นอนหงาย ยกขาขึ้นตรง สลับกาง-ไขว้ขาเป็นกรรไกร',
      en: 'Lie on back, legs raised, alternate crossing and opening in scissor motion'
    },
    metValue: 3.5
  },
  {
    id: 'plank_up_down',
    name: { th: 'แพลนก์ อัพ-ดาวน์', en: 'Plank Up-Down' },
    primaryMuscles: ['Core', 'Triceps'],
    secondaryMuscles: ['Shoulders', 'Chest'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'จากท่าแพลงก์ข้อศอก ดันตัวขึ้นเป็นแพลงก์แขนตึง แล้วลงสลับข้าง',
      en: 'From forearm plank, press up to straight-arm plank, lower back down alternating'
    },
    metValue: 4.5
  },
  {
    id: 'superman',
    name: { th: 'ซูเปอร์แมน', en: 'Superman' },
    primaryMuscles: ['Lower Back', 'Glutes'],
    secondaryMuscles: ['Hamstrings', 'Shoulders'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'นอนคว่ำ ยกแขนและขาขึ้นพร้อมกัน ค้างไว้ แล้วผ่อน',
      en: 'Lie face down, lift arms and legs together, hold, lower'
    },
    metValue: 3.0
  },
  {
    id: 'windshield_wiper',
    name: { th: 'วินด์ชิลด์ วายเปอร์', en: 'Windshield Wiper' },
    primaryMuscles: ['Obliques', 'Core'],
    secondaryMuscles: ['Lats', 'Hip Flexors'],
    equipment: ['Pull-up Bar'],
    instructions: {
      th: 'ห้อยตัวบนบาร์ ยกขาขึ้นตรง แกว่งขาไปซ้าย-ขวาให้กว้าง',
      en: 'Hang from bar, raise legs and swing side to side like wipers'
    },
    metValue: 5.5
  },
  {
    id: 'dragon_flag',
    name: { th: 'ดราก้อน แฟล็ก', en: 'Dragon Flag' },
    primaryMuscles: ['Abs', 'Core'],
    secondaryMuscles: ['Lats', 'Glutes'],
    equipment: ['Bench', 'Bodyweight'],
    instructions: {
      th: 'นอนบนม้านั่ง จับขอบม้านั่ง ยกตัวและขาตรงขึ้น แล้วลดลงช้าๆ',
      en: 'Lie on bench gripping edge, lift body and legs straight up, lower slowly'
    },
    metValue: 5.0
  },
  {
    id: 'tuck_l_sit',
    name: { th: 'ทัค แอล-ซิท', en: 'Tuck L-Sit' },
    primaryMuscles: ['Core', 'Hip Flexors'],
    secondaryMuscles: ['Abs', 'Triceps'],
    equipment: ['Dip Bars'],
    instructions: {
      th: 'จับบาร์ขนาน ดันตัวขึ้น ชันเข่าแนบอก ค้างไว้',
      en: 'On parallel bars, press up, tuck knees toward chest, hold'
    },
    metValue: 4.0
  },
  {
    id: 'l_sit',
    name: { th: 'แอล-ซิท', en: 'L-Sit' },
    primaryMuscles: ['Core', 'Hip Flexors'],
    secondaryMuscles: ['Abs', 'Triceps'],
    equipment: ['Dip Bars'],
    instructions: {
      th: 'จับบาร์ขนาน ดันตัวขึ้น ยกขาตรงขนานพื้นเป็นรูปตัว L ค้างไว้',
      en: 'On parallel bars, press up, hold legs straight parallel to floor in an L'
    },
    metValue: 4.5
  },
  {
    id: 'side_plank_hip_dip',
    name: { th: 'ไซด์ แพลนก์ ฮิป ดิป', en: 'Side Plank Hip Dip' },
    primaryMuscles: ['Obliques', 'Core'],
    secondaryMuscles: ['Glutes'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ในท่าไซด์แพลงก์ ลดสะโพกลงแตะพื้นเบาๆ แล้วยกกลับขึ้น',
      en: 'In side plank, lower hip toward floor, then lift back up'
    },
    metValue: 3.5
  },
  {
    id: 'copenhagen_plank',
    name: { th: 'โคเปนฮาเกน แพลนก์', en: 'Copenhagen Plank' },
    primaryMuscles: ['Obliques', 'Core'],
    secondaryMuscles: ['Inner Thighs', 'Glutes'],
    equipment: ['Bench', 'Bodyweight'],
    instructions: {
      th: 'ในท่าไซด์แพลงก์ วางขาบนไว้บนม้านั่ง อีกขาตึง ยกสะโพกค้างไว้',
      en: 'Side plank with top leg supported on bench, lift hips and hold'
    },
    metValue: 4.0
  },
  {
    id: 'reverse_crunch',
    name: { th: 'รีเวิร์ส ครันช์', en: 'Reverse Crunch' },
    primaryMuscles: ['Abs', 'Core'],
    secondaryMuscles: ['Hip Flexors'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'นอนหงาย มือวางข้างลำตัว ยกสะโพกและเข่ามาหาอก แล้วลงช้า',
      en: 'Lie on back, hands by sides, curl hips and knees toward chest, lower slowly'
    },
    metValue: 3.5
  },
  {
    id: 'jumping_jack',
    name: { th: 'จัมปิ้งแจ็ค', en: 'Jumping Jack' },
    primaryMuscles: ['Full Body'],
    secondaryMuscles: ['Calves', 'Shoulders'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'กระโดดแยกขาและยกแขนขึ้นเหนือหัวสลับกับท่ายืนตรง',
      en: 'Jump feet wide while raising arms overhead, return to standing'
    },
    metValue: 5.0
  },
  {
    id: 'high_knees',
    name: { th: 'ไฮ นีส์', en: 'High Knees' },
    primaryMuscles: ['Full Body'],
    secondaryMuscles: ['Core', 'Quadriceps', 'Calves'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'วิ่งอยู่กับที่ ยกเข่าขึ้นสูงระดับสะโพกสลับเร็วๆ',
      en: 'Run in place driving knees to hip height alternately at pace'
    },
    metValue: 7.0
  },
  {
    id: 'bear_crawl',
    name: { th: 'แบร์ ครอว์ล', en: 'Bear Crawl' },
    primaryMuscles: ['Full Body'],
    secondaryMuscles: ['Core', 'Shoulders', 'Quadriceps'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'คลานสี่ขาเข่าพ้นพื้นเล็กน้อย เคลื่อนมือกับขาตรงข้ามกันไปข้างหน้า',
      en: 'On hands and feet with knees off floor, crawl moving opposite hand and foot'
    },
    metValue: 6.0
  },
  {
    id: 'crab_walk',
    name: { th: 'แคร็บ วอล์ค', en: 'Crab Walk' },
    primaryMuscles: ['Full Body'],
    secondaryMuscles: ['Triceps', 'Glutes', 'Core'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'นอนหงายชันเข่า มือวางด้านหลัง ยกสะโพกขึ้นแล้วเดินด้วยมือและเท้า',
      en: 'Reverse tabletop position, lift hips and walk on hands and feet'
    },
    metValue: 5.0
  },
  {
    id: 'inchworm',
    name: { th: 'อินช์เวิร์ม', en: 'Inchworm' },
    primaryMuscles: ['Full Body'],
    secondaryMuscles: ['Core', 'Hamstrings', 'Shoulders'],
    equipment: ['Bodyweight'],
    instructions: {
      th: 'ยืนก้มแตะพื้น เดินมือไปหน้าเป็นท่าแพลงก์ แล้วเดินมือกลับมายืน',
      en: 'Stand, fold forward to floor, walk hands out to plank, walk back and stand'
    },
    metValue: 4.5
  },
  {
    id: 'keenan_flap',
    name: { th: 'คีนัน แฟลป', en: 'Keenan Flap' },
    // Keenan Flap: ลัทสายเคเบิลแบบคล้องปลอกที่ต้นแขน (ไม่จับมือจับ) เคเบิลดึงที่ต้นแขน ข้อศอกไม่ทำงาน ขยับที่ไหล่ล้วน
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Rear Delts', 'Rhomboids'],
    equipment: ['Cable Machine', 'Ankle Strap'],
    instructions: {
      th: 'สวมปลอกเกาะรอบต้นแขนเหนือข้อศอก หันหน้าเข้าเครื่อง รอกสูงเหนือหัว งอศอกค้าง 90-120 องศา ดึงต้นแขนจากด้านหน้าลงและไปด้านหลังจนชิดลำตัว ลำตัวนิ่ง ใช้น้ำหนักเบา ควบคุมช้าๆ แล้วสลับข้าง (อีกแบบ: รอกระดับไหล่ ยืนเฉียง ดึงต้นแขนจากด้านข้างลงมาชิดชายโครง)',
      en: 'Strap a cuff around your upper arm just above the elbow, face the stack with the pulley above head height, keep 90-120 deg elbow bend, pull the upper arm from in front of the torso down and back to your side, torso still, light weight, slow control, alternate sides (frontal version: pulley at shoulder height, stand side-on, pull the arm from out at the side down to your ribs)'
    },
    metValue: 4.5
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
  'Inner Thighs',
  'Full Body',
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
  'Kettlebell',
  'Weight Plate',
  'Pec Deck Machine',
  'Resistance Band',
  'Ankle Strap',
  'Farmer Walk Handles',
  'TRX',
  'Ab Wheel',
  'Incline Bench',
  'Decline Bench',
  'Leg Press Machine',
  'Leg Curl Machine',
  'Leg Extension Machine',
  'Calf Raise Machine',
  'Seated Calf Raise Machine',
  'Shoulder Press Machine',
  'Chest Press Machine',
  'Seated Row Machine',
  'Dip Bars',
  'Weight Belt',
  'Hack Squat Machine',
  'Nordic Curl Bench',
  'EZ Bar',
  'Straight Bar',
  'Rope',
  'Preacher Curl Bench',
  'Chest-Supported Row Machine',
  'T-Bar Row Machine',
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