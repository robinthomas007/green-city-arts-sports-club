import { cn } from '@/utils/cn'

/**
 * Conceptual SVG illustration of the club's dream project:
 * a small club building, coconut trees, a playground, volleyball court,
 * cricket practice area and the surrounding Kerala village.
 */
export function VillageScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 480"
      className={cn('h-auto w-full', className)}
      role="img"
      aria-label="Illustration of the dream community club: building, trees, playground, volleyball and cricket area"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Sky */}
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EFF6FF" />
          <stop offset="1" stopColor="#FDFBF5" />
        </linearGradient>
        <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#86EFAC" />
          <stop offset="1" stopColor="#22C55E" />
        </linearGradient>
      </defs>
      <rect width="800" height="480" fill="url(#sky)" />

      {/* Sun */}
      <circle cx="680" cy="90" r="44" fill="#D4A017" opacity="0.85" />

      {/* Distant hills */}
      <path d="M0 300 Q 200 230 400 290 T 800 270 V480 H0 Z" fill="#BBF7D0" />
      {/* Ground */}
      <path d="M0 340 Q 400 300 800 340 V480 H0 Z" fill="url(#grass)" />

      {/* Coconut palms (left) */}
      <Palm x={70} y={340} scale={1.1} />
      <Palm x={140} y={350} scale={0.8} />

      {/* Club building */}
      <g>
        <rect x="300" y="230" width="200" height="120" rx="8" fill="#FFFFFF" stroke="#16A34A" strokeWidth="4" />
        <path d="M288 232 L400 168 L512 232 Z" fill="#16A34A" />
        <rect x="378" y="290" width="44" height="60" rx="4" fill="#16A34A" opacity="0.85" />
        <rect x="322" y="262" width="34" height="30" rx="3" fill="#BBF7D0" />
        <rect x="444" y="262" width="34" height="30" rx="3" fill="#BBF7D0" />
        <rect x="356" y="196" width="88" height="14" rx="4" fill="#D4A017" />
      </g>

      {/* Volleyball court (net) */}
      <g transform="translate(540 322)">
        <line x1="0" y1="0" x2="0" y2="-44" stroke="#A87E10" strokeWidth="3" />
        <line x1="70" y1="0" x2="70" y2="-44" stroke="#A87E10" strokeWidth="3" />
        <rect x="0" y="-44" width="70" height="20" fill="#16A34A" opacity="0.25" />
        <ellipse cx="35" cy="30" rx="40" ry="8" fill="#15803D" opacity="0.3" />
      </g>

      {/* Cricket practice (stumps + bat) */}
      <g transform="translate(150 326)">
        <line x1="0" y1="0" x2="0" y2="-26" stroke="#A87E10" strokeWidth="3" />
        <line x1="8" y1="0" x2="8" y2="-26" stroke="#A87E10" strokeWidth="3" />
        <line x1="16" y1="0" x2="16" y2="-26" stroke="#A87E10" strokeWidth="3" />
        <circle cx="60" cy="-6" r="7" fill="#D4A017" />
      </g>

      {/* Playground swing */}
      <g transform="translate(640 300)">
        <rect x="-2" y="-30" width="4" height="42" fill="#A87E10" />
        <rect x="46" y="-30" width="4" height="42" fill="#A87E10" />
        <line x1="0" y1="-30" x2="50" y2="-30" stroke="#A87E10" strokeWidth="4" />
        <line x1="22" y1="-30" x2="22" y2="-8" stroke="#15803D" strokeWidth="2" />
        <rect x="14" y="-8" width="16" height="4" rx="2" fill="#16A34A" />
      </g>

      {/* Coconut palms (right) */}
      <Palm x={730} y={350} scale={0.95} />
    </svg>
  )
}

/** A single stylised coconut palm. */
function Palm({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 0 C -3 -40 3 -70 0 -90" stroke="#92400E" strokeWidth="6" fill="none" strokeLinecap="round" />
      <g stroke="#16A34A" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M0 -90 C -20 -100 -40 -98 -54 -86" />
        <path d="M0 -90 C 20 -100 40 -98 54 -86" />
        <path d="M0 -90 C -14 -110 -10 -126 6 -134" />
        <path d="M0 -90 C 14 -108 30 -110 44 -104" />
        <path d="M0 -90 C -14 -108 -30 -110 -44 -104" />
      </g>
      <circle cx="-4" cy="-86" r="4" fill="#92400E" />
      <circle cx="5" cy="-84" r="4" fill="#92400E" />
    </g>
  )
}
