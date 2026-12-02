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
  address: { en: 'Muridke, District Sheikhupura, Punjab', ur: 'مریدکے، ضلع شیخوپورہ، پنجاب' } as Bi,
  mapQuery: 'Cambridge School System Muridke',
  schoolHours: { en: 'Mon – Sat · 8:00 am – 1:30 pm', ur: 'پیر تا ہفتہ · صبح 8:00 سے دوپہر 1:30 تک' } as Bi,
  officeHours: { en: 'Mon – Sat · 8:00 am – 2:00 pm', ur: 'پیر تا ہفتہ · صبح 8:00 سے دوپہر 2:00 تک' } as Bi,
};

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
  | 'phone' | 'whatsapp' | 'pin' | 'clock' | 'arrow' | 'check';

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
