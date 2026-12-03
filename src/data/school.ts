// Single source of truth for the school's details.
// Update these values and every page picks them up.
// Every piece of visible text has an English (en) and an Urdu (ur) version side by side.
import type { Bi } from '../i18n/lang';

export const SCHOOL = {
  name: { en: 'The Cambridge School System', ur: 'دی کیمبرج اسکول سسٹم' } as Bi,
  town: { en: 'Muridke', ur: 'مریدکے' } as Bi,
  region: { en: 'Punjab, Pakistan', ur: 'پنجاب، پاکستان' } as Bi,
  phoneDisplay: '0307 4511321',
  phoneHref: 'tel:+923074511321',
  whatsapp: '923074511321',
  address: {
    en: 'Canal Park, Mohalla Faiz-e-Madina, near Tanki Wala Bazar, Muridke',
    ur: 'کینال پارک، محلہ فیضِ مدینہ، نزد ٹنکی والا بازار، مریدکے',
  } as Bi,
  district: { en: 'District Sheikhupura, Punjab', ur: 'ضلع شیخوپورہ، پنجاب' } as Bi,
  // Google plus code for the campus pin
  mapQuery: 'R722+J8P Muridke',
  regNo: '2994',
  facebook: 'https://www.facebook.com/p/The-Cambridge-School-System-Muridke-Regd2994-100066801181654/',
  schoolHours: { en: 'Mon – Sat · 8:00 am – 1:30 pm', ur: 'پیر تا ہفتہ · صبح 8:00 سے دوپہر 1:30 تک' } as Bi,
  officeHours: { en: 'Mon – Sat · 8:00 am – 2:00 pm', ur: 'پیر تا ہفتہ · صبح 8:00 سے دوپہر 2:00 تک' } as Bi,
};

// First day of the next session (Punjab schools start in April)
export const SESSION_START = '2027-04-01';

export const whatsappLink = (text: string) =>
  `https://wa.me/${SCHOOL.whatsapp}?text=${encodeURIComponent(text)}`;

export type Period = { start: string; end: string; label: Bi; note?: Bi };

// A typical school day (Pakistan time). Used by the live timetable card.
export const SCHOOL_DAY: Period[] = [
  { start: '08:00', end: '08:30',
    label: { en: 'Assembly', ur: 'اسمبلی' },
    note: { en: 'Tilawat, national anthem and the day’s thought', ur: 'تلاوت، قومی ترانہ اور آج کی اچھی بات' } },
  { start: '08:30', end: '09:15',
    label: { en: 'English', ur: 'انگریزی' },
    note: { en: 'Reading circles and creative writing', ur: 'مل کر پڑھنا اور تخلیقی تحریر' } },
  { start: '09:15', end: '10:00',
    label: { en: 'Mathematics', ur: 'ریاضی' },
    note: { en: 'Number work and problem solving', ur: 'حساب اور سوال حل کرنے کی مشق' } },
  { start: '10:00', end: '10:30',
    label: { en: 'Lunch break', ur: 'بریک' },
    note: { en: 'Lunch boxes out, then the playground', ur: 'پہلے لنچ باکس، پھر کھیل کا میدان' } },
  { start: '10:30', end: '11:15',
    label: { en: 'Science', ur: 'سائنس' },
    note: { en: 'Hands-on time in the lab', ur: 'لیب میں خود تجربے کرنے کا وقت' } },
  { start: '11:15', end: '12:00',
    label: { en: 'Islamiat & Urdu', ur: 'اسلامیات اور اردو' },
    note: { en: 'Values, Quran and our own language', ur: 'اخلاق، قرآن اور اپنی زبان' } },
  { start: '12:00', end: '12:45',
    label: { en: 'Computers', ur: 'کمپیوٹر' },
    note: { en: 'Typing, coding and projects', ur: 'ٹائپنگ، کوڈنگ اور پراجیکٹس' } },
  { start: '12:45', end: '13:30',
    label: { en: 'Sports & art', ur: 'کھیل اور آرٹ' },
    note: { en: 'Cricket, drawing and games', ur: 'کرکٹ، ڈرائنگ اور دوسرے کھیل' } },
];

export type Stage = {
  key: string;
  name: Bi;
  classes: Bi;
  ages: Bi;
  focus: Bi;
  subjects: Bi<string[]>;
};

export const STAGES: Stage[] = [
  {
    key: 'prep',
    name: { en: 'Early Years', ur: 'ابتدائی جماعتیں' },
    classes: { en: 'Playgroup · Nursery · Prep', ur: 'پلے گروپ · نرسری · پریپ' },
    ages: { en: '3 – 5 years', ur: '3 سے 5 سال' },
    focus: {
      en: 'Phonics, counting, colours and good manners, learned through play, rhymes and stories.',
      ur: 'حروف کی آوازیں، گنتی، رنگ اور اچھے آداب، کھیل، نظموں اور کہانیوں کے ذریعے۔',
    },
    subjects: {
      en: ['Phonics', 'Numbers', 'Urdu Qaida', 'Art & craft', 'Rhymes'],
      ur: ['فونکس', 'گنتی', 'اردو قاعدہ', 'آرٹ اور کرافٹ', 'نظمیں'],
    },
  },
  {
    key: 'primary',
    name: { en: 'Primary', ur: 'پرائمری' },
    classes: { en: 'Class 1 – 5', ur: 'کلاس 1 سے 5' },
    ages: { en: '5 – 10 years', ur: '5 سے 10 سال' },
    focus: {
      en: 'Strong reading, writing and maths foundations, with science and computers from Class 1.',
      ur: 'پڑھنے، لکھنے اور ریاضی کی مضبوط بنیاد، اور کلاس 1 ہی سے سائنس اور کمپیوٹر۔',
    },
    subjects: {
      en: ['English', 'Maths', 'Science', 'Urdu', 'Islamiat', 'Computers'],
      ur: ['انگریزی', 'ریاضی', 'سائنس', 'اردو', 'اسلامیات', 'کمپیوٹر'],
    },
  },
  {
    key: 'middle',
    name: { en: 'Middle', ur: 'مڈل' },
    classes: { en: 'Class 6 – 8', ur: 'کلاس 6 سے 8' },
    ages: { en: '10 – 13 years', ur: '10 سے 13 سال' },
    focus: {
      en: 'Separate sciences begin, projects get bigger and students learn to study on their own.',
      ur: 'سائنس کے الگ الگ مضامین شروع ہوتے ہیں، پراجیکٹ بڑے ہوتے ہیں اور طلبہ خود پڑھنا سیکھتے ہیں۔',
    },
    subjects: {
      en: ['Physics', 'Chemistry', 'Biology', 'Maths', 'English', 'Urdu', 'Computers'],
      ur: ['فزکس', 'کیمسٹری', 'بیالوجی', 'ریاضی', 'انگریزی', 'اردو', 'کمپیوٹر'],
    },
  },
  {
    key: 'matric',
    name: { en: 'Matric', ur: 'میٹرک' },
    classes: { en: 'Class 9 – 10', ur: 'کلاس 9 اور 10' },
    ages: { en: '13 – 16 years', ur: '13 سے 16 سال' },
    focus: {
      en: 'Board exam preparation in Science and Computer groups, with regular tests and guidance.',
      ur: 'سائنس اور کمپیوٹر گروپ میں بورڈ کے امتحان کی تیاری، باقاعدہ ٹیسٹ اور رہنمائی کے ساتھ۔',
    },
    subjects: {
      en: ['Physics', 'Chemistry', 'Biology / Computer', 'Maths', 'Pak Studies', 'Islamiat'],
      ur: ['فزکس', 'کیمسٹری', 'بیالوجی / کمپیوٹر', 'ریاضی', 'مطالعہ پاکستان', 'اسلامیات'],
    },
  },
];

export type IconName =
  | 'flask' | 'laptop' | 'book' | 'board' | 'bat' | 'swing'
  | 'mosque' | 'cross' | 'palette' | 'bus' | 'shield' | 'heart' | 'chat' | 'star'
  | 'phone' | 'whatsapp' | 'pin' | 'clock' | 'arrow' | 'check' | 'facebook';

export type FacilityCategory = 'learning' | 'play' | 'care';

export const CATEGORY_LABEL: Record<FacilityCategory, Bi> = {
  learning: { en: 'Learning', ur: 'تعلیم' },
  play: { en: 'Sports & play', ur: 'کھیل کود' },
  care: { en: 'Care & faith', ur: 'دیکھ بھال اور دین' },
};

export type Facility = {
  key: string;
  name: Bi;
  category: FacilityCategory;
  blurb: Bi;
  icon: IconName;
  image?: string; // put real photos in public/images and set e.g. '/images/lab.jpg'
};

export const FACILITIES: Facility[] = [
  { key: 'labs', category: 'learning', icon: 'flask',
    name: { en: 'Science labs', ur: 'سائنس لیبز' },
    blurb: { en: 'Physics, Chemistry and Biology practicals with real equipment, not just diagrams.', ur: 'فزکس، کیمسٹری اور بیالوجی کے پریکٹیکل اصل آلات کے ساتھ، صرف تصویروں سے نہیں۔' } },
  { key: 'computers', category: 'learning', icon: 'laptop',
    name: { en: 'Computer lab', ur: 'کمپیوٹر لیب' },
    blurb: { en: 'Typing, MS Office, Scratch and the internet, used safely and under supervision.', ur: 'ٹائپنگ، ایم ایس آفس، اسکریچ اور انٹرنیٹ، محفوظ طریقے سے اور نگرانی میں۔' } },
  { key: 'library', category: 'learning', icon: 'book',
    name: { en: 'Library', ur: 'لائبریری' },
    blurb: { en: 'Story books in English and Urdu, reference books and a quiet corner to read.', ur: 'انگریزی اور اردو کی کہانیاں، حوالے کی کتابیں اور پڑھنے کے لیے ایک پُرسکون گوشہ۔' } },
  { key: 'multimedia', category: 'learning', icon: 'board',
    name: { en: 'Multimedia classrooms', ur: 'ملٹی میڈیا کلاس روم' },
    blurb: { en: 'Projectors and screens so lessons come with pictures, videos and maps.', ur: 'پروجیکٹر اور اسکرینیں، تاکہ سبق تصویروں، ویڈیوز اور نقشوں کے ساتھ پڑھایا جائے۔' } },
  { key: 'art', category: 'learning', icon: 'palette',
    name: { en: 'Art room', ur: 'آرٹ روم' },
    blurb: { en: 'Drawing, painting, calligraphy and craft for every age group.', ur: 'ہر عمر کے بچوں کے لیے ڈرائنگ، پینٹنگ، خطاطی اور کرافٹ۔' } },
  { key: 'ground', category: 'play', icon: 'bat',
    name: { en: 'Sports ground', ur: 'کھیل کا میدان' },
    blurb: { en: 'Cricket, football and badminton, plus our annual sports day.', ur: 'کرکٹ، فٹ بال اور بیڈمنٹن، اور ہمارا سالانہ اسپورٹس ڈے۔' } },
  { key: 'play', category: 'play', icon: 'swing',
    name: { en: 'Early years play area', ur: 'ننھے بچوں کا پلے ایریا' },
    blurb: { en: 'A safe, shaded space with swings and slides, just for our youngest.', ur: 'جھولوں اور سلائیڈوں والی محفوظ اور سایہ دار جگہ، صرف ہمارے سب سے چھوٹے بچوں کے لیے۔' } },
  { key: 'prayer', category: 'care', icon: 'mosque',
    name: { en: 'Prayer area', ur: 'نماز کی جگہ' },
    blurb: { en: 'A clean space with wuzu facilities for Zuhr prayer in congregation.', ur: 'وضو کی سہولت کے ساتھ صاف ستھری جگہ، جہاں ظہر کی نماز باجماعت ادا ہوتی ہے۔' } },
  { key: 'sickbay', category: 'care', icon: 'cross',
    name: { en: 'Sick bay', ur: 'طبی امداد کا کمرہ' },
    blurb: { en: 'First aid on campus and a phone call home the moment it’s needed.', ur: 'اسکول میں ابتدائی طبی امداد، اور ضرورت پڑتے ہی گھر فون۔' } },
  { key: 'transport', category: 'care', icon: 'bus',
    name: { en: 'Transport', ur: 'ٹرانسپورٹ' },
    blurb: { en: 'Pick and drop across Muridke with known, trusted drivers.', ur: 'مریدکے بھر میں پک اینڈ ڈراپ، جانے پہچانے اور قابلِ اعتماد ڈرائیوروں کے ساتھ۔' } },
];

export const PROMISES: { key: string; title: Bi; body: Bi; icon: IconName }[] = [
  { key: 'name', icon: 'heart',
    title: { en: 'Known by name', ur: 'نام سے پہچان' },
    body: { en: 'Small sections mean every teacher knows your child, their strengths and where they need a push.', ur: 'چھوٹے سیکشنز کی وجہ سے ہر استاد آپ کے بچے کو جانتا ہے: اس کی خوبیاں بھی، اور وہ جگہیں بھی جہاں اسے تھوڑی مدد چاہیے۔' } },
  { key: 'tarbiyat', icon: 'star',
    title: { en: 'Tarbiyat with taleem', ur: 'تعلیم کے ساتھ تربیت' },
    body: { en: 'Manners, honesty and Islamic values are taught every day alongside the syllabus.', ur: 'نصاب کے ساتھ ساتھ ہر روز آداب، ایمانداری اور اسلامی اقدار سکھائی جاتی ہیں۔' } },
  { key: 'informed', icon: 'chat',
    title: { en: 'You always know', ur: 'آپ ہمیشہ باخبر' },
    body: { en: 'Monthly tests, parent–teacher meetings and a teacher who answers when you call.', ur: 'ماہانہ ٹیسٹ، والدین اور اساتذہ کی ملاقاتیں، اور ایسا استاد جو فون کرنے پر جواب دے۔' } },
  { key: 'safe', icon: 'shield',
    title: { en: 'Safe all day', ur: 'سارا دن محفوظ' },
    body: { en: 'A guarded gate and staff on duty from the first bell until the last child is picked up.', ur: 'گیٹ پر گارڈ، اور پہلی گھنٹی سے لے کر آخری بچے کے گھر جانے تک عملہ ڈیوٹی پر۔' } },
];

export const ADMISSION_STEPS: { title: Bi; body: Bi }[] = [
  { title: { en: 'Visit or call', ur: 'تشریف لائیں یا فون کریں' },
    body: { en: 'See the campus, or call us to ask about seats and fees.', ur: 'اسکول دیکھیں، یا سیٹوں اور فیس کے بارے میں پوچھنے کے لیے فون کریں۔' } },
  { title: { en: 'Fill the form', ur: 'فارم بھریں' },
    body: { en: 'Apply online or collect the admission form from the school office.', ur: 'آن لائن درخواست دیں یا اسکول آفس سے داخلہ فارم لے لیں۔' } },
  { title: { en: 'Short assessment', ur: 'مختصر جائزہ' },
    body: { en: 'A friendly test to find the right class. Early years just meet the teacher.', ur: 'صحیح کلاس جاننے کے لیے ایک دوستانہ ٹیسٹ۔ چھوٹے بچے صرف استاد سے ملتے ہیں۔' } },
  { title: { en: 'Welcome to Cambridge', ur: 'کیمبرج میں خوش آمدید' },
    body: { en: 'Submit documents, collect the uniform and book list, and start.', ur: 'کاغذات جمع کروائیں، یونیفارم اور کتابوں کی فہرست لیں، اور پڑھائی شروع کریں۔' } },
];

export const DOCUMENTS: Bi[] = [
  { en: 'B-Form or birth certificate (copy)', ur: 'ب فارم یا پیدائش کا سرٹیفکیٹ (کاپی)' },
  { en: 'Father’s or guardian’s CNIC (copy)', ur: 'والد یا سرپرست کا شناختی کارڈ (کاپی)' },
  { en: 'Last school’s result card, if any', ur: 'پچھلے اسکول کا رزلٹ کارڈ، اگر ہو' },
  { en: 'School leaving certificate (Class 1 and above)', ur: 'اسکول لیونگ سرٹیفکیٹ (کلاس 1 اور اس سے اوپر)' },
  { en: '4 passport-size photographs', ur: '4 پاسپورٹ سائز تصاویر' },
];

export const CLASS_OPTIONS: Bi[] = [
  { en: 'Playgroup', ur: 'پلے گروپ' },
  { en: 'Nursery', ur: 'نرسری' },
  { en: 'Prep', ur: 'پریپ' },
  ...Array.from({ length: 10 }, (_, i) => ({ en: `Class ${i + 1}`, ur: `کلاس ${i + 1}` })),
];

export type NoticeKind = 'holiday' | 'event' | 'admissions' | 'reminder';

export const NOTICE_LABEL: Record<NoticeKind, Bi> = {
  admissions: { en: 'Admissions', ur: 'داخلے' },
  holiday: { en: 'Holiday', ur: 'چھٹیاں' },
  event: { en: 'Event', ur: 'تقریب' },
  reminder: { en: 'Reminder', ur: 'یاد دہانی' },
};

export type Notice = {
  title: Bi;
  body: Bi;
  date: Bi;          // shown on the note, e.g. '20 Dec'
  until: string;     // YYYY-MM-DD: the note hides itself after this day
  kind: NoticeKind;
};

// Notice board on the homepage. Add a notice, and remove old ones whenever you like:
// a notice disappears by itself once its `until` date has passed.
export const NOTICES: Notice[] = [
  { kind: 'admissions', until: '2027-04-30',
    date: { en: 'Apply now', ur: 'ابھی درخواست دیں' },
    title: { en: 'Admissions open', ur: 'داخلے جاری ہیں' },
    body: { en: 'For the 2027–28 session. Forms available at the office and online. Assessment dates on request.', ur: 'سیشن 2027–28 کے لیے۔ فارم آفس اور آن لائن دستیاب ہیں۔ جائزے کی تاریخیں پوچھ لیں۔' } },
  { kind: 'holiday', until: '2027-01-10',
    date: { en: '20 Dec – 10 Jan', ur: '20 دسمبر تا 10 جنوری' },
    title: { en: 'Winter vacation', ur: 'سردیوں کی چھٹیاں' },
    body: { en: 'School reopens on Monday after the break. Holiday homework is in every diary.', ur: 'چھٹیوں کے بعد اسکول پیر کو کھلے گا۔ چھٹیوں کا کام ہر ڈائری میں لکھا ہے۔' } },
  { kind: 'event', until: '2026-12-25',
    date: { en: '25 Dec', ur: '25 دسمبر' },
    title: { en: 'Quaid Day', ur: 'یومِ قائد' },
    body: { en: 'Students share speeches and drawings about the Quaid with their families.', ur: 'طلبہ قائدِ اعظم کے بارے میں اپنی تقریریں اور ڈرائنگز گھر والوں کو پیش کریں گے۔' } },
  { kind: 'reminder', until: '2099-12-31',
    date: { en: 'Every month', ur: 'ہر مہینے' },
    title: { en: 'Fee due by the 10th', ur: 'فیس 10 تاریخ تک' },
    body: { en: 'Pay at the school office or by bank deposit. Keep the receipt in the diary.', ur: 'فیس اسکول آفس میں یا بینک کے ذریعے جمع کروائیں۔ رسید ڈائری میں رکھیں۔' } },
  { kind: 'event', until: '2027-03-31',
    date: { en: 'March', ur: 'مارچ' },
    title: { en: 'Annual result day', ur: 'سالانہ رزلٹ ڈے' },
    body: { en: 'Result cards, prizes and a word with every class teacher.', ur: 'رزلٹ کارڈ، انعامات اور ہر کلاس ٹیچر سے ملاقات۔' } },
];

/* ---------- The school year (Punjab calendar, April to March) ---------- */
export type DayKind = 'school' | 'exam' | 'holiday' | 'event';
export type Month = { key: string; name: Bi; items: { kind: DayKind; text: Bi }[]; holiday?: boolean };
// Month-level plan. Exact dates (Eid, vacations) follow the Punjab government
// announcements and are posted on the notice board.
export const SCHOOL_YEAR: Month[] = [
  { key: 'apr', name: { en: 'April', ur: 'اپریل' }, items: [
    { kind: 'school', text: { en: 'New session begins', ur: 'نیا سیشن شروع' } },
    { kind: 'school', text: { en: 'Books and diaries issued', ur: 'کتابیں اور ڈائریاں تقسیم' } }] },
  { key: 'may', name: { en: 'May', ur: 'مئی' }, items: [
    { kind: 'exam', text: { en: 'First monthly tests', ur: 'پہلے ماہانہ ٹیسٹ' } },
    { kind: 'school', text: { en: 'Report to parents', ur: 'والدین کو رپورٹ' } }] },
  { key: 'jun', name: { en: 'June', ur: 'جون' }, holiday: true, items: [
    { kind: 'holiday', text: { en: 'Summer vacation begins', ur: 'گرمیوں کی چھٹیاں شروع' } },
    { kind: 'school', text: { en: 'Holiday homework', ur: 'چھٹیوں کا کام' } }] },
  { key: 'jul', name: { en: 'July', ur: 'جولائی' }, holiday: true, items: [
    { kind: 'holiday', text: { en: 'Summer vacation', ur: 'گرمیوں کی چھٹیاں' } },
    { kind: 'event', text: { en: 'Summer camp (optional)', ur: 'سمر کیمپ (اختیاری)' } }] },
  { key: 'aug', name: { en: 'August', ur: 'اگست' }, items: [
    { kind: 'school', text: { en: 'School reopens', ur: 'اسکول دوبارہ کھلتا ہے' } },
    { kind: 'event', text: { en: '14 Aug · Independence Day show', ur: '14 اگست · یومِ آزادی کا پروگرام' } }] },
  { key: 'sep', name: { en: 'September', ur: 'ستمبر' }, items: [
    { kind: 'exam', text: { en: 'First term exams', ur: 'پہلی ٹرم کے امتحان' } },
    { kind: 'event', text: { en: '6 Sep · Defence Day', ur: '6 ستمبر · یومِ دفاع' } }] },
  { key: 'oct', name: { en: 'October', ur: 'اکتوبر' }, items: [
    { kind: 'school', text: { en: 'Parent–teacher meeting', ur: 'والدین اور اساتذہ کی ملاقات' } },
    { kind: 'event', text: { en: 'Science exhibition', ur: 'سائنس نمائش' } }] },
  { key: 'nov', name: { en: 'November', ur: 'نومبر' }, items: [
    { kind: 'event', text: { en: '9 Nov · Iqbal Day', ur: '9 نومبر · یومِ اقبال' } },
    { kind: 'event', text: { en: 'Speech and naat competitions', ur: 'تقریر اور نعت کے مقابلے' } }] },
  { key: 'dec', name: { en: 'December', ur: 'دسمبر' }, items: [
    { kind: 'exam', text: { en: 'Second term exams', ur: 'دوسری ٹرم کے امتحان' } },
    { kind: 'event', text: { en: '25 Dec · Quaid Day', ur: '25 دسمبر · یومِ قائد' } },
    { kind: 'holiday', text: { en: 'Winter vacation begins', ur: 'سردیوں کی چھٹیاں شروع' } }] },
  { key: 'jan', name: { en: 'January', ur: 'جنوری' }, items: [
    { kind: 'school', text: { en: 'School reopens', ur: 'اسکول دوبارہ کھلتا ہے' } },
    { kind: 'exam', text: { en: 'Matric send-up exams', ur: 'میٹرک کے سینڈ اپ امتحان' } }] },
  { key: 'feb', name: { en: 'February', ur: 'فروری' }, items: [
    { kind: 'event', text: { en: 'Annual sports day', ur: 'سالانہ اسپورٹس ڈے' } },
    { kind: 'event', text: { en: '5 Feb · Kashmir Day', ur: '5 فروری · یومِ کشمیر' } }] },
  { key: 'mar', name: { en: 'March', ur: 'مارچ' }, items: [
    { kind: 'exam', text: { en: 'Annual exams', ur: 'سالانہ امتحان' } },
    { kind: 'event', text: { en: '23 Mar · Pakistan Day', ur: '23 مارچ · یومِ پاکستان' } },
    { kind: 'event', text: { en: 'Result day', ur: 'رزلٹ ڈے' } }] },
];

/* ---------- Questions parents ask ---------- */
export const FAQS: { q: Bi; a: Bi }[] = [
  { q: { en: 'What are the fees?', ur: 'فیس کتنی ہے؟' },
    a: { en: 'Fees depend on the class. Call or WhatsApp the office and we will send the current fee schedule for your child’s class, including admission and annual charges. Monthly fee is due by the 10th.',
         ur: 'فیس کلاس کے حساب سے ہے۔ آفس کو فون یا واٹس ایپ کریں، ہم آپ کے بچے کی کلاس کا موجودہ فیس شیڈول بھیج دیں گے، جس میں داخلہ اور سالانہ چارجز بھی شامل ہیں۔ ماہانہ فیس 10 تاریخ تک جمع ہوتی ہے۔' } },
  { q: { en: 'Which board do Matric students appear in?', ur: 'میٹرک کے طلبہ کس بورڈ سے امتحان دیتے ہیں؟' },
    a: { en: 'Muridke is in District Sheikhupura, so Class 9 and 10 students sit the Matric exams of BISE Lahore, in the Science or Computer group.',
         ur: 'مریدکے ضلع شیخوپورہ میں ہے، اس لیے نہم اور دہم کے طلبہ بی آئی ایس ای لاہور کے میٹرک امتحان سائنس یا کمپیوٹر گروپ میں دیتے ہیں۔' } },
  { q: { en: 'Is it English medium?', ur: 'کیا یہ انگلش میڈیم اسکول ہے؟' },
    a: { en: 'Yes. Subjects are taught in English, while Urdu, Islamiat and Nazra Quran are taught in Urdu and Arabic.',
         ur: 'جی ہاں۔ مضامین انگریزی میں پڑھائے جاتے ہیں، جبکہ اردو، اسلامیات اور ناظرہ قرآن اردو اور عربی میں۔' } },
  { q: { en: 'From what age can my child join?', ur: 'بچہ کس عمر سے داخلہ لے سکتا ہے؟' },
    a: { en: 'Playgroup starts at about 3 years, Nursery at 4 and Prep at 5. Class 1 usually starts at 6. Older children join after a short assessment.',
         ur: 'پلے گروپ تقریباً 3 سال، نرسری 4 اور پریپ 5 سال کی عمر میں۔ کلاس 1 عموماً 6 سال میں۔ بڑے بچے مختصر جائزے کے بعد داخل ہوتے ہیں۔' } },
  { q: { en: 'Can my child join in the middle of the year?', ur: 'کیا سال کے درمیان داخلہ ہو سکتا ہے؟' },
    a: { en: 'Yes, if there is a seat in the class. We assess your child and the class teacher helps them catch up.',
         ur: 'جی ہاں، اگر کلاس میں سیٹ موجود ہو۔ ہم بچے کا جائزہ لیتے ہیں اور کلاس ٹیچر اسے باقی کلاس کے برابر لانے میں مدد کرتا ہے۔' } },
  { q: { en: 'Is there pick and drop?', ur: 'کیا پک اینڈ ڈراپ کی سہولت ہے؟' },
    a: { en: 'Yes, school transport runs on set routes around Muridke with registered drivers. Ask the office whether your area is covered and the monthly charge.',
         ur: 'جی ہاں، مریدکے میں مقررہ روٹس پر رجسٹرڈ ڈرائیوروں کے ساتھ اسکول ٹرانسپورٹ چلتی ہے۔ آفس سے پوچھ لیں کہ آپ کا علاقہ شامل ہے یا نہیں اور ماہانہ خرچ کتنا ہے۔' } },
  { q: { en: 'When does the session start?', ur: 'سیشن کب شروع ہوتا ہے؟' },
    a: { en: 'In April, like other schools in Punjab. Admissions for the next session open from December.',
         ur: 'پنجاب کے دوسرے اسکولوں کی طرح اپریل میں۔ اگلے سیشن کے داخلے دسمبر سے شروع ہو جاتے ہیں۔' } },
  { q: { en: 'Is the school registered?', ur: 'کیا اسکول رجسٹرڈ ہے؟' },
    a: { en: 'Yes. The Cambridge School System Muridke is a registered school, Regd. No. 2994.',
         ur: 'جی ہاں۔ دی کیمبرج اسکول سسٹم مریدکے ایک رجسٹرڈ اسکول ہے، رجسٹریشن نمبر 2994۔' } },
];
