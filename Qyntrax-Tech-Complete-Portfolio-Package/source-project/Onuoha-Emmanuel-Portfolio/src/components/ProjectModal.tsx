import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Github, X } from 'lucide-react'
import { PROJECTS } from '@/data/portfolio'
import type { Project } from '@/data/portfolio'
import { useStudio } from '@/context/StudioContext'
import { ProjectArtwork } from '@/components/ProjectArtwork'

interface Props {
  project: Project | null
  onClose: () => void
  onSelect: (project: Project) => void
  onDiscuss: (project: Project) => void
}

export function ProjectModal({ project, onClose, onSelect, onDiscuss }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [copied, setCopied] = useState(false)
  const { lenisRef, playSound } = useStudio()
  const isOpen = Boolean(project)
  const projectIdRef = useRef(project?.id)
  const onSelectRef = useRef(onSelect)
  useEffect(() => {
    projectIdRef.current = project?.id
    onSelectRef.current = onSelect
  }, [project, onSelect])

  useEffect(() => {
    if (!isOpen) return
    const previousFocus = document.activeElement as HTMLElement | null
    lenisRef.current?.stop()
    document.documentElement.classList.add('modal-open')
    const timer = window.setTimeout(() => closeRef.current?.focus(), 40)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]'))
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
      if (e.key === 'ArrowRight' && !(e.target instanceof HTMLInputElement)) {
        const idx = PROJECTS.findIndex((p) => p.id === projectIdRef.current)
        if (idx >= 0) onSelectRef.current(PROJECTS[(idx + 1) % PROJECTS.length])
      }
      if (e.key === 'ArrowLeft' && !(e.target instanceof HTMLInputElement)) {
        const idx = PROJECTS.findIndex((p) => p.id === projectIdRef.current)
        if (idx >= 0) onSelectRef.current(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('modal-open')
      lenisRef.current?.start()
      previousFocus?.focus?.()
    }
  }, [isOpen, onClose, lenisRef])

  useEffect(() => { setCopied(false) }, [project?.id])

  const copyRepo = useCallback(async () => {
    if (!project) return
    try {
      await navigator.clipboard.writeText(project.repoUrl)
      setCopied(true)
      playSound('success')
      setTimeout(() => setCopied(false), 2400)
    } catch {
      window.prompt('Copy this repository URL:', project.repoUrl)
    }
  }, [project, playSound])

  const step = (dir: 1 | -1) => {
    if (!project) return
    const idx = PROJECTS.findIndex((p) => p.id === project.id)
    onSelect(PROJECTS[(idx + dir + PROJECTS.length) % PROJECTS.length])
    playSound('click')
  }

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="case-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-modal-title"
            className="case-modal-panel"
            initial={{ y: 54, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 36, opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="case-modal-topbar">
              <span className="mono-label">CASE FILE · {project.categoryLabel.toUpperCase()}</span>
              <div className="case-modal-controls">
                <button type="button" className="modal-nav-btn" onClick={() => step(-1)} aria-label="Previous project">
                  <ArrowLeft size={17} />
                </button>
                <button type="button" className="modal-nav-btn" onClick={() => step(1)} aria-label="Next project">
                  <ArrowRight size={17} />
                </button>
                <button ref={closeRef} type="button" className="close-btn" onClick={onClose} aria-label="Close case study" data-cursor="Close">
                  <X size={22} />
                </button>
              </div>
            </div>

            <motion.div
              key={project.id}
              data-lenis-prevent
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24 }}
              className="case-modal-scroll"
            >
              <div className="case-art-band" style={{ backgroundColor: project.surface }}>
                <ProjectArtwork projectId={project.id} />
              </div>

              <div className="case-content-grid">
                <div className="case-main-copy">
                  <p className="mono-label case-subtitle">{project.subtitle}</p>
                  <h2 id="case-modal-title">{project.title}</h2>
                  <p className="case-lead">{project.summary}</p>

                  <div className="case-divider" />
                  <h3 className="case-section-label">The brief</h3>
                  <p>{project.brief}</p>

                  <h3 className="case-section-label">What I did</h3>
                  <ul className="case-bullets">
                    {project.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                </div>

                <aside className="case-aside">
                  <div className="case-meta-block">
                    <span className="mono-label">FOCUS</span>
                    <p>{project.focus}</p>
                  </div>
                  <div className="case-meta-block">
                    <span className="mono-label">CRAFT & STACK</span>
                    <div className="tag-cloud">
                      {project.stack.map((s) => <span key={s} className="tag-item">{s}</span>)}
                    </div>
                  </div>
                  <div className="case-meta-block">
                    <span className="mono-label">REPOSITORY</span>
                    <p className="repo-note">{project.repoNote}</p>
                    <div className="case-repo-actions">
                      <a href={project.repoUrl} target="_blank" rel="noreferrer" className="pill-btn pill-wine" data-cursor="GitHub">
                        <Github size={15} />
                        <span>{project.repoStatus === 'public' ? 'Open on GitHub' : 'Repository URL'}</span>
                        <ArrowUpRight size={14} />
                      </a>
                      <button type="button" className="copy-brief-btn" onClick={copyRepo} aria-live="polite">
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copied ? 'Copied link' : 'Copy link'}</span>
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="discuss-project-btn underline-grow"
                    onClick={() => onDiscuss(project)}
                    data-cursor="Discuss"
                  >
                    <span>Discuss a project like this</span>
                    <ArrowUpRight size={18} />
                  </button>
                </aside>
              </div>
            </motion.div>

            <div className="case-modal-footer">
              <span className="mono-label">USE ← → ARROW KEYS OR CONTROLS TO BROWSE</span>
              <span className="mono-label">{String(PROJECTS.findIndex((p) => p.id === project.id) + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
