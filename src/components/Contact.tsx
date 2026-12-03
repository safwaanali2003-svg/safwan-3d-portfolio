import SectionHeading from './SectionHeading'
import AnimatedSection from './AnimatedSection'
import TiltCard from './TiltCard'
import {
  Mail,
  Send,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  Clock,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'

const OFFICIAL_EMAIL = 'safwaanali2003@gmail.com'
const WHATSAPP_URL = 'https://wa.me/916366089574'
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mgakrvan'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const copyEmail = () => {
    navigator.clipboard.writeText(OFFICIAL_EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      })

      if (response.ok) {
        setStatus('success')
        // Clear all form fields after confirmed submission
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        const data = await response.json().catch(() => null)
        if (data && Array.isArray(data.errors) && data.errors.length > 0) {
          const formattedErrors = data.errors
            .map((err: { field?: string; message: string }) =>
              err.field ? `${err.field}: ${err.message}` : err.message
            )
            .join(', ')
          setErrorMessage(formattedErrors)
        } else {
          setErrorMessage(
            'Unable to deliver message through the form service. Please try again or email directly at safwaanali2003@gmail.com.'
          )
        }
        setStatus('error')
      }
    } catch {
      setErrorMessage(
        'Network error. Please check your internet connection or email directly at safwaanali2003@gmail.com.'
      )
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeading
          subtitle="Start A Conversation"
          title="Get In Touch"
        />

        <div className="contact__grid">
          {/* Direct Channels Column */}
          <AnimatedSection className="contact__channels-col">
            <h3 className="contact__col-title">Have a Project in Mind?</h3>
            <p className="contact__intro">
              Let&#39;s discuss your ideas and find the right digital solution for your business.
            </p>

            {/* Primary Featured WhatsApp CTA */}
            <div className="contact__whatsapp-featured">
              <div className="contact__whatsapp-header">
                <div className="contact__whatsapp-icon-box" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="contact__whatsapp-icon"
                  >
                    <path d="M12.03 2C6.51 2 2.03 6.48 2.03 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2zm5.82 14.12c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.44.53-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.08.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.7-.17 1.38z" />
                  </svg>
                </div>
                <div>
                  <span className="contact__whatsapp-badge">Fastest Response</span>
                  <h4 className="contact__whatsapp-label">Instant Chat</h4>
                </div>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn contact__whatsapp-btn"
                aria-label="Chat on WhatsApp"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12.03 2C6.51 2 2.03 6.48 2.03 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2zm5.82 14.12c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.44.53-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.08.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.7-.17 1.38z" />
                </svg>
                <span>Chat on WhatsApp</span>
                <ExternalLink size={16} />
              </a>
            </div>

            {/* Featured Official Email Box */}
            <div className="contact__email-featured">
              <div className="contact__email-header">
                <div className="contact__email-icon-box">
                  <Mail size={22} className="contact__email-icon" />
                </div>
                <div>
                  <span className="contact__email-badge">
                    <ShieldCheck size={12} />
                    Verified Official Contact
                  </span>
                  <h4 className="contact__email-label">Professional Email</h4>
                </div>
              </div>

              <div className="contact__email-display">
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="contact__email-link"
                  title="Click to compose an email"
                >
                  {OFFICIAL_EMAIL}
                </a>
              </div>

              <div className="contact__email-actions">
                <button
                  type="button"
                  className={`btn btn--small contact__email-btn ${copied ? 'contact__email-btn--copied' : ''}`}
                  onClick={copyEmail}
                  aria-label="Copy email address to clipboard"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
                </button>

                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="btn btn--outline btn--small contact__email-btn"
                  aria-label="Open in default email app"
                >
                  <ExternalLink size={15} />
                  <span>Open Mail App</span>
                </a>
              </div>
            </div>

            {/* Availability & Turnaround Notes */}
            <div className="contact__info-cards">
              <div className="contact__info-card">
                <div className="contact__info-icon">
                  <Clock size={18} />
                </div>
                <div>
                  <span className="contact__info-title">Prompt Turnaround</span>
                  <p className="contact__info-desc">
                    Inboxes are monitored regularly. Expect a response within 24 to 48 business hours.
                  </p>
                </div>
              </div>

              <div className="contact__info-card">
                <div className="contact__info-icon">
                  <Sparkles size={18} />
                </div>
                <div>
                  <span className="contact__info-title">Project Collaboration</span>
                  <p className="contact__info-desc">
                    Open for web design, responsive frontend development, and digital marketing consulting.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Message Form */}
          <AnimatedSection delay={150} className="contact__form-col">
            <TiltCard className="contact__card" maxTilt={5} scale={1.01}>
              <div className="contact__card-header">
                <div>
                  <h3 className="contact__card-title">Send A Direct Message</h3>
                  <p className="contact__card-sub">
                    Direct delivery to <strong>{OFFICIAL_EMAIL}</strong>
                  </p>
                </div>
              </div>

              {status === 'success' ? (
                <div className="contact__success">
                  <div className="contact__success-icon">
                    <Check size={32} />
                  </div>
                  <h4>Message Sent Successfully!</h4>
                  <p>
                    Thank you for reaching out. Your message has been sent directly to{' '}
                    <strong>{OFFICIAL_EMAIL}</strong> via Formspree.
                  </p>
                  <p className="contact__success-sub">
                    I have received your inquiry and will review your project details promptly.
                  </p>
                  <button
                    type="button"
                    className="btn btn--outline btn--small"
                    onClick={() => {
                      setStatus('idle')
                      setErrorMessage('')
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact__form" onSubmit={handleSubmit} noValidate>
                  {status === 'error' && (
                    <div className="contact__error" role="alert">
                      <AlertCircle size={18} className="contact__error-icon" />
                      <div>
                        <strong>Submission Issue:</strong> {errorMessage}
                      </div>
                    </div>
                  )}

                  <div className="form-group">
                    <label htmlFor="contact-name">Your Full Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      disabled={status === 'submitting'}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">Your Email Address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="e.g. yourname@gmail.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                      disabled={status === 'submitting'}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-subject">Project Topic / Subject</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="e.g. New Website Project Inquiry"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      required
                      disabled={status === 'submitting'}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">Project Details or Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Tell me about your project vision, timeline, and goals…"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                      disabled={status === 'submitting'}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn--primary btn--full"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 size={18} className="contact__spinner" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        <span>Send Message to Safwan</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </TiltCard>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
