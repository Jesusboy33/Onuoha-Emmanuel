import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MessageCircle, Send } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'
import { useStudio } from '@/context/StudioContext'
import { Magnetic, SealButton, SplitText } from '@/components/UIControls'

export interface InquiryPreset {
  topic: string
  stamp: number
}

interface Props {
  inquiry: InquiryPreset | null
}

const TOPIC_OPTIONS = [
  'Project collaboration',
  'Backend / API role',
  'Web development role',
  'Python / AI role',
  'Android development role',
  'Junior software role',
]

export function Contact({ inquiry }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState(TOPIC_OPTIONS[0])
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [prepared, setPrepared] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedBrief, setCopiedBrief] = useState(false)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const { scrollTo, playSound } = useStudio()

  useEffect(() => {
    if (!inquiry) return
    setTopic('Project collaboration')
    setMessage(`Hi Emmanuel, I came across your portfolio and loved your work on ${inquiry.topic}. I’d like to discuss a project with a similar spirit. `)
    setPrepared(false)
    const timer = window.setTimeout(() => messageRef.current?.focus({ preventScroll: true }), 700)
    return () => window.clearTimeout(timer)
  }, [inquiry])

  const briefText = useMemo(() => {
    return `Hi Emmanuel,\n\n${message || 'I would love to connect about a software opportunity.'}\n\nName: ${name || '—'}\nReply email: ${email || '—'}\nTopic: ${topic}`
  }, [message, name, email, topic])

  const mailtoHref = useMemo(() => {
    const subject = `Portfolio inquiry — ${topic}${name ? ` (${name})` : ''}`
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefText)}`
  }, [topic, name, briefText])

  const whatsappHref = `https://wa.me/2349162869841?text=${encodeURIComponent(`Hi Emmanuel! ${name ? `My name is ${name}. ` : ''}${message || 'I would love to discuss a software project with you.'}`)}`

  const copyText = async (text: string, kind: 'email' | 'brief') => {
    try {
      await navigator.clipboard.writeText(text)
      playSound('success')
      if (kind === 'email') { setCopiedEmail(true); setTimeout(() => setCopiedEmail(false), 2200) }
      else { setCopiedBrief(true); setTimeout(() => setCopiedBrief(false), 2200) }
    } catch {
      window.prompt('Copy to clipboard:', text)
    }
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (name.trim().length < 2) nextErrors.name = 'Please share your name (at least 2 characters).'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = 'Please enter a valid email address.'
    if (message.trim().length < 10) nextErrors.message = 'Tell me a little more—at least 10 characters.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setPrepared(true)
      playSound('success')
    } else {
      playSound('click')
    }
  }

  return (
    <footer id="contact" className="contact-section section-pad" data-theme-section data-surface="contact" data-nav="contact">
      <div className="section-container">
        <div className="contact-top-grid">
          <div className="contact-left">
            <p className="mono-label section-kicker">OPEN CHANNEL · NIGERIA TO ANYWHERE</p>
            <h2 className="contact-title">Let’s make<br /><em>something live.</em></h2>
            <p className="contact-lead">
              Available for junior software engineering roles, freelance collaborations and conversations around backend systems, web products, Python or robotics.
            </p>

            <div className="contact-direct-block">
              <span className="mono-label">PRIMARY EMAIL</span>
              <a href={`mailto:${PROFILE.email}`} className="giant-email underline-grow" data-cursor="Email">
                {PROFILE.email}
              </a>
              <div className="contact-email-actions">
                <button type="button" className="outline-pill-btn" onClick={() => copyText(PROFILE.email, 'email')} aria-live="polite">
                  {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedEmail ? 'Copied to clipboard' : 'Copy email address'}</span>
                </button>
                <a href={`mailto:${PROFILE.secondaryEmail}`} className="secondary-email-link underline-grow" data-cursor="Email">
                  <Mail size={14} /><span>{PROFILE.secondaryEmail}</span>
                </a>
              </div>
            </div>

            <div className="contact-phone-row">
              <a href={PROFILE.phoneHref} className="contact-inline-link underline-grow" data-cursor="Call">{PROFILE.phoneDisplay}</a>
              <span>·</span>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="contact-inline-link underline-grow" data-cursor="WhatsApp">WhatsApp direct</a>
            </div>

            <div className="contact-seal-wrap">
              <SealButton
                tone="gold"
                size="lg"
                text="START A CONVERSATION · BUILD SOMETHING REAL · "
                label="Start a conversation — focus message field"
                onClick={() => { messageRef.current?.focus(); messageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }}
              />
            </div>
          </div>

          <div className="contact-composer-wrap">
            <form className="contact-form" onSubmit={submit} noValidate>
              <div className="composer-heading">
                <span className="mono-label">COMPOSE A NOTE</span>
                <span className="composer-live-dot"><i /> Direct to my inbox</span>
              </div>

              <div className="form-field">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => { setName(e.target.value); if (errors.name) setErrors((p) => ({ ...p, name: '' })) }}
                  placeholder="Ada Lovelace"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && <p className="field-error" id="contact-name-error" role="alert">{errors.name}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Your email</label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: '' })) }}
                  placeholder="you@company.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email && <p className="field-error" id="contact-email-error" role="alert">{errors.email}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-topic">What brings you here?</label>
                <select id="contact-topic" value={topic} onChange={(e) => { setTopic(e.target.value); setPrepared(false) }}>
                  {TOPIC_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Your message</label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => { setMessage(e.target.value); setPrepared(false); if (errors.message) setErrors((p) => ({ ...p, message: '' })) }}
                  placeholder="Tell me about the role, product or idea you have in mind…"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && <p className="field-error" id="contact-message-error" role="alert">{errors.message}</p>}
              </div>

              <button type="submit" className="pill-btn pill-gold submit-inquiry-btn">
                <SplitText>Prepare my message</SplitText>
                <Send size={16} aria-hidden="true" />
              </button>
              <p className="form-privacy-note">Nothing is stored on this website. Your note is formatted for your own email or WhatsApp app.</p>

              {prepared && (
                <motion.div className="prepared-panel" role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="prepared-title"><Check size={18} /><strong>Your note is ready to send.</strong></div>
                  <p>Choose how you’d like to send it:</p>
                  <div className="prepared-actions">
                    <a href={mailtoHref} className="pill-btn pill-light" data-cursor="Mail app"><Mail size={15} /><span>Open email app</span></a>
                    <a href={whatsappHref} target="_blank" rel="noreferrer" className="pill-btn pill-light" data-cursor="WhatsApp"><MessageCircle size={15} /><span>Send via WhatsApp</span></a>
                    <button type="button" className="copy-brief-btn" onClick={() => copyText(briefText, 'brief')}>
                      {copiedBrief ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedBrief ? 'Copied' : 'Copy text'}</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </form>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div className="footer-socials" aria-label="Social and professional profiles">
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="footer-social-link" data-cursor="LinkedIn">
              <Linkedin size={15} /><span>LinkedIn</span><ArrowUpRight size={13} />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="footer-social-link" data-cursor="GitHub">
              <Github size={15} /><span>GitHub</span><ArrowUpRight size={13} />
            </a>
            <a href={PROFILE.orcid} target="_blank" rel="noreferrer" className="footer-social-link" data-cursor="ORCID">
              <span>ORCID</span><ArrowUpRight size={13} />
            </a>
          </div>

          <div className="footer-meta-right">
            <span className="mono-label">© {new Date().getFullYear()} ONUOHA EMMANUEL · ABUJA / ABA, NIGERIA</span>
            <Magnetic>
              <button type="button" className="back-to-top-btn" onClick={() => { playSound('click'); scrollTo(0) }} aria-label="Back to top" data-cursor="Top">
                <ArrowUp size={20} />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </footer>
  )
}
