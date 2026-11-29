import { FlaskConical, Library, Bus, Trophy, Monitor, ShieldCheck, Laptop, Utensils, Sparkles, Music, Palette, Stethoscope } from 'lucide-react'

const RULES = [
  [/lab|science/i, FlaskConical], [/computer|laptop|digital/i, Laptop], [/library|book|read/i, Library], [/bus|transport|van/i, Bus],
  [/sport|play|game|ground|cricket|coach/i, Trophy], [/smart|class|projector/i, Monitor], [/cctv|camera|safe|secur/i, ShieldCheck],
  [/canteen|food|meal|lunch|kitchen/i, Utensils], [/music|dance|art|drawing|craft/i, Music], [/paint|creative/i, Palette], [/medical|health|clinic|doctor/i, Stethoscope],
]
const TONE = ['bg-board/10 text-board', 'bg-mint/15 text-[#0b7f5a]', 'bg-coral/15 text-[#c93f14]', 'bg-grape/15 text-[#6a3fe0]', 'bg-sun/30 text-[#9a6200]', 'bg-sky/20 text-[#07699d]', 'bg-pink/15 text-[#c42b72]']

export default function FacilityIcon({ text, index = 0 }) {
  const Icon = (RULES.find(([re]) => re.test(text)) || [null, Sparkles])[1]
  return <span className={`size-12 shrink-0 rounded-2xl grid place-items-center ${TONE[index % TONE.length]}`}><Icon size={26} strokeWidth={2.2} aria-hidden="true" /></span>
}
