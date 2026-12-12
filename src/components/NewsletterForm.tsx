'use client'

import { useState } from 'react'
import Link from 'next/link'
import { getDictionary } from '@/lib/dictionary'
import type { Locale } from '@/lib/i18n'

type Status = 'idle' | 'loading' | 'success' | 'already' | 'error' | 'invalid_email' | 'consent_required'

// The site is a static export on GitHub Pages, so the browser talks to
// Supabase directly. The publishable key is public by design: row-level
// security on newsletter_subscribers only allows anonymous INSERTs, so it
// can't be used to read, change or delete subscribers.
const SUPABASE_URL = 'https://ubehfckmknwexwsciexx.supabase.co'
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_q2NUyGKivimApRM_mQoR2w_K4ol0g1V'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function NewsletterForm({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim().toLowerCase()
    const consent = (form.elements.namedItem('consent') as HTMLInputElement).checked

    if (!consent) {
      setStatus('consent_required')
      return
    }

    if (!EMAIL_RE.test(email) || email.length > 254) {
      setStatus('invalid_email')
      return
    }

    setStatus('loading')
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/newsletter_subscribers`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          'content-type': 'application/json',
          prefer: 'return=minimal',
        },
        body: JSON.stringify({ email, locale, source: 'website' }),
      })
      if (res.status === 201) {
        setStatus('success')
        form.reset()
      } else if (res.status === 409) {
        // Postgres unique_violation: this address is already subscribed.
        setStatus('already')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const message =
    status === 'success'
      ? t.subscribeSuccess
      : status === 'already'
        ? t.subscribeAlready
        : status === 'error'
          ? t.subscribeError
          : status === 'invalid_email'
            ? t.subscribeInvalidEmail
            : status === 'consent_required'
              ? t.subscribeConsentRequired
              : null

  const done = status === 'success' || status === 'already'

  // Laid out like the original Horse naturally footer form: e-mail field,
  // consent box, full-width white "S'abonner" button.
  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email" className="sr-only">
        {t.newsletterLabel}
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        required
        disabled={done || status === 'loading'}
        placeholder={t.emailPlaceholder}
        className="w-full border border-ink/20 bg-white px-2 py-1.5 text-sm text-ink outline-none focus:border-brand-darker disabled:opacity-70"
      />
      {!done ? (
        <label className="flex items-start gap-2 text-xs font-bold text-white cursor-pointer">
          <input name="consent" type="checkbox" required className="mt-0.5 accent-brand-darker" />
          <span>
            {t.newsletterConsent}{' '}
            <Link href={`/${locale}/privacy-policy`} className="underline hover:text-brand-darker">
              {t.privacyPolicy}
            </Link>
          </span>
        </label>
      ) : null}
      <button
        type="submit"
        disabled={done || status === 'loading'}
        className="w-full border border-ink/20 bg-white py-1.5 text-lg uppercase text-ink transition-colors hover:bg-brand-light disabled:opacity-70"
      >
        {status === 'loading' ? t.subscribing : t.subscribe}
      </button>
      {message ? (
        <p className={`text-sm font-bold ${done ? 'text-white' : 'text-brand-darker'}`} role="status">
          {message}
        </p>
      ) : null}
    </form>
  )
}
