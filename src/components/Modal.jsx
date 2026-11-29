import { useI18n } from '../lib/i18n.jsx'

export default function Modal({ title, onClose, children }) {
  const { t } = useI18n()
  return (
    <div className="fixed inset-0 bg-ink/40 flex items-start justify-center overflow-y-auto p-4 z-20" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-lg mt-10 p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl font-bold">{t(title)}</h2>
          <button onClick={onClose} className="text-muted hover:text-ink rounded-full px-3 py-1 hover:bg-chalk text-sm">{t('Close')}</button>
        </div>
        {children}
      </div>
    </div>
  )
}
