import { Link } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { useAuth } from '../hooks/useAuth.jsx'
import { useI18n } from '../lib/i18n.jsx'
import LangToggle from './LangToggle.jsx'
import { Logo } from './Art.jsx'

export default function AppHeader() {
  const { profile, signOut } = useAuth()
  const { t } = useI18n()
  const name = profile?.full_name || t('User')
  return (
    <header className="bg-white border-b border-line sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2.5 mr-auto min-w-0">
          <Logo />
          <span className="font-display text-xl font-extrabold text-board leading-none">SchoolSync</span>
        </Link>
        <LangToggle />
        <div className="flex items-center gap-2.5 min-w-0">
          <span aria-hidden="true" className="size-9 shrink-0 rounded-full bg-sun text-ink font-display font-bold grid place-items-center">{name.trim().charAt(0).toUpperCase()}</span>
          <span className="hidden sm:block leading-tight min-w-0">
            <span className="block text-sm font-semibold truncate max-w-40">{name}</span>
            {profile?.role && <span className="block text-xs text-muted">{t(profile.role)}</span>}
          </span>
        </div>
        <button onClick={signOut} className="flex items-center gap-1.5 text-sm text-muted hover:text-ink rounded-full px-3 py-2 hover:bg-chalk" aria-label={t('Sign out')}>
          <LogOut size={18} aria-hidden="true" /><span className="hidden sm:inline">{t('Sign out')}</span>
        </button>
      </div>
    </header>
  )
}
