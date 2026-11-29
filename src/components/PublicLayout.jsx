import { Link, NavLink } from 'react-router-dom'
import { Phone, MapPin, Mail, LogIn } from 'lucide-react'
import { useI18n } from '../lib/i18n.jsx'
import { usePublicSite } from '../lib/site.js'
import LangToggle from './LangToggle.jsx'
import { Logo, BannerArt } from './Art.jsx'

const navCls = ({ isActive }) => `rounded-full px-4 py-1.5 text-sm font-medium ${isActive ? 'bg-board text-white' : 'text-ink hover:bg-chalk'}`

// Title band used on the About and Admissions pages
export function PublicBanner({ title }) {
  return (
    <div className="bg-gradient-to-r from-board to-grape text-white relative overflow-hidden">
      <BannerArt className="absolute right-0 top-1/2 -translate-y-1/2 h-32 w-auto hidden md:block" />
      <div className="max-w-5xl mx-auto px-5 py-9 md:py-12 relative"><h1 className="font-display text-4xl md:text-5xl font-extrabold">{title}</h1></div>
    </div>
  )
}

export default function PublicLayout({ children }) {
  const { t } = useI18n()
  const { site, loading, error } = usePublicSite()
  const tel = site?.phone ? `tel:${site.phone.replace(/[^+\d]/g, '')}` : null
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-line sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-5 py-2.5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link to="/school" className="flex items-center gap-2.5 mr-auto min-w-0">
            <Logo />
            <span className="font-display text-xl font-extrabold text-board leading-tight">{site?.name || 'School'}</span>
          </Link>
          <nav className="flex gap-1" aria-label={t('Main')}>
            <NavLink to="/school" end className={navCls}>{t('Home')}</NavLink>
            <NavLink to="/school/about" className={navCls}>{t('About')}</NavLink>
            <NavLink to="/school/admissions" className={navCls}>{t('Admissions')}</NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <LangToggle />
            <Link to="/login" className="flex items-center gap-1.5 text-sm font-medium text-board border border-board rounded-full px-3.5 py-1.5 hover:bg-board/10">
              <LogIn size={16} aria-hidden="true" />{t('Staff and parent login')}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {loading && <p className="max-w-5xl mx-auto p-8 text-muted">{t('Loading…')}</p>}
        {!loading && error && <p className="max-w-5xl mx-auto p-8 text-mark">{error}</p>}
        {!loading && !error && !site && (
          <div className="max-w-5xl mx-auto p-8">
            <h1 className="font-display text-3xl font-bold">{t('This website is not published yet.')}</h1>
            <p className="text-muted mt-2">{t('The school admin can publish it from Website settings after signing in.')}</p>
          </div>
        )}
        {site && children(site)}
      </main>

      {site && (
        <footer className="bg-[#1c2243] text-white/85">
          <div className="max-w-5xl mx-auto px-5 py-8 grid sm:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="font-display text-2xl font-bold text-white">{site.name}</p>
              {site.tagline && <p className="mt-1 text-white/70">{site.tagline}</p>}
            </div>
            <ul className="space-y-2">
              {site.address && <li className="flex gap-2"><MapPin size={18} className="shrink-0 text-sun" aria-hidden="true" />{site.address}</li>}
              {tel && <li className="flex gap-2"><Phone size={18} className="shrink-0 text-sun" aria-hidden="true" /><a href={tel} className="underline underline-offset-4">{site.phone}</a></li>}
              {site.email && <li className="flex gap-2"><Mail size={18} className="shrink-0 text-sun" aria-hidden="true" /><a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a></li>}
            </ul>
          </div>
        </footer>
      )}
    </div>
  )
}
