import { useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, RotateCcw } from 'lucide-react'
import { OPEN_ROLES, SKILLS } from '@/data/portfolio'
import type { RoleKey, SkillNode } from '@/data/portfolio'
import { useStudio } from '@/context/StudioContext'

const RADII = [96, 174, 248]
const CONTACT_SCROLL = '#contact'

export function Craft() {
  const [selectedId, setSelectedId] = useState('python')
  const [activeRole, setActiveRole] = useState<'all' | RoleKey>('all')
  const [magnet, setMagnet] = useState<{ id: string; dx: number; dy: number } | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const { playSound, scrollTo } = useStudio()

  const selectedSkill = SKILLS.find((s) => s.id === selectedId) || SKILLS[0]
  const activeRoleInfo = OPEN_ROLES.find((r) => r.key === activeRole)

  const matchedIds = useMemo(() => {
    if (activeRole === 'all') return new Set(SKILLS.map((s) => s.id))
    return new Set(SKILLS.filter((s) => s.roles.includes(activeRole)).map((s) => s.id))
  }, [activeRole])

  const positions = useMemo(() => {
    return SKILLS.map((skill) => {
      const rad = (skill.angle * Math.PI) / 180
      const r = RADII[skill.ring]
      return { skill, x: 320 + Math.cos(rad) * r, y: 320 + Math.sin(rad) * r }
    })
  }, [])

  const chooseSkill = (skill: SkillNode) => {
    setSelectedId(skill.id)
    playSound('click')
  }

  const chooseRole = (key: RoleKey) => {
    const next = activeRole === key ? 'all' : key
    setActiveRole(next)
    playSound('open')
    if (next !== 'all') {
      const first = SKILLS.find((s) => s.roles.includes(next))
      if (first) setSelectedId(first.id)
    }
  }

  const reset = () => {
    setActiveRole('all')
    setSelectedId('python')
    playSound('click')
  }

  const onNodeMove = (e: React.PointerEvent<SVGGElement>, id: string, baseX: number, baseY: number) => {
    const svg = svgRef.current
    if (!svg) return
    const pt = svg.createSVGPoint()
    pt.x = e.clientX
    pt.y = e.clientY
    const ctm = svg.getScreenCTM()
    if (!ctm) return
    const loc = pt.matrixTransform(ctm.inverse())
    const dx = loc.x - baseX
    const dy = loc.y - baseY
    const dist = Math.hypot(dx, dy) || 1
    const pull = Math.min(8, dist * 0.12)
    setMagnet({ id, dx: (dx / dist) * pull, dy: (dy / dist) * pull })
  }

  return (
    <section id="craft" className="craft-section section-pad" data-theme-section data-surface="gold" data-nav="craft">
      <div className="section-container">
        <div className="craft-header editorial-split-header">
          <div>
            <p className="mono-label section-kicker">CAPABILITY MAP · HONEST PROFESSIONAL LEVELS</p>
            <h2 className="section-title">The craft<br /><em>instrument.</em></h2>
          </div>
          <div>
            <p className="section-lead">
              Touch a node to inspect what I actually know—and how well. Or choose a direction below to light up the skills that support it. Inner rings reflect core strengths; outer rings show applied and growing knowledge.
            </p>
          </div>
        </div>

        <div className="role-selector-bar">
          <div className="role-selector-label">
            <span className="mono-label">DIRECTIONS I’M OPEN TO</span>
            {activeRole !== 'all' && (
              <button type="button" className="reset-instrument-btn" onClick={reset}>
                <RotateCcw size={13} /><span>Reset</span>
              </button>
            )}
          </div>
          <div className="role-pills" role="group" aria-label="Filter skills by target role">
            {OPEN_ROLES.map((role) => (
              <button
                key={role.key}
                type="button"
                className={`role-pill ${activeRole === role.key ? 'is-active' : ''}`}
                aria-pressed={activeRole === role.key}
                onClick={() => chooseRole(role.key)}
                onPointerEnter={() => playSound('hover')}
              >
                {role.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="craft-instrument-grid">
          <div className="constellation-stage">
            <div className="constellation-legend mono-label">
              <span><i className="legend-dot ring-core" /> Core proficiency</span>
              <span><i className="legend-dot ring-applied" /> Applied / junior</span>
              <span><i className="legend-dot ring-exploring" /> Foundational / exploring</span>
            </div>
            <svg ref={svgRef} viewBox="0 0 640 640" className="skill-constellation" role="group" aria-label="Interactive skills constellation">
              <g className="constellation-orbits" fill="none">
                <circle cx="320" cy="320" r={RADII[0]} className="orbit-circle orbit-0" />
                <circle cx="320" cy="320" r={RADII[1]} className="orbit-circle orbit-1" />
                <circle cx="320" cy="320" r={RADII[2]} className="orbit-circle orbit-2" />
                <circle cx="320" cy="320" r="286" className="orbit-circle orbit-dashed" />
              </g>

              {positions.map(({ skill, x, y }) => {
                const isMatch = matchedIds.has(skill.id)
                const isSelected = selectedId === skill.id
                return (
                  <line
                    key={`line-${skill.id}`}
                    x1="320"
                    y1="320"
                    x2={x}
                    y2={y}
                    className={`skill-spoke ${isSelected ? 'is-selected' : ''} ${isMatch ? '' : 'is-dimmed'}`}
                  />
                )
              })}

              <g className="constellation-hub">
                <circle cx="320" cy="320" r="48" className="hub-outer" />
                <circle cx="320" cy="320" r="36" className="hub-inner" />
                <text x="320" y="316" textAnchor="middle" className="hub-title">OE</text>
                <text x="320" y="334" textAnchor="middle" className="hub-sub">STACK</text>
              </g>

              {positions.map(({ skill, x, y }) => {
                const isMatch = matchedIds.has(skill.id)
                const isSelected = selectedId === skill.id
                const offset = magnet?.id === skill.id ? magnet : { dx: 0, dy: 0 }
                return (
                  <g
                    key={skill.id}
                    transform={`translate(${x + offset.dx} ${y + offset.dy})`}
                    className={`skill-node-group ${isSelected ? 'is-selected' : ''} ${isMatch ? '' : 'is-dimmed'}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${skill.name}, ${skill.levelLabel}`}
                    aria-pressed={isSelected}
                    onPointerMove={(e) => onNodeMove(e, skill.id, x, y)}
                    onPointerLeave={() => setMagnet(null)}
                    onClick={() => chooseSkill(skill)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chooseSkill(skill) }
                    }}
                    data-cursor="Inspect"
                  >
                    <circle r="30" fill="transparent" className="skill-hit-circle" />
                    {isSelected && <circle r="26" className="skill-selected-halo" />}
                    <circle r={skill.ring === 0 ? 15 : skill.ring === 1 ? 12 : 10} className={`skill-node-core ring-${skill.ring}`} />
                    <circle r="3" className="skill-node-center" />
                    <text y={skill.ring === 2 ? 27 : 25} textAnchor="middle" className="skill-node-label">{skill.shortName}</text>
                  </g>
                )
              })}
            </svg>
            <div className="skill-mobile-chips" role="group" aria-label="Select a skill">
              {SKILLS.map((skill) => {
                const isMatch = matchedIds.has(skill.id)
                const isSelected = selectedId === skill.id
                return (
                  <button
                    key={`chip-${skill.id}`}
                    type="button"
                    className={`skill-mobile-chip ${isSelected ? 'is-selected' : ''} ${isMatch ? '' : 'is-dimmed'}`}
                    aria-pressed={isSelected}
                    onClick={() => chooseSkill(skill)}
                  >
                    {skill.shortName}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="skill-inspector" aria-live="polite">
            {activeRoleInfo && (
              <motion.div key={activeRoleInfo.key} className="active-role-banner" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                <span className="mono-label">ROLE DIRECTION · {matchedIds.size} MATCHING SKILLS</span>
                <h3>{activeRoleInfo.label}</h3>
                <p>{activeRoleInfo.note}</p>
              </motion.div>
            )}

            <motion.div
              key={selectedSkill.id}
              className="selected-skill-detail"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
            >
              <div className="skill-level-badge">
                <span className={`level-swatch ring-${selectedSkill.ring}`} />
                <span>{selectedSkill.levelLabel}</span>
              </div>
              <h3>{selectedSkill.name}</h3>
              <p className="skill-detail-copy">{selectedSkill.detail}</p>

              <div className="skill-related-roles">
                <span className="mono-label">CONNECTS TO</span>
                <div>
                  {selectedSkill.roles.map((rk) => {
                    const r = OPEN_ROLES.find((item) => item.key === rk)
                    return r ? (
                      <button key={rk} type="button" onClick={() => { setActiveRole(rk); playSound('hover') }} className="mini-role-chip">
                        {r.shortLabel}
                      </button>
                    ) : null
                  })}
                </div>
              </div>
            </motion.div>

            <div className="skill-inspector-foot">
              <button
                type="button"
                className="craft-contact-link underline-grow"
                onClick={() => { playSound('click'); scrollTo(CONTACT_SCROLL) }}
                data-cursor="Connect"
              >
                <span>Put this stack to work</span><ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="cv-proof-strip">
          <div><strong>2</strong><span>Concurrent developer roles</span></div>
          <div><strong>3</strong><span>Proficient languages · Python, JS, SQL</span></div>
          <div><strong>6</strong><span>Documented project builds</span></div>
          <div><strong>BSc</strong><span>Computer Science graduate</span></div>
        </div>
      </div>
    </section>
  )
}
