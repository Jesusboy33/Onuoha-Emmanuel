import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Hand, LayoutList, Shapes } from 'lucide-react'
import { PROJECTS, PUBLIC_REPOS } from '@/data/portfolio'
import type { Project, ProjectCategory } from '@/data/portfolio'
import { useStudio } from '@/context/StudioContext'
import { ProjectArtwork } from '@/components/ProjectArtwork'
import { ProjectModal } from '@/components/ProjectModal'
import { Magnetic } from '@/components/UIControls'

const SLOTS = [
  { left: '2%', top: '4%', width: '30.5%' },
  { left: '34.8%', top: '0%', width: '30%' },
  { left: '67.2%', top: '5%', width: '30.2%' },
  { left: '4%', top: '51%', width: '30%' },
  { left: '35.2%', top: '48%', width: '30.2%' },
  { left: '67.5%', top: '53%', width: '29.5%' },
]

const FILTERS: { key: 'all' | ProjectCategory; label: string }[] = [
  { key: 'all', label: 'All work' },
  { key: 'web', label: 'Web & interfaces' },
  { key: 'systems', label: 'Systems & APIs' },
  { key: 'ai', label: 'AI prototype' },
]

interface CardProps {
  project: Project
  slot: number
  isDesktop: boolean
  boardRef: React.RefObject<HTMLDivElement | null>
  onOpen: (project: Project) => void
}

function StudioCard({ project, slot, isDesktop, boardRef, onOpen }: CardProps) {
  const [z, setZ] = useState(2)
  const topZRef = useRef(10)
  const draggedRef = useRef(false)
  const { motionEnabled, playSound } = useStudio()
  const rotation = project.rotation * (slot % 2 === 0 ? 1 : -1)
  const pos = SLOTS[slot % SLOTS.length]

  return (
    <motion.article
      layout
      className={`studio-card ${isDesktop ? 'is-floating' : ''}`}
      style={isDesktop ? { left: pos.left, top: pos.top, width: pos.width, zIndex: z } : { zIndex: z }}
      initial={{ opacity: 0, scale: 0.94, y: 24, rotate: rotation }}
      whileInView={{ opacity: 1, scale: 1, y: 0, rotate: isDesktop && motionEnabled ? rotation : 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: motionEnabled ? 0.45 : 0, delay: slot * 0.045 }}
      drag={isDesktop}
      dragConstraints={boardRef}
      dragElastic={0.12}
      dragMomentum
      onDragStart={() => { draggedRef.current = true; setZ(++topZRef.current); playSound('click') }}
      onDragEnd={() => { window.setTimeout(() => { draggedRef.current = false }, 90) }}
      onPointerDown={() => setZ(++topZRef.current)}
      whileHover={isDesktop && motionEnabled ? { rotate: 0, y: -8, scale: 1.025 } : { scale: 1.01 }}
      whileDrag={{ rotate: 0, scale: 1.05 }}
      whileTap={{ scale: 0.985 }}
      data-cursor={isDesktop ? 'Drag · Open' : 'Open case'}
    >
      <button
        type="button"
        className="studio-card-button"
        onClick={() => {
          if (draggedRef.current) return
          playSound('open')
          onOpen(project)
        }}
        aria-label={`Open case study for ${project.title}`}
      >
        <div className="studio-card-topline">
          <span className="mono-label">{project.categoryLabel}</span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </div>
        <div className="studio-art-wrap">
          <ProjectArtwork projectId={project.id} interactive={false} />
        </div>
        <div className="studio-card-copy">
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <div className="studio-card-meta">
            <span className="mono-label">{project.repoStatus === 'public' ? 'PUBLIC GITHUB REPO' : 'CASE STUDY'}</span>
            <span className="card-open-pill">Open case</span>
          </div>
        </div>
      </button>
    </motion.article>
  )
}

export function Work({ onDiscuss }: { onDiscuss: (project: Project) => void }) {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all')
  const [view, setView] = useState<'studio' | 'index'>('studio')
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 960)
  const [selected, setSelected] = useState<Project | null>(null)
  const [previewId, setPreviewId] = useState(PROJECTS[0].id)
  const boardRef = useRef<HTMLDivElement>(null)
  const { playSound } = useStudio()

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 960px)')
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const filtered = useMemo(
    () => filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter)),
    [filter],
  )
  const previewProject = filtered.find((p) => p.id === previewId) || filtered[0] || PROJECTS[0]

  const closeModal = useMemo(() => () => setSelected(null), [])
  const selectModal = useMemo(() => (p: Project) => setSelected(p), [])

  return (
    <section id="work" className="work-section section-pad" data-theme-section data-surface="light" data-nav="work">
      <div className="section-container">
        <div className="work-header editorial-split-header">
          <div>
            <p className="mono-label section-kicker">SELECTED ARCHIVE · 2023 — PRESENT</p>
            <h2 className="section-title">Things made<br /><em>to be used.</em></h2>
          </div>
          <div className="work-header-side">
            <p className="section-lead">
              Six projects spanning property interfaces, cooperative systems, student AI and production company software. Pick one up, drag it around, or open its case file.
            </p>
            <div className="work-instruction">
              <Hand size={16} aria-hidden="true" />
              <span>Cards are physical here — drag them on desktop, tap to open anywhere.</span>
            </div>
          </div>
        </div>

        <div className="work-toolbar" aria-label="Project controls">
          <div className="filter-group" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`filter-btn ${filter === f.key ? 'is-active' : ''}`}
                aria-pressed={filter === f.key}
                onClick={() => { setFilter(f.key); playSound('hover') }}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="view-toggle" role="group" aria-label="Project display mode">
            <button type="button" className={view === 'studio' ? 'is-active' : ''} onClick={() => { setView('studio'); playSound('click') }} aria-pressed={view === 'studio'}>
              <Shapes size={15} /><span>Studio table</span>
            </button>
            <button type="button" className={view === 'index' ? 'is-active' : ''} onClick={() => { setView('index'); playSound('click') }} aria-pressed={view === 'index'}>
              <LayoutList size={15} /><span>Index</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === 'studio' ? (
            <motion.div
              key={`studio-${filter}`}
              ref={boardRef}
              className={`studio-board ${!isDesktop ? 'is-grid' : ''}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {filtered.map((project, i) => (
                <StudioCard
                  key={project.id}
                  project={project}
                  slot={i}
                  isDesktop={isDesktop}
                  boardRef={boardRef}
                  onOpen={setSelected}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`index-${filter}`}
              className="work-index-layout"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="work-index-list">
                {filtered.map((project) => (
                  <button
                    type="button"
                    key={project.id}
                    className="index-row"
                    onPointerEnter={() => setPreviewId(project.id)}
                    onFocus={() => setPreviewId(project.id)}
                    onClick={() => { playSound('open'); setSelected(project) }}
                    data-cursor="Open case"
                  >
                    <div className="index-row-thumb">
                      <ProjectArtwork projectId={project.id} interactive={false} />
                    </div>
                    <div className="index-row-main">
                      <span className="mono-label">{project.categoryLabel}</span>
                      <h3>{project.title}</h3>
                    </div>
                    <span className="index-row-arrow" aria-hidden="true"><ArrowUpRight size={24} /></span>
                  </button>
                ))}
              </div>
              <div className="index-preview-panel">
                <div className="index-preview-art" key={previewProject.id}>
                  <ProjectArtwork projectId={previewProject.id} />
                </div>
                <div className="index-preview-copy">
                  <p className="mono-label">LIVE PREVIEW · {previewProject.categoryLabel.toUpperCase()}</p>
                  <h3>{previewProject.title}</h3>
                  <p>{previewProject.summary}</p>
                  <Magnetic>
                    <button type="button" className="pill-btn pill-wine" onClick={() => setSelected(previewProject)}>
                      <span>Open case study</span><ArrowUpRight size={16} />
                    </button>
                  </Magnetic>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="public-github-block">
          <div className="public-github-head">
            <span className="mono-label">VERIFIED PUBLIC GITHUB · @JESUSBOY33</span>
            <a href="https://github.com/Jesusboy33" target="_blank" rel="noreferrer" className="underline-grow public-github-profile">
              <span>View full GitHub profile</span><ArrowUpRight size={15} />
            </a>
          </div>
          <div className="public-repo-grid">
            {PUBLIC_REPOS.map((repo) => (
              <a key={repo.name} href={repo.url} target="_blank" rel="noreferrer" className="public-repo-item" data-cursor="GitHub ↗">
                <div className="repo-item-top"><span className="mono-label">{repo.language}</span><ArrowUpRight size={16} /></div>
                <h3>{repo.name}</h3>
                <p>{repo.description}</p>
              </a>
            ))}
          </div>
          <p className="repo-visibility-note">Repository links from your CV are preserved above; repositories not listed here are currently private or unlisted on GitHub.</p>
        </div>
      </div>

      <ProjectModal project={selected} onClose={closeModal} onSelect={selectModal} onDiscuss={onDiscuss} />
    </section>
  )
}
