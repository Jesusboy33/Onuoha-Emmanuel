import { useId, useState } from 'react'
import portraitUrl from '@/assets/portrait.jpg'

interface Props {
  projectId: string
  interactive?: boolean
}

export function ProjectArtwork({ projectId, interactive = true }: Props) {
  const uid = useId().replace(/:/g, '')
  const [point, setPoint] = useState({ x: 0, y: 0 })
  const [awake, setAwake] = useState(false)

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return
    const rect = e.currentTarget.getBoundingClientRect()
    setPoint({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    })
  }

  const common = {
    onPointerMove: onMove,
    onPointerLeave: () => { setPoint({ x: 0, y: 0 }); setAwake(false) },
    onPointerEnter: () => setAwake(true),
    onClick: () => setAwake((v) => !v),
    className: `artwork-scene artwork-${projectId} ${awake ? 'is-awake' : ''}`,
    'aria-hidden': true as const,
  }

  if (projectId === 'luxlet-homes') {
    return (
      <div {...common}>
        <svg viewBox="0 0 640 420" role="presentation">
          <defs>
            <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f3dfd2" />
              <stop offset="100%" stopColor="#d79b7e" />
            </linearGradient>
          </defs>
          <rect width="640" height="420" fill={`url(#sky-${uid})`} />
          <g style={{ transform: `translate(${point.x * -12}px, ${point.y * -8}px)` }} className="art-transition">
            <circle cx="470" cy="112" r="66" fill="#751545" opacity="0.88" />
            <circle cx="470" cy="112" r="82" fill="none" stroke="#751545" strokeOpacity="0.35" strokeDasharray="3 7" />
          </g>
          <g style={{ transform: `translate(${point.x * 12}px, ${point.y * 8}px)` }} className="art-transition">
            <path d="M65 420V185C65 105 130 48 205 48s140 57 140 137v235Z" fill="#f5eee7" stroke="#4c102c" strokeWidth="2" />
            <path d="M112 420V198c0-52 41-94 93-94s93 42 93 94v222Z" fill="#751545" />
            <path d="M137 420V213c0-38 31-68 68-68s68 30 68 68v207Z" fill="#2a0d1c" />
            <rect x="365" y="168" width="205" height="252" fill="#8b2d4d" stroke="#4c102c" strokeWidth="2" />
            {[0, 1, 2, 3].map((row) => [0, 1, 2].map((col) => (
              <rect key={`${row}-${col}`} x={386 + col * 59} y={190 + row * 52} width="39" height="32" rx="19" fill={((awake ? 1 : 0) + row + col) % 3 === 0 ? '#cfc481' : '#f3dfd2'} opacity="0.92" />
            )))}
            <path d="M52 355H590M40 376H600M26 397H615" stroke="#4c102c" strokeWidth="1.2" opacity="0.5" />
            <path d="M20 68H116V20M620 350h-62v48" fill="none" stroke="#751545" strokeWidth="1.5" />
            <text x="30" y="54" fontFamily="monospace" fontSize="12" fill="#4c102c">LUXLET / RESIDENCES</text>
          </g>
        </svg>
      </div>
    )
  }

  if (projectId === 'farming-dao') {
    const nodes = [[320, 206], [210, 150], [435, 140], [190, 270], [450, 272], [318, 92], [318, 320]]
    return (
      <div {...common}>
        <svg viewBox="0 0 640 420" role="presentation">
          <rect width="640" height="420" fill="#e7e5d5" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ellipse key={i} cx="320" cy="216" rx={78 + i * 42} ry={36 + i * 24} fill="none" stroke="#6d744b" strokeOpacity={0.25 - i * 0.025} strokeWidth="1.4" transform={`rotate(${-12 + i * 3} 320 210)`} />
          ))}
          <g style={{ transform: `translate(${point.x * 8}px, ${point.y * 8}px)` }} className="art-transition">
            {nodes.slice(1).map((n, i) => (
              <line key={i} x1="320" y1="206" x2={n[0]} y2={n[1]} stroke="#4c102c" strokeWidth={awake ? 2.2 : 1.2} strokeDasharray={i % 2 ? '4 5' : undefined} opacity="0.7" />
            ))}
            <line x1="210" y1="150" x2="190" y2="270" stroke="#4c102c" opacity="0.35" />
            <line x1="435" y1="140" x2="450" y2="272" stroke="#4c102c" opacity="0.35" />
            {nodes.map((n, i) => (
              <g key={i} transform={`translate(${n[0]} ${n[1]})`}>
                <circle r={i === 0 ? 34 : 21} fill={i === 0 ? '#751545' : i % 2 ? '#6d744b' : '#cfc481'} stroke="#f6f2e8" strokeWidth="3" className={awake ? 'node-breathe' : ''} style={{ animationDelay: `${i * 0.12}s` }} />
                <circle r={i === 0 ? 10 : 5} fill="#f5efe7" />
              </g>
            ))}
            <rect x="36" y="28" width="170" height="30" rx="15" fill="#2f3524" />
            <text x="52" y="48" fontFamily="monospace" fontSize="12" fill="#e7e5d5">DAO · CONSENSUS ACTIVE</text>
            <text x="468" y="386" fontFamily="serif" fontStyle="italic" fontSize="22" fill="#4c102c">Common ground</text>
          </g>
        </svg>
      </div>
    )
  }

  if (projectId === 'smart-student-ai') {
    const dots = [[120, 100], [225, 66], [330, 122], [460, 78], [520, 185], [420, 230], [280, 212], [145, 245], [95, 340], [245, 326], [390, 345], [535, 318]]
    return (
      <div {...common}>
        <svg viewBox="0 0 640 420" role="presentation">
          <rect width="640" height="420" fill="#241426" />
          <g opacity="0.18" stroke="#cfc481">
            {Array.from({ length: 11 }).map((_, i) => <line key={`v${i}`} x1={i * 64} y1="0" x2={i * 64} y2="420" />)}
            {Array.from({ length: 7 }).map((_, i) => <line key={`h${i}`} x1="0" y1={i * 64} x2="640" y2={i * 64} />)}
          </g>
          <g style={{ transform: `translate(${point.x * 10}px, ${point.y * 8}px)` }} className="art-transition">
            {dots.map((d, i) => dots.slice(i + 1).filter((_, j) => (i + j) % 3 === 0).map((n, j) => (
              <line key={`${i}-${j}`} x1={d[0]} y1={d[1]} x2={n[0]} y2={n[1]} stroke="#cfc481" strokeOpacity={awake ? 0.6 : 0.28} strokeWidth="1.2" />
            )))}
            {dots.map((d, i) => (
              <circle key={i} cx={d[0]} cy={d[1]} r={i % 4 === 0 ? 7 : 4} fill={i % 3 === 0 ? '#cfc481' : '#d98ba7'} opacity={awake ? 1 : 0.78} />
            ))}
          </g>
          <g style={{ transform: `translate(${point.x * -16}px, ${point.y * -10}px)` }} className="art-transition">
            <rect x="145" y="118" width="352" height="184" rx="16" fill="#f4eee7" stroke="#cfc481" strokeWidth="1.5" />
            <circle cx="174" cy="145" r="5" fill="#751545" />
            <circle cx="191" cy="145" r="5" fill="#cfc481" />
            <text x="174" y="186" fontFamily="monospace" fontSize="12" fill="#751545">study_assistant.py</text>
            <rect x="174" y="204" width={awake ? 248 : 182} height="9" rx="4.5" fill="#3a1830" className="art-bar-transition" />
            <rect x="174" y="224" width="272" height="8" rx="4" fill="#b9a6b3" />
            <rect x="174" y="241" width="208" height="8" rx="4" fill="#b9a6b3" />
            <rect x="174" y="264" width={awake ? 142 : 92} height="20" rx="10" fill="#751545" className="art-bar-transition" />
            <circle cx="505" cy="290" r="38" fill="#751545" stroke="#cfc481" strokeWidth="3" />
            <path d="M494 290l8 8 16-18" fill="none" stroke="#f4eee7" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    )
  }

  if (projectId === 'emmanuel-portfolio') {
    return (
      <div {...common}>
        <svg viewBox="0 0 640 420" role="presentation">
          <defs>
            <clipPath id={`clip-${uid}`}><rect x="196" y="104" width="136" height="176" rx="68" /></clipPath>
          </defs>
          <rect width="640" height="420" fill="#ece6df" />
          <circle cx={120 + point.x * 20} cy={90 + point.y * 16} r="90" fill="#cfc481" opacity="0.35" />
          <g style={{ transform: `translate(${point.x * 10}px, ${point.y * 8}px)` }} className="art-transition">
            <rect x="82" y="50" width="476" height="320" rx="10" fill="#fbf9f5" stroke="#4c102c" strokeWidth="1.6" />
            <line x1="82" y1="86" x2="558" y2="86" stroke="#4c102c" strokeOpacity="0.4" />
            <circle cx="106" cy="68" r="4" fill="#751545" /><circle cx="120" cy="68" r="4" fill="#cfc481" />
            <text x="486" y="73" fontFamily="monospace" fontSize="10" fill="#4c102c">PORTFOLIO</text>
            <image href={portraitUrl} x="196" y="100" width="136" height="190" preserveAspectRatio="xMidYMid slice" clipPath={`url(#clip-${uid})`} />
            <text x="108" y="138" fontFamily="serif" fontSize="34" fill="#4c102c">ONUOHA</text>
            <text x="350" y="245" fontFamily="serif" fontStyle="italic" fontSize="32" fill="#751545">Emmanuel</text>
            <rect x="108" y="174" width="68" height="3" fill="#751545" />
            <rect x="362" y="266" width="138" height="6" fill="#4c102c" opacity="0.55" />
            <rect x="362" y="280" width="96" height="6" fill="#4c102c" opacity="0.3" />
            <rect x="108" y="314" width={awake ? 180 : 116} height="22" rx="11" fill="#751545" className="art-bar-transition" />
            <circle cx="500" cy="324" r="15" fill="#cfc481" />
          </g>
        </svg>
      </div>
    )
  }

  if (projectId === 'marsh') {
    return (
      <div {...common}>
        <svg viewBox="0 0 640 420" role="presentation">
          <rect width="640" height="420" fill="#f0ded3" />
          <path d="M40 95H600M40 175H600M40 255H600M40 335H600" stroke="#751545" strokeOpacity="0.1" />
          <g style={{ transform: `translate(${point.x * 12}px, ${point.y * 6}px)` }} className="art-transition">
            <path d="M124 118H312V192H492M124 236H228V310H492M312 118V310" fill="none" stroke="#751545" strokeWidth="3" strokeDasharray={awake ? '6 4' : undefined} />
            <rect x="58" y="80" width="136" height="74" rx="8" fill="#751545" />
            <text x="78" y="112" fontFamily="monospace" fontSize="11" fill="#f4e9df">MARSH · CORE</text>
            <text x="78" y="136" fontFamily="serif" fontSize="22" fill="#cfc481">Interface</text>
            <rect x="246" y="80" width="132" height="74" rx="8" fill="#fbf6ef" stroke="#751545" strokeWidth="1.5" />
            <text x="265" y="112" fontFamily="monospace" fontSize="11" fill="#751545">SERVICE 01</text>
            <rect x="265" y="128" width="74" height="6" fill="#cfc481" />
            <rect x="428" y="152" width="136" height="80" rx="8" fill="#4c102c" />
            <circle cx="450" cy="176" r="5" fill="#cfc481" />
            <text x="464" y="180" fontFamily="monospace" fontSize="11" fill="#f4e9df">API ONLINE</text>
            <rect x="450" y="198" width="86" height="6" fill="#e7b5a0" />
            <rect x="58" y="204" width="132" height="66" rx="8" fill="#c97659" />
            <text x="76" y="243" fontFamily="serif" fontSize="20" fill="#2b0e1b">UI Systems</text>
            <rect x="162" y="282" width="130" height="58" rx="8" fill="#cfc481" />
            <text x="182" y="318" fontFamily="monospace" fontSize="11" fill="#3c1326">BRANCH · COMMIT</text>
            <rect x="428" y="282" width="136" height="58" rx="8" fill="#fbf6ef" stroke="#751545" />
            <text x="446" y="317" fontFamily="serif" fontSize="20" fill="#751545">Reliability</text>
          </g>
        </svg>
      </div>
    )
  }

  // BuildersPool — isometric blocks assembling a community
  return (
    <div {...common}>
      <svg viewBox="0 0 640 420" role="presentation">
        <rect width="640" height="420" fill="#281a30" />
        <g stroke="#cfc481" strokeOpacity="0.12" transform="skewY(-20)">
          {Array.from({ length: 20 }).map((_, i) => <line key={i} x1={i * 40 - 100} y1="120" x2={i * 40 - 100} y2="560" />)}
          {Array.from({ length: 14 }).map((_, i) => <line key={`h${i}`} x1="-100" y1={i * 32 + 160} x2="800" y2={i * 32 + 160} />)}
        </g>
        <g style={{ transform: `translate(${point.x * 14}px, ${point.y * 10}px)` }} className="art-transition">
          {[
            { x: 200, y: 236, lift: 0, c1: '#cfc481', c2: '#b6a460', c3: '#8d7c42' },
            { x: 292, y: 282, lift: awake ? -16 : 0, c1: '#eeeae5', c2: '#cfc7bf', c3: '#a89e96' },
            { x: 292, y: 190, lift: awake ? -24 : 0, c1: '#b86c8e', c2: '#96506f', c3: '#6f3450' },
            { x: 384, y: 236, lift: awake ? -10 : 0, c1: '#9c4d6d', c2: '#7d3552', c3: '#5c1e38' },
            { x: 108, y: 282, lift: 0, c1: '#d9cda0', c2: '#bcae7d', c3: '#95865a' },
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.x} ${b.y + b.lift})`} className="art-transition">
              <polygon points="0,0 48,-26 96,0 48,26" fill={b.c1} />
              <polygon points="0,0 48,26 48,82 0,56" fill={b.c2} />
              <polygon points="48,26 96,0 96,56 48,82" fill={b.c3} />
            </g>
          ))}
          <circle cx="320" cy="78" r="30" fill="#751545" stroke="#cfc481" strokeWidth="2" />
          <circle cx="374" cy="62" r="19" fill="#cfc481" />
          <circle cx="270" cy="64" r="21" fill="#eeeae5" />
          <text x="44" y="54" fontFamily="monospace" fontSize="12" fill="#cfc481">BUILDERSPOOL / CONNECT</text>
          <path d="M270 94L306 178M374 80L394 208M320 108L320 178" stroke="#cfc481" strokeOpacity="0.65" strokeDasharray="3 5" />
        </g>
      </svg>
    </div>
  )
}
