import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { useI18n } from '../lib/i18n.jsx'
import AppHeader from './AppHeader.jsx'
import { BannerArt } from './Art.jsx'

// Every inner page: header, a coloured banner with the page title, then the page content
export default function Layout({ title, children }) {
  const { t } = useI18n()
  return (
    <div className="min-h-screen">
      <AppHeader />
      <div className="bg-gradient-to-r from-board to-grape text-white relative overflow-hidden">
        <BannerArt className="absolute right-0 top-1/2 -translate-y-1/2 h-36 w-auto hidden md:block opacity-95" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-8 relative">
          <Link to="/" className="inline-flex items-center gap-1 text-sm bg-white/20 hover:bg-white/30 rounded-full pl-2 pr-3.5 py-1">
            <ChevronLeft size={16} aria-hidden="true" />{t('Back to dashboard')}
          </Link>
          <h1 className="font-display text-3xl md:text-4xl font-bold mt-2 leading-tight">{t(title)}</h1>
        </div>
      </div>
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-8">{children}</main>
    </div>
  )
}
