import { enUS, th as thLocale } from 'date-fns/locale';
import { useStore } from './store';

export type Lang = 'en' | 'th';

// English source string -> Thai. Missing keys fall back to English.
const th: Record<string, string> = {
  // Navigation / header
  Dashboard: 'แดชบอร์ด',
  Workout: 'ออกกำลังกาย',
  Exercises: 'ท่าออกกำลังกาย',
  Progress: 'ความก้าวหน้า',
  Settings: 'ตั้งค่า',
  'Main navigation': 'เมนูหลัก',
  'Toggle menu': 'เปิด/ปิดเมนู',

  // Shared
  Cancel: 'ยกเลิก',
  Save: 'บันทึก',
  Edit: 'แก้ไข',
  Back: 'ย้อนกลับ',
  Reset: 'รีเซ็ต',
  'Start Workout': 'เริ่มออกกำลังกาย',
  'New Workout': 'ออกกำลังกายใหม่',
  'View Details': 'ดูรายละเอียด',
  'Exercise Library': 'คลังท่า',
  'Personal Records': 'สถิติส่วนตัว',
  'Total Volume': 'ปริมาณรวม',
  'Total Sets': 'เซตทั้งหมด',
  'Body Measurements': 'การวัดร่างกาย',
  'Workout Notes': 'บันทึกการฝึก',
  'No exercises yet': 'ยังไม่มีท่า',
  'No exercises match your search': 'ไม่พบท่าที่ตรงกับการค้นหา',
  'No exercises match your filters': 'ไม่พบท่าที่ตรงกับตัวกรอง',
  Volume: 'ปริมาณ',
  Weight: 'น้ำหนัก',
  Reps: 'ครั้ง',
  RIR: 'RIR',
  Duration: 'ระยะเวลา',
  Notes: 'บันทึก',
  Date: 'วันที่',
  Exercise: 'ท่า',
  Rest: 'พัก',
  Done: 'เสร็จ',
  'Daily workout volume for the last 14 days': 'ปริมาณการฝึกต่อวันในช่วง 14 วันล่าสุด',
  'All': 'ทั้งหมด',
  'Search...': 'ค้นหา...',
  'Delete {name}': 'ลบ {name}',
  'Primary:': 'หลัก:',
  'Secondary:': 'รอง:',
  'Equipment:': 'อุปกรณ์:',
  'Keep pushing — you showed up today.': 'สู้ต่อไป — วันนี้คุณมาฝึกแล้ว',

  // Numbers / units
  days: 'วัน',
  '1 day': '1 วัน',
  '{n} days': '{n} วัน',
  sets: 'เซต',
  'total': 'รวม',
  vol: 'ปริมาณ',
  min: 'นาที',
  sec: 'วินาที',

  // Dashboard
  'Welcome to GymNut': 'ยินดีต้อนรับสู่ GymNut',
  'Start logging your first workout to track progress, analyze data, and achieve your muscle-building goals':
    'เริ่มบันทึกการออกกำลังกายครั้งแรกเพื่อติดตามความก้าวหน้า วิเคราะห์ข้อมูล และไปถึงเป้าหมายสร้างกล้ามเนื้อ',
  'or load sample data': 'หรือโหลดข้อมูลตัวอย่าง',
  'Loading…': 'กำลังโหลด…',
  'Browse Exercise Library': 'ดูคลังท่า',
  'View Progress': 'ดูความก้าวหน้า',
  'Load 8 weeks of sample workout history? This replaces your current workout days.':
    'โหลดประวัติการฝึกตัวอย่าง 8 สัปดาห์? ข้อมูลจะแทนที่เวิร์กเอาต์และวันฝึกปัจจุบัน',
  "You've never exported a backup — your history lives only in this browser.":
    'คุณยังไม่เคยสำรองข้อมูล — ประวัติทั้งหมดอยู่ในเบราว์เซอร์นี้เท่านั้น',
  'Back up now →': 'สำรองข้อมูลเลย →',
  'Workout in progress': 'กำลังออกกำลังกาย',
  Started: 'เริ่มเมื่อ',
  'Resume →': 'เล่นต่อ →',
  'Repeat last workout': 'เล่นซ้ำจากครั้งก่อน',
  'Last workout': 'เวิร์กเอาต์ล่าสุด',
  '{n} exercises': '{n} ท่า',
  'Start →': 'เริ่ม →',
  Streak: 'สตรีค',
  'Last 7 days': '7 วันล่าสุด',
  '{n}/3 sessions': '{n}/3 ครั้ง',
  'Weekly session goal': 'เป้าหมายการออกกำลังกายรายสัปดาห์',
  'Next up': 'ท่าต่อไป',
  'Workouts This Week': 'ออกกำลังกายสัปดาห์นี้',
  sessions: 'ครั้ง',
  hours: 'ชั่วโมง',
  'vs last week': 'เทียบสัปดาห์ก่อน',
  'Total Training Time': 'เวลาฝึกทั้งหมด',
  'View details →': 'ดูรายละเอียด →',
  'Volume · Last 14 Days': 'ปริมาณ · 14 วันล่าสุด',
  'Volume by Muscle · Last 30 Days': 'ปริมาณแยกกล้ามเนื้อ · 30 วันล่าสุด',
  'Primary muscle share': 'สัดส่วนกล้ามเนื้อหลัก',
  'No volume in the last 30 days': 'ไม่มีข้อมูลปริมาณในช่วง 30 วันล่าสุด',
  'Body Trends': 'แนวโน้มร่างกาย',
  'Since your first measurement': 'ตั้งแต่การวัดครั้งแรก',
  'Body Weight': 'น้ำหนักตัว',
  'Body Fat': 'ไขมันในร่างกาย',
  Waist: 'รอบเอว',
  'Change since your first measurement': 'เปลี่ยนแปลงจากการวัดครั้งแรก',
  'No body measurements yet': 'ยังไม่มีการวัดร่างกาย',
  'Log Measurements →': 'บันทึกการวัด →',
  'Latest Workout': 'เวิร์กเอาต์ล่าสุด',
  'Quick Actions': 'ทางลัด',
  'Ranked by estimated 1-rep max (Epley)': 'เรียงตาม 1RM ประมาณการ (Epley)',
  'View All Records →': 'ดูสถิติทั้งหมด →',
  Heaviest: 'หนักสุด',
  Vol: 'ปริมาณ',
  '{unit}×reps': '{unit}×ครั้ง',

  // Progress
  'Track and analyze your training progress': 'ติดตามและวิเคราะห์ความก้าวหน้าของการฝึก',
  'No Progress Data Yet': 'ยังไม่มีข้อมูลความก้าวหน้า',
  'Start logging workouts to see progress charts and analytics':
    'เริ่มบันทึกการออกกำลังกายเพื่อดูกราฟและสถิติ',
  '7 Days': '7 วัน',
  '30 Days': '30 วัน',
  '3 Months': '3 เดือน',
  '1 Year': '1 ปี',
  'All Time': 'ทั้งหมด',
  'Total Workouts': 'ออกกำลังกายทั้งหมด',
  'Total Time': 'เวลารวม',
  'Volume Over Time': 'ปริมาณตามช่วงเวลา',
  'No data': 'ไม่มีข้อมูล',
  'Volume ({unit})': 'ปริมาณ ({unit})',
  Sessions: 'ครั้ง',
  'Body Weight ({unit})': 'น้ำหนักตัว ({unit})',
  'Waist (cm)': 'รอบเอว (cm)',
  'Exercise Progress': 'ความก้าวหน้าของท่า',
  'Select exercise...': 'เลือกท่า...',
  'No exercise data yet': 'ยังไม่มีข้อมูลท่า',
  'Show fewer exercises': 'แสดงน้อยลง',
  'Show {n} more': 'แสดงเพิ่ม {n} ท่า',
  'No records yet': 'ยังไม่มีสถิติ',
  'Max Weight': 'น้ำหนักสูงสุด',
  'Max Volume': 'ปริมาณสูงสุด',
  'Max Reps': 'ครั้งสูงสุด',
  'Weight Over Time': 'น้ำหนักตามช่วงเวลา',
  'Recent Sets': 'เซตล่าสุด',
  'Need more data points': 'ต้องมีข้อมูลมากกว่านี้',
  '{n} sets over {d} days': '{n} เซต ใน {d} วัน',
  '{n} sets': '{n} เซต',

  // Exercises
  'Found {shown} exercises out of {total} total': 'พบท่า {shown} จากทั้งหมด {total} ท่า',
  '+ Create Exercise': '+ สร้างท่า',
  'Search exercises...': 'ค้นหาท่า...',
  'Muscle Group': 'กลุ่มกล้ามเนื้อ',
  Equipment: 'อุปกรณ์',
  'Clear Filters': 'ล้างตัวกรอง',
  'Edit Exercise': 'แก้ไขท่า',
  'Create New Exercise': 'สร้างท่าใหม่',
  Name: 'ชื่อ',
  Instructions: 'วิธีเล่น',
  'Primary Muscles (comma-separated)': 'กล้ามเนื้อหลัก (คั่นด้วยเครื่องหมายจุลภาค)',
  'Equipment (comma-separated)': 'อุปกรณ์ (คั่นด้วยเครื่องหมายจุลภาค)',
  'MET Value': 'ค่า MET',
  'Save Changes': 'บันทึกการแก้ไข',
  'Save Exercise': 'บันทึกท่า',
  'Your Custom Exercises': 'ท่าที่คุณสร้างเอง',
  'Edit {name}': 'แก้ไข {name}',
  'Edit exercise': 'แก้ไขท่า',
  'Delete exercise': 'ลบท่า',
  Custom: 'กำหนดเอง',
  'MET Value (calorie est.):': 'ค่า MET (ประมาณแคลอรี่):',

  // Settings
  'Manage your data and customize the app': 'จัดการข้อมูลและปรับแต่งแอป',
  Appearance: 'รูปลักษณ์',
  Theme: 'ธีม',
  Light: 'สว่าง',
  Dark: 'มืด',
  System: 'ตามระบบ',
  Language: 'ภาษา',
  English: 'English',
  Thai: 'ไทย',
  'Weight Unit': 'หน่วยน้ำหนัก',
  'Kilograms (kg)': 'กิโลกรัม (kg)',
  'Pounds (lb)': 'ปอนด์ (lb)',
  'Data Management': 'จัดการข้อมูล',
  'Export, import, and clear workout and body measurement data. All data is stored locally in your browser only.':
    'ส่งออก นำเข้า และล้างข้อมูลการฝึกและการวัดร่างกาย ข้อมูลทั้งหมดเก็บไว้ในเบราว์เซอร์ของคุณเท่านั้น',
  'Workouts Logged': 'จำนวนเวิร์กเอาต์',
  'Backup & Restore': 'สำรองและกู้คืนข้อมูล',
  'Exporting...': 'กำลังส่งออก...',
  'Export Data (JSON)': 'ส่งออกข้อมูล (JSON)',
  'Importing...': 'กำลังนำเข้า...',
  Import: 'นำเข้า',
  'Export failed': 'ส่งออกไม่สำเร็จ',
  'Import successful': 'นำเข้าข้อมูลสำเร็จ',
  'Invalid or corrupted file': 'ไฟล์ไม่ถูกต้องหรือเสียหาย',
  'All data cleared': 'ล้างข้อมูลทั้งหมดแล้ว',
  'Clear failed': 'ล้างข้อมูลไม่สำเร็จ',
  'Failed to save measurement': 'บันทึกการวัดไม่สำเร็จ',
  'Log Body Measurement': 'บันทึกการวัดร่างกาย',
  'Weight ({unit})': 'น้ำหนัก ({unit})',
  'Body Fat %': 'ไขมันในร่างกาย %',
  'Saving...': 'กำลังบันทึก...',
  'Save Measurement': 'บันทึกการวัด',
  'Clear All Data': 'ล้างข้อมูลทั้งหมด',
  'This action cannot be undone. It will delete all workout history, body measurements, and settings.':
    'การกระทำนี้ย้อนกลับไม่ได้ ข้อมูลการฝึกทั้งหมด การวัดร่างกาย และการตั้งค่าจะถูกลบ',
  'About GymNut': 'เกี่ยวกับ GymNut',
  'Version:': 'เวอร์ชัน:',
  'Exercise Data:': 'ข้อมูลท่า:',
  'Curated from trusted sources': 'คัดสรรจากแหล่งที่เชื่อถือได้',
  'Calorie Calculation:': 'การคำนวณแคลอรี่:',
  'Estimated using MET values, not actual': 'ประมาณจากค่า MET ไม่ใช่ค่าจริง',
  'Privacy:': 'ความเป็นส่วนตัว:',
  'Data stays in your browser only, no server': 'ข้อมูลอยู่ในเบราว์เซอร์ของคุณเท่านั้น ไม่มีเซิร์ฟเวอร์',
  'GymNut is an offline-first workout tracker built for those who want to systematically track muscle-building progress.':
    'GymNut คือแอปบันทึกการออกกำลังกายแบบออฟไลน์-first สำหรับคนที่ต้องการติดตามความก้าวหน้าในการสร้างกล้ามเนื้ออย่างเป็นระบบ',
  'Confirm Clear Data': 'ยืนยันล้างข้อมูล',
  'Are you sure you want to delete all data? This action cannot be undone.':
    'แน่ใจหรือไม่ว่าต้องการลบข้อมูลทั้งหมด? การกระทำนี้ย้อนกลับไม่ได้',
  'Clearing...': 'กำลังล้าง...',
  'Clear Data': 'ล้างข้อมูล',

  // Workout
  'Start New Workout': 'เริ่มการออกกำลังกายใหม่',
  'Select exercises, log sets, and track your progress': 'เลือกท่า บันทึกเซต และติดตามความก้าวหน้า',
  'Select or create a workout day before starting': 'เลือกหรือสร้างวันฝึกก่อนเริ่ม',
  'Previous Workouts': 'ประวัติการออกกำลังกาย',
  'No workout history yet': 'ยังไม่มีประวัติการออกกำลังกาย',
  'Select Workout Day': 'เลือกวันฝึก',
  'Delete workout day': 'ลบวันฝึก',
  'No workout days yet': 'ยังไม่มีวันฝึก',
  'Day name, e.g. Monday Chest': 'ชื่อวัน เช่น วันจันทร์ อก',
  'Create & Start': 'สร้างและเริ่ม',
  '⏸ Pause': '⏸ หยุดชั่วคราว',
  Stop: 'หยุด',
  "Time's up!": 'หมดเวลา!',
  '▶ Start': '▶ เริ่ม',
  '+ Add Exercise': '+ เพิ่มท่า',
  Finish: 'เสร็จสิ้น',
  'Rest minutes': 'นาที',
  'Rest seconds': 'วินาที',
  '🔄 Reset': '🔄 รีเซ็ต',
  'Add notes...': 'เพิ่มบันทึก...',
  'Click “Add Exercise” to start logging': 'กด “เพิ่มท่า” เพื่อเริ่มบันทึก',
  'Select Exercise': 'เลือกท่า',
  '+ Set': '+ เซต',
  '+ Add Set': '+ เพิ่มเซต',
  'Exercise notes...': 'บันทึกท่า...',
  '+1 min': '+1 นาที',
  '{done}/{total} sets': '{done}/{total} เซต',

  // Workout detail
  'Workout not found': 'ไม่พบเวิร์กเอาต์',
  'Workout Details': 'รายละเอียดเวิร์กเอาต์',
  Ended: 'สิ้นสุด',
  'Start Timer': 'เริ่มจับเวลา',
  'Pause Timer': 'หยุดชั่วคราว',
  'Timer counting down': 'กำลังนับถอยหลัง',
  'Timer paused': 'หยุดชั่วคราว',
  'Press Start to go again': 'กดเริ่มใหม่เพื่อจับเวลาอีกรอบ',
  'Finish Workout': 'จบการฝึก',
  'Finish Confirmation': 'คุณบันทึกเซตไว้แล้ว {n} เซต ยืนยันจบการฝึกหรือไม่?',
  'Completed Sets': 'เซตที่เสร็จ',
  'Calories (est.)': 'แคลอรี่ (ประมาณ)',
  '#Set': '#เซต',
  Status: 'สถานะ',
  '✓ Done': '✓ เสร็จ',
  Skipped: 'ข้าม',
};

// Muscle names are data identifiers (English) that also collide with UI words like "Back".
const musclesTh: Record<string, string> = {
  Abs: 'หน้าท้อง',
  Arms: 'แขน',
  Back: 'หลัง',
  Biceps: 'ไบเซ็ปส์',
  Brachialis: 'เบรเคียลิส',
  Calves: 'น่อง',
  Chest: 'อก',
  Core: 'แกนกลางลำตัว',
  Forearms: 'แขนท่อนล่าง',
  'Front Delts': 'ไหล่ด้านหน้า',
  'Full Body': 'ทั้งร่างกาย',
  Glutes: 'ก้น',
  Hamstrings: 'หลังขา',
  'Hip Flexors': 'กล้ามเนื้อสะโพก',
  'Inner Thighs': 'ต้นขาด้านใน',
  Lats: 'ปีกหลัง',
  Legs: 'ขา',
  'Lower Back': 'หลังส่วนล่าง',
  'Lower Chest': 'อกส่วนล่าง',
  Obliques: 'กล้ามเนื้อข้างลำตัว',
  Quadriceps: 'หน้าขา',
  'Rear Delts': 'ไหล่ด้านหลัง',
  Rhomboids: 'กล้ามเนื้อหลังส่วนบน',
  'Rotator Cuff': 'โรเตเตอร์คัฟ',
  'Serratus Anterior': 'กล้ามเนื้อเซอร์ราตัส',
  Shoulders: 'ไหล่',
  'Side Delts': 'ไหล่ด้านข้าง',
  Traps: 'กล้ามเนื้อทราป',
  Triceps: 'ไตรเซ็ปส์',
  'Upper Chest': 'อกส่วนบน',
};

export function useMuscle() {
  const lang = useLang();
  return (name: string) => (lang === 'th' ? musclesTh[name] ?? name : name);
}

// Equipment names are data identifiers (English) stored on exercises.
const equipmentTh: Record<string, string> = {
  Barbell: 'บาร์เบล',
  Dumbbells: 'ดัมเบล',
  'Cable Machine': 'เครื่องเคเบิล',
  Machine: 'เครื่อง',
  Bodyweight: 'น้ำหนักตัว',
  'Pull-up Bar': 'บาร์โหน',
  Bench: 'ม้านั่ง',
  'Smith Machine': 'สมิธแมชชีน',
  Landmine: 'แลนด์ไมน์',
  Kettlebell: 'เคตเทิลเบล',
  'Weight Plate': 'แผ่นน้ำหนัก',
  'Pec Deck Machine': 'เครื่อง Pec Deck',
  'Resistance Band': 'ยางยืด',
  'Ankle Strap': 'สายรัดข้อเท้า',
  'Farmer Walk Handles': 'ที่จับ Farmer Walk',
  TRX: 'TRX',
  'Ab Wheel': 'ล้อบริหารหน้าท้อง',
  'Incline Bench': 'ม้านั่งเอียงขึ้น',
  'Decline Bench': 'ม้านั่งเอียงลง',
  'Leg Press Machine': 'เครื่อง Leg Press',
  'Leg Curl Machine': 'เครื่อง Leg Curl',
  'Leg Extension Machine': 'เครื่อง Leg Extension',
  'Calf Raise Machine': 'เครื่อง Calf Raise',
  'Seated Calf Raise Machine': 'เครื่อง Seated Calf Raise',
  'Shoulder Press Machine': 'เครื่อง Shoulder Press',
  'Chest Press Machine': 'เครื่อง Chest Press',
  'Seated Row Machine': 'เครื่อง Seated Row',
  'Dip Bars': 'บาร์ dips',
  'Weight Belt': 'เข็มขัดถ่วงน้ำหนัก',
  'Hack Squat Machine': 'เครื่อง Hack Squat',
  'Nordic Curl Bench': 'ม้านั่ง Nordic Curl',
  'EZ Bar': 'บาร์ EZ',
  'Straight Bar': 'บาร์ตรง',
  Rope: 'เชือก',
  'Preacher Curl Bench': 'ม้านั่ง Preacher Curl',
  'Chest-Supported Row Machine': 'เครื่อง Chest-Supported Row',
  'T-Bar Row Machine': 'เครื่อง T-Bar Row',
  Box: 'กล่อง',
  Dumbbell: 'ดัมเบล',
  'Dumbbell on Knees': 'ดัมเบลพาดเข่า',
  Kettlebells: 'เคตเทิลเบล',
  'Machine Row': 'เครื่อง Row',
  'Medicine Ball': 'เมดิซีนบอล',
  'Parallel Bars': 'บาร์ขนาน',
  'Pec Deck (reverse)': 'เครื่อง Pec Deck (กลับหลัง)',
  'Rope Attachment': 'เชือก',
  'Single Handle': 'ที่จับมือเดียว',
  'Squat Rack': 'แร็คสควอท',
  'V-Bar': 'บาร์ตัว V',
};

export function useEquip() {
  const lang = useLang();
  return (name: string) => (lang === 'th' ? equipmentTh[name] ?? name : name);
}

export function translate(lang: Lang, en: string, vars?: Record<string, string | number>): string {
  let s = lang === 'th' ? th[en] ?? en : en;
  if (vars) {
    for (const k in vars) s = s.replaceAll(`{${k}}`, String(vars[k]));
  }
  return s;
}

export function useLang(): Lang {
  return useStore((s) => s.userData.language);
}

export function useT() {
  const lang = useLang();
  return (en: string, vars?: Record<string, string | number>) => translate(lang, en, vars);
}

/** Locale for toLocaleDateString / toLocaleTimeString. */
export const localeTag = (lang: Lang) => (lang === 'th' ? 'th-TH' : 'en-US');

/** date-fns locale, for relative times. */
export const dateLocale = (lang: Lang) => (lang === 'th' ? thLocale : enUS);

/** Exercise / day names carry both languages; fall back to English. */
export const pickName = (name: { th?: string; en: string }, lang: Lang) =>
  (lang === 'th' ? name.th : name.en) || name.en;
