import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { EXPERIENCE } from '@/data/portfolio'
import { useStudio } from '@/context/StudioContext'
import { SealButton } from '@/components/UIControls'

function useNigeriaTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => {
      setTime(new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Lagos',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date()))
    }
    update()
    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [])
  return time
}

function tenureLabel() {
  const start = new Date('2023-10-01T00:00:00')
  const now = new Date()
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth())
  months = Math.max(1, months)
  const years = Math.floor(months / 12)
  const rem = months % 12
  return years > 0 ? `${years} yr${years > 1 ? 's' : ''}${rem ? ` ${rem} mo${rem > 1 ? 's' : ''}` : ''}` : `${rem} mos`
}

export function Journey() {
  const time = useNigeriaTime()
  const { scrollTo, playSound } = useStudio()

  return (
    <section id="journey" className="journey-section section-pad" data-theme-section data-surface="burgundy" data-nav="journey">
      <div className="section-container">
        <div className="journey-header editorial-split-header">
          <div>
            <p className="mono-label section-kicker">IN PRACTICE · PROFESSIONAL JOURNEY</p>
            <h2 className="section-title">Two teams.<br /><em>One momentum.</em></h2>
          </div>
          <div className="journey-header-side">
            <p className="section-lead">
              Since late 2023, I have been learning in production—shipping website features, building backend services and working directly with teams around real business needs.
            </p>
            <div className="journey-live-stats">
              <div><strong>{tenureLabel()}</strong><span>Backend journey since Oct 2023</span></div>
              <div><strong>{time || 'WAT'}</strong><span>Local time in Nigeria · UTC+1</span></div>
            </div>
          </div>
        </div>

        <div className="journey-stack">
          {EXPERIENCE.map((job, index) => (
            <motion.article
              key={job.company}
              className={`experience-dossier dossier-${index}`}
              style={{ '--stack-index': index } as React.CSSProperties}
              initial={{ opacity: 0, y: 34, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
            >
              <div className="dossier-topline">
                <span className="mono-label">ROLE 0{index + 1} · {job.location.toUpperCase()}</span>
                <span className="dossier-period">{job.period}</span>
              </div>

              <div className="dossier-title-row">
                <div>
                  <h3>{job.role}</h3>
                  <p className="dossier-scope">{job.scope}</p>
                </div>
                <p className="dossier-company">{job.company}</p>
              </div>

              <div className="dossier-body">
                <p className="dossier-summary">{job.summary}</p>
                <ul className="dossier-bullets">
                  {job.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>

              <div className="dossier-tags">
                {job.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </motion.article>
          ))}

          <motion.article
            className="experience-dossier dossier-education"
            style={{ '--stack-index': 2 } as React.CSSProperties}
            initial={{ opacity: 0, y: 34, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="dossier-topline">
              <span className="mono-label">ACADEMIC FOUNDATION · ABUJA, NIGERIA</span>
              <GraduationCap size={28} strokeWidth={1.3} aria-hidden="true" />
            </div>
            <div className="dossier-title-row">
              <div>
                <h3>BSc Computer Science</h3>
                <p className="dossier-scope">Graduate · Class of 2026</p>
              </div>
              <p className="dossier-company">Veritas University, Bwari, Abuja — Nigeria</p>
            </div>
            <div className="dossier-body">
              <p className="dossier-summary">Building academic depth alongside hands-on engineering—connecting algorithms and software theory to real products and team workflows.</p>
              <div className="coursework-list">
                {['Data Structures & Algorithms', 'Object-Oriented Programming', 'Database Systems', 'Operating Systems', 'Software Engineering', 'Web Development'].map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
            <div className="education-cta-row">
              <p>Interests beyond coursework: robotics, artificial intelligence and real-world problem solving.</p>
              <button type="button" className="text-arrow-btn" onClick={() => { playSound('click'); scrollTo('#craft') }} data-cursor="Explore">
                <span>Explore the skill instrument</span><ArrowUpRight size={18} />
              </button>
            </div>
          </motion.article>
        </div>

        <div className="journey-seal-row">
          <SealButton
            tone="light"
            size="sm"
            text="INTERACTIVE CRAFT · EXPLORE STACK · TOUCH NODES · "
            onClick={() => scrollTo('#craft')}
          />
          <p className="mono-label">CURIOUS BY NATURE · METHODICAL BY PRACTICE</p>
        </div>
      </div>
    </section>
  )
}
