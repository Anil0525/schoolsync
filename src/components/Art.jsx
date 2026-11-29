// Hand-drawn SVG artwork for the colourful school look. Decorative only, so everything is hidden from screen readers
// except the logo and the main scene, which carry a label.

export function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#2f4bd8" />
      <path d="M8 17 24 9l16 8-16 8z" fill="#ffc23d" />
      <path d="M15 22v8c0 3 4 6 9 6s9-3 9-6v-8l-9 4.5z" fill="#fff" />
      <rect x="38" y="18" width="2.5" height="12" rx="1.2" fill="#ff7a59" />
      <circle cx="39.2" cy="31.5" r="2.6" fill="#ff7a59" />
    </svg>
  )
}

const RAYS = Array.from({ length: 12 }, (_, i) => i * 30)

export function HeroScene({ className = '', fill = false }) {
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio={fill ? 'xMidYMax slice' : 'xMidYMid meet'} className={className} role="img" aria-label="Illustration of a school building, a school bus and trees">
      {/* sun */}
      <g transform="translate(500 82)">
        {RAYS.map((a) => <line key={a} x1="0" y1="-60" x2="0" y2="-76" stroke="#ffc23d" strokeWidth="6" strokeLinecap="round" transform={`rotate(${a})`} />)}
        <circle r="46" fill="#ffc23d" />
        <circle r="46" fill="#ffd978" opacity=".5" cx="-10" cy="-10" />
      </g>
      {/* clouds */}
      <g fill="#fff" className="drift">
        <circle cx="90" cy="86" r="24" /><circle cx="122" cy="76" r="32" /><circle cx="158" cy="90" r="24" /><rect x="90" y="88" width="68" height="26" rx="13" />
      </g>
      <g fill="#fff" opacity=".9">
        <circle cx="330" cy="46" r="14" /><circle cx="350" cy="40" r="19" /><circle cx="374" cy="48" r="14" /><rect x="330" y="46" width="44" height="16" rx="8" />
      </g>
      {/* birds */}
      <g fill="none" stroke="#2f4bd8" strokeWidth="3" strokeLinecap="round">
        <path d="M230 70q8-9 16 0q8-9 16 0" /><path d="M260 98q6-7 12 0q6-7 12 0" />
      </g>
      {/* hills and ground */}
      <path d="M0 318Q130 250 280 306T600 290V400H0z" fill="#9be3bd" />
      <path d="M0 346Q160 300 330 338T600 326V400H0z" fill="#3fc48f" />
      <rect y="372" width="600" height="28" fill="#4b5578" />
      <g stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeDasharray="22 22"><line x1="0" y1="386" x2="600" y2="386" /></g>

      {/* school building */}
      <rect x="110" y="236" width="92" height="104" fill="#ffa87d" />
      <rect x="398" y="236" width="92" height="104" fill="#ffa87d" />
      <rect x="104" y="226" width="104" height="14" rx="5" fill="#2238b0" />
      <rect x="392" y="226" width="104" height="14" rx="5" fill="#2238b0" />
      <rect x="198" y="188" width="204" height="152" fill="#ff7a59" />
      <path d="M186 192 300 116l114 76z" fill="#2f4bd8" />
      <path d="M186 192 300 116l114 76z" fill="none" stroke="#2238b0" strokeWidth="4" strokeLinejoin="round" />
      {/* flag */}
      <line x1="300" y1="116" x2="300" y2="66" stroke="#1c2243" strokeWidth="4" strokeLinecap="round" />
      <path d="M302 68h40l-9 11 9 11h-40z" fill="#f2619c" />
      {/* clock */}
      <circle cx="300" cy="160" r="19" fill="#fff" stroke="#1c2243" strokeWidth="4" />
      <path d="M300 160V148M300 160l9 5" stroke="#1c2243" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      {/* windows */}
      {[222, 332].map((x) => [210, 262].map((y) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="48" height="34" rx="5" fill="#ffe69a" stroke="#fff" strokeWidth="4" />
          <path d={`M${x + 24} ${y}v34M${x} ${y + 17}h48`} stroke="#fff" strokeWidth="3" />
        </g>
      )))}
      {[124, 168].map((x) => <rect key={x} x={x} y="262" width="26" height="34" rx="4" fill="#ffe69a" stroke="#fff" strokeWidth="3.5" />)}
      {[412, 456].map((x) => <rect key={x} x={x} y="262" width="26" height="34" rx="4" fill="#ffe69a" stroke="#fff" strokeWidth="3.5" />)}
      {/* door and steps */}
      <path d="M276 340v-52q0-16 24-16t24 16v52z" fill="#2238b0" />
      <path d="M300 272v68" stroke="#4b66f0" strokeWidth="3" />
      <rect x="262" y="338" width="76" height="10" rx="3" fill="#efe7d6" />
      <rect x="252" y="346" width="96" height="10" rx="3" fill="#e3dac4" />

      {/* trees */}
      <g>
        <rect x="52" y="272" width="12" height="70" rx="5" fill="#a9703f" />
        <circle cx="58" cy="262" r="40" fill="#1fb384" /><circle cx="36" cy="282" r="26" fill="#17a276" /><circle cx="82" cy="284" r="26" fill="#2ec895" />
        <rect x="540" y="282" width="10" height="60" rx="5" fill="#a9703f" />
        <circle cx="545" cy="270" r="34" fill="#17a276" /><circle cx="564" cy="288" r="22" fill="#1fb384" />
      </g>

      {/* kids */}
      <g>
        <circle cx="232" cy="318" r="9" fill="#f6c9a3" /><rect x="224" y="327" width="16" height="22" rx="6" fill="#8a5cf6" /><rect x="238" y="330" width="7" height="14" rx="3" fill="#ffc23d" />
        <circle cx="258" cy="322" r="8" fill="#c98f63" /><rect x="251" y="330" width="14" height="19" rx="6" fill="#38b6f5" /><rect x="249" y="333" width="6" height="12" rx="3" fill="#f2619c" />
      </g>

      {/* school bus */}
      <g transform="translate(378 306)">
        <rect width="172" height="62" rx="14" fill="#ffc23d" />
        <rect x="0" y="36" width="172" height="8" fill="#1c2243" opacity=".85" />
        {[12, 48, 84, 120].map((x) => <rect key={x} x={x} y="10" width="28" height="22" rx="5" fill="#d7f1ff" stroke="#fff" strokeWidth="3" />)}
        <rect x="150" y="10" width="14" height="30" rx="4" fill="#d7f1ff" />
        <circle cx="168" cy="50" r="4" fill="#fff6c9" />
        <circle cx="42" cy="64" r="15" fill="#1c2243" /><circle cx="42" cy="64" r="6" fill="#dbe2f5" />
        <circle cx="130" cy="64" r="15" fill="#1c2243" /><circle cx="130" cy="64" r="6" fill="#dbe2f5" />
        <text x="60" y="30" fontFamily="sans-serif" fontSize="0" />
      </g>
    </svg>
  )
}

// Floating shapes for the coloured page banners (pencil, book, stars, ring)
export function BannerArt({ className = '' }) {
  return (
    <svg viewBox="0 0 360 150" className={className} aria-hidden="true">
      <g transform="rotate(-28 80 80)">
        <rect x="40" y="68" width="120" height="22" rx="4" fill="#ffc23d" />
        <rect x="40" y="68" width="120" height="7" fill="#ffd978" />
        <path d="M160 68l30 11-30 11z" fill="#f6c9a3" />
        <path d="M178 74l12 5-12 5z" fill="#1c2243" />
        <rect x="30" y="68" width="14" height="22" rx="3" fill="#f2619c" />
      </g>
      <g transform="translate(205 22)">
        <path d="M0 18q30-12 60 0v64q-30-12-60 0z" fill="#fff" opacity=".95" />
        <path d="M60 18q30-12 60 0v64q-30-12-60 0z" fill="#d7f1ff" />
        <path d="M60 18v64" stroke="#2f4bd8" strokeWidth="3" />
        <path d="M12 38h36M12 52h36M72 38h36M72 52h36" stroke="#2f4bd8" strokeWidth="3" strokeLinecap="round" opacity=".5" />
      </g>
      <path d="M318 20l6 14 15 1-11 10 4 15-14-8-14 8 4-15-11-10 15-1z" fill="#ffc23d" />
      <path d="M170 18l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#fff" opacity=".9" />
      <circle cx="330" cy="112" r="14" fill="none" stroke="#fff" strokeWidth="5" opacity=".8" />
      <circle cx="40" cy="26" r="7" fill="#ff7a59" /><circle cx="270" cy="128" r="6" fill="#1fb384" />
      <path d="M120 126q10-12 20 0t20 0t20 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" />
    </svg>
  )
}
