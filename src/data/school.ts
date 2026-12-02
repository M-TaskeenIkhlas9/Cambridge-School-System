// Single source of truth for the school's details.
// Update these values and every page picks them up.

export const SCHOOL = {
  name: 'The Cambridge School System',
  town: 'Muridke',
  region: 'Punjab, Pakistan',
  phoneDisplay: '0307 4511321',
  phoneHref: 'tel:+923074511321',
  whatsapp: '923074511321',
  address: 'Muridke, District Sheikhupura, Punjab',
  mapQuery: 'Cambridge School System Muridke',
  schoolHours: 'Mon – Sat · 8:00 am – 1:30 pm',
  officeHours: 'Mon – Sat · 8:00 am – 2:00 pm',
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${SCHOOL.whatsapp}?text=${encodeURIComponent(text)}`;

export type Period = { start: string; end: string; label: string; note?: string };

// A typical school day (Pakistan time). Used by the live timetable card.
export const SCHOOL_DAY: Period[] = [
  { start: '08:00', end: '08:30', label: 'Assembly', note: 'Tilawat, national anthem and the day’s thought' },
  { start: '08:30', end: '09:15', label: 'English', note: 'Reading circles and creative writing' },
  { start: '09:15', end: '10:00', label: 'Mathematics', note: 'Number work and problem solving' },
  { start: '10:00', end: '10:30', label: 'Lunch break', note: 'Lunch boxes out, then the playground' },
  { start: '10:30', end: '11:15', label: 'Science', note: 'Hands-on time in the lab' },
  { start: '11:15', end: '12:00', label: 'Islamiat & Urdu', note: 'Values, Quran and our own language' },
  { start: '12:00', end: '12:45', label: 'Computers', note: 'Typing, coding and projects' },
  { start: '12:45', end: '13:30', label: 'Sports & art', note: 'Cricket, drawing and games' },
];

export type Stage = {
  key: string;
  name: string;
  classes: string;
  ages: string;
  focus: string;
  subjects: string[];
};

export const STAGES: Stage[] = [
  {
    key: 'prep',
    name: 'Early Years',
    classes: 'Playgroup · Nursery · Prep',
    ages: '3 – 5 years',
    focus: 'Phonics, counting, colours and good manners, learned through play, rhymes and stories.',
    subjects: ['Phonics', 'Numbers', 'Urdu Qaida', 'Art & craft', 'Rhymes'],
  },
  {
    key: 'primary',
    name: 'Primary',
    classes: 'Class 1 – 5',
    ages: '5 – 10 years',
    focus: 'Strong reading, writing and maths foundations, with science and computers from Class 1.',
    subjects: ['English', 'Maths', 'Science', 'Urdu', 'Islamiat', 'Computers'],
  },
  {
    key: 'middle',
    name: 'Middle',
    classes: 'Class 6 – 8',
    ages: '10 – 13 years',
    focus: 'Separate sciences begin, projects get bigger and students learn to study on their own.',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Maths', 'English', 'Urdu', 'Computers'],
  },
  {
    key: 'matric',
    name: 'Matric',
    classes: 'Class 9 – 10',
    ages: '13 – 16 years',
    focus: 'Board exam preparation in Science and Computer groups, with regular tests and guidance.',
    subjects: ['Physics', 'Chemistry', 'Biology / Computer', 'Maths', 'Pak Studies', 'Islamiat'],
  },
];

export type IconName =
  | 'flask' | 'laptop' | 'book' | 'board' | 'bat' | 'swing'
  | 'mosque' | 'cross' | 'palette' | 'bus' | 'shield' | 'heart' | 'chat' | 'star'
  | 'phone' | 'whatsapp' | 'pin' | 'clock' | 'arrow' | 'check';

export type Facility = {
  name: string;
  category: 'Learning' | 'Sports & play' | 'Care & faith';
  blurb: string;
  icon: IconName;
  image?: string; // put real photos in public/images and set e.g. '/images/lab.jpg'
};

export const FACILITIES: Facility[] = [
  { name: 'Science labs', category: 'Learning', icon: 'flask', blurb: 'Physics, Chemistry and Biology practicals with real equipment, not just diagrams.' },
  { name: 'Computer lab', category: 'Learning', icon: 'laptop', blurb: 'Typing, MS Office, Scratch and the internet, used safely and under supervision.' },
  { name: 'Library', category: 'Learning', icon: 'book', blurb: 'Story books in English and Urdu, reference books and a quiet corner to read.' },
  { name: 'Multimedia classrooms', category: 'Learning', icon: 'board', blurb: 'Projectors and screens so lessons come with pictures, videos and maps.' },
  { name: 'Art room', category: 'Learning', icon: 'palette', blurb: 'Drawing, painting, calligraphy and craft for every age group.' },
  { name: 'Sports ground', category: 'Sports & play', icon: 'bat', blurb: 'Cricket, football and badminton, plus our annual sports day.' },
  { name: 'Early years play area', category: 'Sports & play', icon: 'swing', blurb: 'A safe, shaded space with swings and slides, just for our youngest.' },
  { name: 'Prayer area', category: 'Care & faith', icon: 'mosque', blurb: 'A clean space with wuzu facilities for Zuhr prayer in congregation.' },
  { name: 'Sick bay', category: 'Care & faith', icon: 'cross', blurb: 'First aid on campus and a phone call home the moment it’s needed.' },
  { name: 'Transport', category: 'Care & faith', icon: 'bus', blurb: 'Pick and drop across Muridke with known, trusted drivers.' },
];

export const PROMISES: { title: string; body: string; icon: IconName }[] = [
  { icon: 'heart', title: 'Known by name', body: 'Small sections mean every teacher knows your child, their strengths and where they need a push.' },
  { icon: 'star', title: 'Tarbiyat with taleem', body: 'Manners, honesty and Islamic values are taught every day alongside the syllabus.' },
  { icon: 'chat', title: 'You always know', body: 'Monthly tests, parent–teacher meetings and a teacher who answers when you call.' },
  { icon: 'shield', title: 'Safe all day', body: 'A guarded gate and staff on duty from the first bell until the last child is picked up.' },
];

export const ADMISSION_STEPS = [
  { title: 'Visit or call', body: 'See the campus, or call us to ask about seats and fees.' },
  { title: 'Fill the form', body: 'Apply online or collect the admission form from the school office.' },
  { title: 'Short assessment', body: 'A friendly test to find the right class. Early years just meet the teacher.' },
  { title: 'Welcome to Cambridge', body: 'Submit documents, collect the uniform and book list, and start.' },
];

export const DOCUMENTS = [
  'B-Form or birth certificate (copy)',
  'Father’s or guardian’s CNIC (copy)',
  'Last school’s result card, if any',
  'School leaving certificate (Class 1 and above)',
  '4 passport-size photographs',
];

export const CLASS_OPTIONS = [
  'Playgroup', 'Nursery', 'Prep',
  'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
  'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10',
];

export type Notice = {
  title: string;
  body: string;
  date: string;      // shown on the note, e.g. '20 Dec'
  until: string;     // YYYY-MM-DD: the note hides itself after this day
  kind: 'holiday' | 'event' | 'admissions' | 'reminder';
};

// Notice board on the homepage. Add a line, and remove old ones whenever you like:
// a notice disappears by itself once its `until` date has passed.
export const NOTICES: Notice[] = [
  { kind: 'admissions', date: 'Apply now', until: '2027-04-30', title: 'Admissions open', body: 'For the 2027–28 session. Forms available at the office and online. Assessment dates on request.' },
  { kind: 'holiday', date: '20 Dec – 10 Jan', until: '2027-01-10', title: 'Winter vacation', body: 'School reopens on Monday after the break. Holiday homework is in every diary.' },
  { kind: 'event', date: '25 Dec', until: '2026-12-25', title: 'Quaid Day', body: 'Students share speeches and drawings about the Quaid with their families.' },
  { kind: 'reminder', date: 'Every month', until: '2099-12-31', title: 'Fee due by the 10th', body: 'Pay at the school office or by bank deposit. Keep the receipt in the diary.' },
  { kind: 'event', date: 'March', until: '2027-03-31', title: 'Annual result day', body: 'Result cards, prizes and a word with every class teacher.' },
];
