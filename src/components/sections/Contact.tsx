import { useState, type FormEvent } from 'react'
import { useReveal, revealClass } from '../../hooks/useReveal.ts'
import { personal } from '../../data/personal.ts'
import { submitContactForm } from '../../lib/contact.ts'

interface FormState {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {}
  if (!form.name.trim()) errors.name = 'Name is required.'
  if (!form.email.trim()) errors.email = 'Email is required.'
  else if (!EMAIL_RE.test(form.email)) errors.email = 'Enter a valid email address.'
  if (!form.message.trim()) errors.message = 'Message is required.'
  else if (form.message.trim().length < 10) errors.message = 'Message should be at least 10 characters.'
  return errors
}

export default function Contact() {
  const [ebRef, ebInView] = useReveal<HTMLDivElement>()
  const [copyRef, copyInView] = useReveal<HTMLDivElement>()
  const [formRef, formInView] = useReveal<HTMLFormElement>()

  const [values, setValues] = useState<FormState>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<{ tone: 'idle' | 'success' | 'error'; message: string }>({
    tone: 'idle',
    message: '',
  })
  const [sending, setSending] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const validation = validate(values)
    setErrors(validation)
    if (Object.keys(validation).length > 0) return

    setSending(true)
    setStatus({ tone: 'idle', message: '' })
    const result = await submitContactForm(values)
    setSending(false)

    if (result.ok) {
      setStatus({ tone: 'success', message: 'Thanks, your message is on its way.' })
      setValues({ name: '', email: '', message: '' })
    } else {
      setStatus({ tone: 'error', message: result.error ?? 'Something went wrong.' })
    }
  }

  return (
    <section id="contact" className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div ref={ebRef} className={`eb ${revealClass(ebInView)}`}>
          Contact
        </div>
        <div className="cg">
          <div ref={copyRef} className={revealClass(copyInView)}>
            <h2 className="big df">
              Let's build something <em>useful.</em>
            </h2>
            <p className="sub" style={{ fontSize: 19, marginTop: 32 }}>
              Interested in AI engineering, backend development, automation, or building intelligent applications?
              I'd be happy to connect.
            </p>
            <a className="mail df" href={`mailto:${personal.email}`}>
              {personal.email}
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
            <div className="soc">
              <a className="btn btn-ghost" href={personal.github} target="_blank" rel="noopener">
                GitHub
              </a>
              <a className="btn btn-ghost" href={personal.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
            </div>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} noValidate className={`card form ${revealClass(formInView)}`}>
            <div className="fld">
              <label htmlFor="f-name">Name</label>
              <input
                id="f-name"
                type="text"
                placeholder="Jane Doe"
                value={values.name}
                onChange={(e) => setValues({ ...values, name: e.target.value })}
              />
              {errors.name && <p className="err">{errors.name}</p>}
            </div>
            <div className="fld">
              <label htmlFor="f-email">Email</label>
              <input
                id="f-email"
                type="email"
                placeholder="you@company.com"
                value={values.email}
                onChange={(e) => setValues({ ...values, email: e.target.value })}
              />
              {errors.email && <p className="err">{errors.email}</p>}
            </div>
            <div className="fld">
              <label htmlFor="f-msg">Message</label>
              <textarea
                id="f-msg"
                placeholder="Tell me a little about your project or idea…"
                value={values.message}
                onChange={(e) => setValues({ ...values, message: e.target.value })}
              />
              {errors.message && <p className="err">{errors.message}</p>}
            </div>
            <button className="btn btn-pri" type="submit" disabled={sending}>
              {sending ? 'Sending…' : 'Send message'}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            {status.message && (
              <p role="status" aria-live="polite" className={status.tone === 'error' ? 'status-err' : 'status-ok'}>
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
