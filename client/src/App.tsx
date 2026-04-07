import { useState, type FormEvent } from 'react'

function scrollToForm() {
  document.getElementById('early-access')?.scrollIntoView({ behavior: 'smooth' })
}

export default function App() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setMessage('')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), name: name.trim() || undefined }),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) {
        setStatus('error')
        setMessage(data.error || 'Something went wrong. Please try again.')
        return
      }
      setStatus('success')
      setMessage("Thanks \u2014 we'll be in touch.")
      setEmail('')
      setName('')
    } catch {
      setStatus('error')
      setMessage('Could not reach the server. Try again in a moment.')
    }
  }

  return (
    <div className="min-h-svh bg-paper text-ink">
      {/* ── Header ── */}
      <header className="border-b border-rule-light">
        <div className="mx-auto flex max-w-[960px] items-center justify-between px-6 py-5 sm:px-8">
          <span className="font-[family-name:var(--font-heading)] text-[1.125rem] font-semibold tracking-[-0.01em] text-ink">
            Quorum
          </span>
          <button
            type="button"
            onClick={scrollToForm}
            className="border border-rule bg-transparent px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Request early access
          </button>
        </div>
      </header>

      <main>
        {/* ── Hero ── */}
        <section className="mx-auto max-w-[680px] px-6 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24">
          <h1 className="font-[family-name:var(--font-heading)] text-[2rem] font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[2.75rem] md:text-[3.25rem]">
            Compliance software for Canadian political campaigns.
          </h1>
          <p className="mt-8 font-[family-name:var(--font-heading)] text-[1.15rem] font-semibold leading-[1.55] text-ink sm:text-[1.35rem] md:text-[1.45rem]">
            Real-time contribution checks, Elections Canada returns, and an audit-ready evidence file. Built for the financial agents who carry the liability.
          </p>
          <div className="mt-10">
            <button
              type="button"
              onClick={scrollToForm}
              className="bg-maple px-6 py-3 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-maple-hover"
            >
              Request early access
            </button>
          </div>
        </section>

        {/* ── Accent rule — one of two uses of maple ── */}
        <div className="mx-auto max-w-[680px] px-6 sm:px-8">
          <div className="h-[2px] w-16 bg-maple" />
        </div>

        {/* ── The Problem ── */}
        <section className="mx-auto max-w-[680px] px-6 pt-16 pb-20 sm:px-8 sm:pt-20 sm:pb-24">
          <h2 className="font-[family-name:var(--font-heading)] text-[1.625rem] font-bold leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2rem]">
            Spreadsheets aren&apos;t a compliance strategy.
          </h2>
          <div className="mt-8 space-y-6 text-[1rem] leading-[1.7] text-ink-secondary sm:text-[1.0625rem]">
            <p>
              The financial agent role is a volunteer position with professional-grade liability. Most campaigns run out of a chaotic mix of spreadsheets and paper receipts.
            </p>
            <p>
              Errors aren&apos;t caught until the post-election return is filed. By then, the violation is already on the public record with the Commissioner of Canada Elections.
            </p>
            <p>
              The stakes are real: candidate disqualification, personal fines, and agent burnout. Quorum moves compliance from the end of the race to the point of intake.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[960px] px-6 sm:px-8">
          <div className="border-t border-rule-light" />
        </div>

        {/* ── Product ── */}
        <section className="mx-auto max-w-[960px] px-6 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-0 md:grid-cols-3">
            {/* Intake */}
            <div className="border-b border-rule-light py-8 md:border-b-0 md:border-r md:py-0 md:pr-10">
              <span className="text-[0.8125rem] font-medium tracking-wide text-ink-tertiary">01</span>
              <h3 className="mt-3 font-[family-name:var(--font-heading)] text-[1.25rem] font-semibold leading-[1.25] text-ink">
                Intake
              </h3>
              <p className="mt-4 text-[0.9375rem] leading-[1.7] text-ink-secondary">
                Real-time donor eligibility and limit checks against latest Elections Canada rules. Stop over-contributions before they happen.
              </p>
            </div>
            {/* Reporting */}
            <div className="border-b border-rule-light py-8 md:border-b-0 md:border-r md:py-0 md:px-10">
              <span className="text-[0.8125rem] font-medium tracking-wide text-ink-tertiary">02</span>
              <h3 className="mt-3 font-[family-name:var(--font-heading)] text-[1.25rem] font-semibold leading-[1.25] text-ink">
                Reporting
              </h3>
              <p className="mt-4 text-[0.9375rem] leading-[1.7] text-ink-secondary">
                One-click generation of the EC 2050 financial return. No more 48-hour marathons before filing deadlines.
              </p>
            </div>
            {/* Audit-Ready */}
            <div className="py-8 md:py-0 md:pl-10">
              <span className="text-[0.8125rem] font-medium tracking-wide text-ink-tertiary">03</span>
              <h3 className="mt-3 font-[family-name:var(--font-heading)] text-[1.25rem] font-semibold leading-[1.25] text-ink">
                Audit-Ready
              </h3>
              <p className="mt-4 text-[0.9375rem] leading-[1.7] text-ink-secondary">
                An automated evidence file. Every transaction is backed by a digital paper trail, organized exactly how an auditor expects to see it.
              </p>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[960px] px-6 sm:px-8">
          <div className="border-t border-rule-light" />
        </div>

        {/* ── Who It's For ── */}
        <section className="mx-auto max-w-[680px] px-6 py-20 sm:px-8 sm:py-24">
          <h2 className="font-[family-name:var(--font-heading)] text-[1.625rem] font-bold leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2rem]">
            Who it&apos;s for
          </h2>
          <p className="mt-6 text-[1rem] leading-[1.7] text-ink-secondary sm:text-[1.0625rem]">
            Purpose-built for financial agents and official agents of federal candidates, EDA&apos;s, and nomination contestants. Currently onboarding Ontario Liberal riding associations for the upcoming cycle.
          </p>
        </section>

        {/* ── Founder Note ── */}
        <section className="bg-paper-warm">
          <div className="mx-auto max-w-[740px] px-6 py-20 sm:px-8 sm:py-28">
            <div className="mb-10 flex items-center gap-5">
              <div className="flex h-12 w-12 items-center justify-center border border-rule font-[family-name:var(--font-heading)] text-[1.125rem] font-semibold text-ink">
                AC
              </div>
              <div className="h-px flex-1 bg-rule-light" />
            </div>
            <blockquote>
              <p className="font-[family-name:var(--font-heading)] text-[1.25rem] font-normal italic leading-[1.65] text-ink sm:text-[1.4375rem] md:text-[1.5625rem]">
                &ldquo;I spent the start of 2026 inside KPMG&apos;s audit practice and left to build this. As a CJPAC alum active in the Liberal youth network, I&apos;ve seen how the administrative burden of compliance sidelines good people. We&apos;re fixing that.&rdquo;
              </p>
              <footer className="mt-8">
                <p className="text-[0.9375rem] font-semibold text-ink">Adam Cote</p>
                <p className="mt-0.5 text-[0.8125rem] text-ink-tertiary">Founder, Quorum</p>
              </footer>
            </blockquote>
          </div>
        </section>

        {/* ── Early Access ── */}
        <section id="early-access" className="border-t border-rule-light">
          <div className="mx-auto max-w-[440px] px-6 py-20 sm:px-8 sm:py-28">
            <h2 className="font-[family-name:var(--font-heading)] text-[1.625rem] font-bold leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2rem]">
              Request early access
            </h2>
            <p className="mt-4 text-[0.9375rem] leading-[1.6] text-ink-secondary">
              Leave your email and we&apos;ll reach out when spots open.
            </p>
            <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-3">
              <label htmlFor="name" className="sr-only">Name (optional)</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Name (optional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-rule bg-white px-4 py-3 text-[0.9375rem] text-ink placeholder:text-ink-tertiary focus:border-ink focus:outline-none"
              />
              <label htmlFor="email" className="sr-only">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-rule bg-white px-4 py-3 text-[0.9375rem] text-ink placeholder:text-ink-tertiary focus:border-ink focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="mt-1 w-full bg-maple py-3 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-maple-hover disabled:opacity-60"
              >
                {status === 'loading' ? 'Sending\u2026' : 'Join the waitlist'}
              </button>
              {message ? (
                <p
                  className={`mt-1 text-center text-sm ${status === 'success' ? 'text-green-700' : 'text-maple'}`}
                  role="status"
                >
                  {message}
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-rule-light">
        <div className="mx-auto flex max-w-[960px] flex-col items-start gap-2 px-6 py-8 text-[0.8125rem] text-ink-tertiary sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>Adam Cote &middot; Toronto, Canada</span>
          <span className="font-[family-name:var(--font-heading)] font-semibold text-ink-secondary">Quorum</span>
        </div>
      </footer>
    </div>
  )
}
