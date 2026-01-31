import { useState } from 'react'
import { profile } from '../data/profile'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate({ name, email, message }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Name is required'
  if (!email.trim()) errors.email = 'Email is required'
  else if (!EMAIL_REGEX.test(email)) errors.email = 'Please enter a valid email'
  if (!message.trim()) errors.message = 'Message is required'
  return errors
}

const TOAST_DURATION_MS = 3500

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [showToast, setShowToast] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = validate({ name, email, message })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setShowToast(true)
    setTimeout(() => {
      setShowToast(false)
      setName('')
      setEmail('')
      setMessage('')
      setErrors({})
    }, TOAST_DURATION_MS)
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 py-16 md:py-24"
      aria-labelledby="contact-heading"
    >
      {showToast && (
        <div
          role="alert"
          aria-live="polite"
          className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-lg dark:border-slate-700 dark:bg-slate-800"
        >
          <p className="text-center font-medium text-slate-800 dark:text-slate-100">
            Message has been sent.
          </p>
        </div>
      )}
      <div className="mx-auto max-w-5xl px-6">
        <h2
          id="contact-heading"
          className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Contact
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Get in touch. You can also email me directly:{' '}
          <a
            href={`mailto:${profile.email}`}
            className="font-medium text-slate-800 underline underline-offset-2 hover:text-slate-600 dark:text-slate-200 dark:hover:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 rounded"
            aria-label={`Email ${profile.name} at ${profile.email}`}
          >
            {profile.email}
          </a>
        </p>
        <form
          onSubmit={handleSubmit}
          className="mt-10 max-w-xl space-y-6"
          noValidate
        >
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-slate-500 dark:focus:ring-slate-500"
              autoComplete="name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
            />
            {errors.name && (
              <p id="contact-name-error" className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">
                {errors.name}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-slate-500 dark:focus:ring-slate-500"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
            />
            {errors.email && (
              <p id="contact-email-error" className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">
                {errors.email}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-slate-500 dark:focus:ring-slate-500"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
            />
            {errors.message && (
              <p id="contact-message-error" className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">
                {errors.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-slate-300 dark:focus:ring-offset-slate-950"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  )
}
