import {
  Users, GraduationCap, UserCog, School, CalendarCheck, FileText, PencilLine, ClipboardList, NotebookPen, ListChecks,
  Clock3, Ticket, IndianRupee, AlarmClock, Wallet, Banknote, ReceiptText, Megaphone, CalendarDays, FolderOpen, BadgeCheck,
  FileSpreadsheet, LayoutDashboard, Cake, Globe, Inbox, Trophy, Receipt,
} from 'lucide-react'

// Full class names are written out so Tailwind can see them
export const TONES = {
  blue: 'bg-board/10 text-board',
  sun: 'bg-sun/30 text-[#9a6200]',
  coral: 'bg-coral/15 text-[#c93f14]',
  mint: 'bg-mint/15 text-[#0b7f5a]',
  sky: 'bg-sky/20 text-[#07699d]',
  grape: 'bg-grape/15 text-[#6a3fe0]',
  pink: 'bg-pink/15 text-[#c42b72]',
}
export const BAR = { blue: 'bg-board', sun: 'bg-sun', coral: 'bg-coral', mint: 'bg-mint', sky: 'bg-sky', grape: 'bg-grape', pink: 'bg-pink' }

// module name -> icon, colour, group, route
export const META = {
  Overview: { icon: LayoutDashboard, tone: 'blue', group: 'School life', to: '/overview' },
  Students: { icon: Users, tone: 'sky', group: 'People', to: '/students' },
  Teachers: { icon: GraduationCap, tone: 'grape', group: 'People', to: '/teachers' },
  'User accounts': { icon: UserCog, tone: 'blue', group: 'People', to: '/users' },
  'Classes & sections': { icon: School, tone: 'mint', group: 'People', to: '/classes' },
  'My classes': { icon: School, tone: 'mint', group: 'People', to: '/my-classes' },
  Birthdays: { icon: Cake, tone: 'pink', group: 'People', to: '/birthdays' },

  Attendance: { icon: CalendarCheck, tone: 'mint', group: 'Learning', to: '/attendance' },
  'Mark attendance': { icon: CalendarCheck, tone: 'mint', group: 'Learning', to: '/attendance' },
  'My attendance': { icon: CalendarCheck, tone: 'mint', group: 'Learning', to: '/my-attendance' },
  'Child attendance': { icon: CalendarCheck, tone: 'mint', group: 'Learning', to: '/my-attendance' },
  'Exams & subjects': { icon: FileText, tone: 'coral', group: 'Learning', to: '/exams' },
  'Enter marks': { icon: PencilLine, tone: 'sun', group: 'Learning', to: '/marks' },
  'Report cards': { icon: ClipboardList, tone: 'blue', group: 'Learning', to: '/report-cards' },
  'My marks': { icon: Trophy, tone: 'sun', group: 'Learning', to: '/my-marks' },
  'Child marks': { icon: Trophy, tone: 'sun', group: 'Learning', to: '/my-marks' },
  Homework: { icon: NotebookPen, tone: 'grape', group: 'Learning', to: '/homework' },
  Syllabus: { icon: ListChecks, tone: 'sky', group: 'Learning', to: '/syllabus' },
  'Class routine': { icon: Clock3, tone: 'coral', group: 'Learning', to: '/routine' },
  'My timetable': { icon: Clock3, tone: 'coral', group: 'Learning', to: '/routine' },
  'Hall tickets': { icon: Ticket, tone: 'pink', group: 'Learning', to: '/hall-tickets' },

  'Fees & collection': { icon: IndianRupee, tone: 'mint', group: 'Fees and money', to: '/fees' },
  'My fees': { icon: IndianRupee, tone: 'mint', group: 'Fees and money', to: '/my-fees' },
  'Fees & receipts': { icon: Receipt, tone: 'mint', group: 'Fees and money', to: '/my-fees' },
  'Late fees': { icon: AlarmClock, tone: 'coral', group: 'Fees and money', to: '/late-fees' },
  'Expenses & budget': { icon: Wallet, tone: 'sun', group: 'Fees and money', to: '/expenses' },
  Payroll: { icon: Banknote, tone: 'blue', group: 'Fees and money', to: '/payroll' },
  'My salary slips': { icon: ReceiptText, tone: 'blue', group: 'Fees and money', to: '/my-salary' },

  Announcements: { icon: Megaphone, tone: 'coral', group: 'School life', to: '/announcements' },
  'School calendar': { icon: CalendarDays, tone: 'sky', group: 'School life', to: '/calendar' },
  Documents: { icon: FolderOpen, tone: 'sun', group: 'School life', to: '/documents' },
  Certificates: { icon: BadgeCheck, tone: 'grape', group: 'School life', to: '/certificates' },
  'UDISE+ export': { icon: FileSpreadsheet, tone: 'mint', group: 'School life', to: '/udise' },

  'School website': { icon: Globe, tone: 'blue', group: 'Admissions and website', to: '/site-settings' },
  'Admission enquiries': { icon: Inbox, tone: 'pink', group: 'Admissions and website', to: '/enquiries' },
}

export const GROUP_ORDER = ['People', 'Learning', 'Fees and money', 'School life', 'Admissions and website']
export const GROUP_TONE = { People: 'sky', Learning: 'mint', 'Fees and money': 'sun', 'School life': 'coral', 'Admissions and website': 'pink' }
