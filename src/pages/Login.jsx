import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.jsx'
import { isConfigured } from '../lib/supabaseClient'
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from '../lib/demo.js'
import { useI18n } from '../lib/i18n.jsx'
import LangToggle from '../components/LangToggle.jsx'
import { Logo, HeroScene } from '../components/Art.jsx'

export default function Login() {
  const { session, signIn } = useAuth()
  const { t } = useI18n()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (session) return <Navigate to="/" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    const { error } = await signIn(email, password)
    setBusy(false)
    if (error) setError(error.message)
    else navigate('/')
  }

  const chip = ['border-board text-board hover:bg-board/10', 'border-mint text-[#0b7f5a] hover:bg-mint/10', 'border-coral text-[#c93f14] hover:bg-coral/10', 'border-grape text-[#6a3fe0] hover:bg-grape/10', 'border-pink text-[#c42b72] hover:bg-pink/10']

  return (
    <main className="relative min-h-screen grid lg:grid-cols-2">
      <div className="absolute top-4 right-4 z-10"><LangToggle /></div>
      <section className="bg-gradient-to-br from-board via-[#4a55e6] to-grape text-white p-8 md:p-14 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center gap-3">
          <span className="bg-white rounded-2xl p-1.5 shadow-md"><Logo size={40} /></span>
          <h1 className="font-display text-3xl md:text-4xl font-extrabold">SchoolSync</h1>
        </div>
        <div className="my-8">
          <p className="font-display text-2xl md:text-3xl font-bold max-w-md leading-snug">
            {t('Attendance, marks, fees and UDISE+ data in one place, so staff spend their time teaching.')}
          </p>
          <Link to="/school" className="inline-block mt-6 bg-sun text-ink font-semibold rounded-full px-5 py-2.5 hover:brightness-95">{t('Visit the school website')}</Link>
        </div>
        <HeroScene className="w-[calc(100%+4rem)] md:w-[calc(100%+7rem)] max-w-none -mx-8 md:-mx-14 -mb-8 md:-mb-14 h-auto" />
      </section>

      <section className="p-6 sm:p-10 md:p-16 flex items-center justify-center">
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-5 bg-white border border-line rounded-3xl shadow-sm p-6 sm:p-8">
          <h2 className="font-display text-3xl font-bold">{t('Sign in')}</h2>

          {!isConfigured && (
            <p className="border border-mark text-mark rounded-xl p-3 text-sm">
              Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file and restart.
            </p>
          )}

          <label className="block">
            <span className="text-sm text-muted">{t('Email')}</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full border border-line rounded-xl px-3 py-2.5 bg-white" />
          </label>

          <label className="block">
            <span className="text-sm text-muted">{t('Password')}</span>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full border border-line rounded-xl px-3 py-2.5 bg-white" />
          </label>

          {error && <p className="text-mark text-sm">{error}</p>}

          <button disabled={busy}
            className="w-full bg-board hover:bg-board-dark text-white rounded-xl py-3 font-semibold disabled:opacity-60">
            {busy ? t('Signing in…') : t('Sign in')}
          </button>

          <div className="pt-5 border-t border-line">
            <p className="text-sm text-muted mb-3">{t('Just looking around? Sign in with a demo account.')}</p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((d, i) => (
                <button type="button" key={d.email} disabled={busy}
                  onClick={async () => {
                    setError(''); setBusy(true)
                    const { error } = await signIn(d.email, DEMO_PASSWORD)
                    setBusy(false)
                    if (error) setError(`Demo ${d.label} account is not set up yet.`)
                    else navigate('/')
                  }}
                  className={`border-2 rounded-xl py-2 text-sm font-medium disabled:opacity-60 ${chip[i % chip.length]} ${d.wide ? 'col-span-2' : ''}`}>
                  {t(d.label)}
                </button>
              ))}
            </div>
          </div>
        </form>
      </section>
    </main>
  )
}
