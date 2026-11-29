import { useI18n } from '../lib/i18n.jsx'

// Shows the language you can switch to
export default function LangToggle({ className = '' }) {
  const { lang, setLang } = useI18n()
  const next = lang === 'en' ? 'te' : 'en'
  return (
    <button type="button" onClick={() => setLang(next)} lang={next}
      aria-label={next === 'te' ? 'Switch to Telugu' : 'Switch to English'}
      className={`border border-line bg-white text-board rounded-full px-3.5 py-1.5 text-sm font-semibold hover:bg-chalk ${className}`}>
      {next === 'te' ? 'తెలుగు' : 'English'}
    </button>
  )
}
