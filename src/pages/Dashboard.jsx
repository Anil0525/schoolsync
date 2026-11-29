import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.jsx'
import { useI18n } from '../lib/i18n.jsx'
import AppHeader from '../components/AppHeader.jsx'
import { HeroScene } from '../components/Art.jsx'
import { META, TONES, BAR, GROUP_ORDER, GROUP_TONE } from '../lib/moduleMeta.js'

const MODULES = {
  admin: ['Overview', 'Students', 'Teachers', 'User accounts', 'Classes & sections', 'Attendance', 'Exams & subjects', 'Enter marks', 'Report cards', 'Fees & collection', 'Announcements', 'Homework', 'UDISE+ export', 'School calendar', 'Class routine', 'Syllabus', 'Birthdays', 'Hall tickets', 'Certificates', 'Documents', 'Late fees', 'Expenses & budget', 'Payroll', 'School website', 'Admission enquiries'],
  principal: ['Overview', 'Announcements', 'Homework', 'School calendar', 'Birthdays', 'Hall tickets', 'Certificates', 'Documents', 'Late fees', 'Expenses & budget', 'Payroll', 'Admission enquiries', 'School website', 'My salary slips'],
  teacher: ['My classes', 'Mark attendance', 'Enter marks', 'Report cards', 'Announcements', 'Homework', 'My timetable', 'Syllabus', 'School calendar', 'Birthdays', 'Hall tickets', 'Documents', 'My salary slips'],
  accountant: ['Fees & collection', 'Late fees', 'Expenses & budget', 'Payroll', 'Announcements', 'School calendar', 'Documents', 'My salary slips'],
  student: ['My attendance', 'My marks', 'My fees', 'Homework', 'Announcements', 'Class routine', 'Syllabus', 'School calendar', 'Hall tickets', 'Documents'],
  parent: ['Child attendance', 'Child marks', 'Fees & receipts', 'Homework', 'Announcements', 'Class routine', 'Syllabus', 'School calendar', 'Hall tickets', 'Documents'],
}

export default function Dashboard() {
  const { profile } = useAuth()
  const { t, lang } = useI18n()
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const first = (profile?.full_name || '').trim().split(/\s+/)[0]
  const today = new Date().toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
  const mods = (MODULES[profile?.role] || []).filter((m) => META[m])
  const groups = GROUP_ORDER.map((g) => [g, mods.filter((m) => META[m].group === g)]).filter(([, list]) => list.length > 0)

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-8">
        {!profile ? (
          <div className="bg-white border border-mark rounded-2xl p-5">
            <h2 className="font-semibold text-mark">{t('No profile found for this account')}</h2>
            <p className="text-sm mt-1 text-muted">
              Add a row for this user in the ss_profiles table (see docs/PROGRESS.md, "First admin"), then refresh.
            </p>
          </div>
        ) : (
          <>
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-board via-[#4a55e6] to-grape text-white">
              <div className="p-6 md:p-10 md:pr-[46%] relative z-[1]">
                <p className="text-white/80 text-sm">{today}</p>
                <h1 className="font-display text-3xl md:text-5xl font-extrabold leading-tight mt-1">{t(greeting)}{first ? `, ${first}` : ''}</h1>
                <p className="mt-2 text-lg text-white/90">{profile.ss_schools?.name || t('Your school')}</p>
                <p className="mt-1 text-white/75 text-sm">{t('Pick a module below to get started.')}</p>
              </div>
              <HeroScene fill className="hidden md:block absolute right-0 bottom-0 h-full w-[48%]" />
            </section>

            <div className="mt-10 space-y-10">
              {groups.map(([g, list]) => (
                <section key={g} aria-labelledby={`g-${g}`}>
                  <h2 id={`g-${g}`} className="font-display text-2xl font-bold flex items-center gap-2.5">
                    <span aria-hidden="true" className={`h-6 w-1.5 rounded-full ${BAR[GROUP_TONE[g]]}`} />{t(g)}
                  </h2>
                  <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                    {list.map((m) => {
                      const { icon: Icon, tone, to } = META[m]
                      return (
                        <li key={m}>
                          <Link to={to} className="group h-full flex flex-col gap-3 bg-white border border-line rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-board/40 transition">
                            <span className={`size-12 rounded-2xl grid place-items-center ${TONES[tone]}`}><Icon size={26} strokeWidth={2.2} aria-hidden="true" /></span>
                            <span className="font-semibold leading-snug">{t(m)}</span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </section>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
