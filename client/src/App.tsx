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
    <div className="min-h-svh bg-quorum-navy text-slate-300">
      {/* ── Header ── */}
      <header className="header-blur fixed top-0 z-50 w-full border-b border-white/[0.06] bg-quorum-navy/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
          <span className="font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight text-white">
            Quorum
          </span>
          <button
            type="button"
            onClick={scrollToForm}
            className="rounded-md bg-quorum-maple px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-quorum-maple/20 transition-all duration-200 hover:bg-quorum-maple-hover hover:shadow-quorum-maple/30 hover:-translate-y-px"
          >
            Request early access
          </button>
        </div>
      </header>

      <main>
        {/* ── Hero ── */}
        <section className="hero-grid hero-glow relative overflow-hidden pt-24">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28 md:py-36">
            <div className="animate-fade-up">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-quorum-maple">
                Political finance compliance
              </p>
              <h1 className="font-[family-name:var(--font-heading)] text-balance text-4xl font-bold leading-[1.15] text-white sm:text-5xl md:text-6xl">
                Compliance software for
                <br className="hidden sm:block" />
                {' '}Canadian political campaigns.
              </h1>
            </div>
            <p className="animate-fade-up-delay-1 mt-7 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
              Real-time contribution checks, Elections Canada returns, and an audit-ready evidence file. Built for the
              financial agents who carry the liability.
            </p>
            <div className="animate-fade-up-delay-2 mt-10 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={scrollToForm}
                className="group inline-flex items-center gap-2 rounded-lg bg-quorum-maple px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-quorum-maple/25 transition-all duration-200 hover:bg-quorum-maple-hover hover:shadow-quorum-maple/35 hover:-translate-y-px"
              >
                Request early access
                <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </button>
              <span className="text-sm text-slate-500">Currently onboarding for the next federal cycle</span>
            </div>
          </div>
          {/* Bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-quorum-navy to-transparent" />
        </section>

        <div className="section-divider" />

        {/* ── The Problem ── */}
        <section className="relative bg-quorum-navy-mid/60">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-quorum-maple">
              The problem
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
              Spreadsheets aren&apos;t a compliance strategy.
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              <div className="relative pl-6 border-l-2 border-white/[0.06]">
                <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-quorum-maple bg-quorum-navy-mid" />
                <p className="text-base leading-relaxed text-slate-400">
                  The financial agent role is a volunteer position with professional-grade liability. Most campaigns run
                  out of a chaotic mix of spreadsheets and paper receipts.
                </p>
              </div>
              <div className="relative pl-6 border-l-2 border-white/[0.06]">
                <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-quorum-maple bg-quorum-navy-mid" />
                <p className="text-base leading-relaxed text-slate-400">
                  Errors aren&apos;t caught until the post-election return is filed. By then, the violation is already on
                  the public record with the Commissioner of Canada Elections.
                </p>
              </div>
              <div className="relative pl-6 border-l-2 border-white/[0.06]">
                <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-quorum-maple bg-quorum-navy-mid" />
                <p className="text-base leading-relaxed text-slate-400">
                  The stakes are real: candidate disqualification, personal fines, and agent burnout. Quorum moves
                  compliance from the end of the race to the point of intake.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ── Product ── */}
        <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
          <div className="text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-quorum-maple">
              What we build
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
              Three pillars of compliance
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Every feature is designed around the workflow of a financial agent — from first dollar in to final filing.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            <article className="card-lift group rounded-xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-quorum-maple/10 ring-1 ring-quorum-maple/20 transition-colors group-hover:bg-quorum-maple/15">
                <IconIntake />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">Intake</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
                Real-time donor eligibility and limit checks against latest Elections Canada rules. Stop
                over-contributions before they happen.
              </p>
            </article>
            <article className="card-lift group rounded-xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-quorum-maple/10 ring-1 ring-quorum-maple/20 transition-colors group-hover:bg-quorum-maple/15">
                <IconReport />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">Reporting</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
                One-click generation of the EC 2050 financial return. No more 48-hour marathons before filing deadlines.
              </p>
            </article>
            <article className="card-lift group rounded-xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-quorum-maple/10 ring-1 ring-quorum-maple/20 transition-colors group-hover:bg-quorum-maple/15">
                <IconAudit />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">Audit-Ready</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
                An automated evidence file. Every transaction is backed by a digital paper trail, organized exactly how an
                auditor expects to see it.
              </p>
            </article>
          </div>
        </section>

        <div className="section-divider" />

        {/* ── Who It's For ── */}
        <section className="relative bg-quorum-navy-mid/60">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-16">
              <div className="shrink-0">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-quorum-maple">
                  Built for
                </p>
                <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
                  Who it&apos;s for
                </h2>
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent max-md:hidden" />
              <p className="max-w-xl text-base leading-relaxed text-slate-400 md:text-lg">
                Purpose-built for financial agents and official agents of federal candidates, EDA&apos;s, and nomination
                contestants. Currently onboarding Ontario Liberal riding associations for the upcoming cycle.
              </p>
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ── Founder Note ── */}
        <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
          <div className="quote-accent rounded-2xl border border-white/[0.06] bg-gradient-to-br from-quorum-navy-light/80 to-quorum-navy-mid/40 px-8 py-10 sm:px-12 sm:py-14 md:px-16">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-quorum-gold/70">
              From the founder
            </p>
            <blockquote>
              <p className="font-[family-name:var(--font-heading)] text-xl italic leading-relaxed text-slate-200 sm:text-2xl md:text-[1.625rem] md:leading-relaxed">
                &ldquo;I spent the start of 2026 inside KPMG&apos;s audit practice and left to build this. As a CJPAC alum
                active in the Liberal youth network, I&apos;ve seen how the administrative burden of compliance sidelines
                good people. We&apos;re fixing that.&rdquo;
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <div className="h-px w-8 bg-quorum-maple/50" />
                <div>
                  <p className="text-sm font-semibold text-white">Adam Cote</p>
                  <p className="text-xs text-slate-500">Founder, Quorum</p>
                </div>
              </footer>
            </blockquote>
          </div>
        </section>

        <div className="section-divider" />

        {/* ── Early Access Form ── */}
        <section
          id="early-access"
          className="relative overflow-hidden bg-quorum-navy-mid/80"
        >
          <div className="absolute inset-0 hero-grid opacity-50" />
          <div className="relative mx-auto max-w-xl px-6 py-20 text-center sm:px-8 sm:py-28">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-quorum-maple">
              Get started
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
              Request early access
            </h2>
            <p className="mt-4 text-slate-400">
              Leave your email and we&apos;ll reach out when spots open.
            </p>
            <form onSubmit={onSubmit} className="mt-10 flex flex-col gap-4 text-left">
              <div>
                <label htmlFor="name" className="sr-only">
                  Name (optional)
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Name (optional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-quorum-navy px-5 py-3.5 text-slate-100 placeholder:text-slate-600 transition-colors focus:border-quorum-maple focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-quorum-navy px-5 py-3.5 text-slate-100 placeholder:text-slate-600 transition-colors focus:border-quorum-maple focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="group mt-2 flex items-center justify-center gap-2 rounded-lg bg-quorum-maple py-3.5 text-base font-semibold text-white shadow-lg shadow-quorum-maple/20 transition-all duration-200 hover:bg-quorum-maple-hover hover:shadow-quorum-maple/30 hover:-translate-y-px disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {status === 'loading' ? 'Sending…' : 'Join the waitlist'}
                {status !== 'loading' && (
                  <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                )}
              </button>
              {message ? (
                <p
                  className={`text-center text-sm ${status === 'success' ? 'text-emerald-400' : 'text-amber-300'}`}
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
      <footer className="border-t border-white/[0.06] bg-quorum-navy">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 sm:flex-row sm:justify-between sm:px-8">
          <span className="font-[family-name:var(--font-heading)] text-sm font-semibold text-white/60">
            Quorum
          </span>
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <span>Adam Cote</span>
            <span className="text-slate-700" aria-hidden="true">·</span>
            <span>Toronto, Canada</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

function IconIntake() {
  return (
    <svg className="h-6 w-6 text-quorum-maple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  )
}

function IconReport() {
  return (
    <svg className="h-6 w-6 text-quorum-maple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
      />
    </svg>
  )
}

function IconAudit() {
  return (
    <svg className="h-6 w-6 text-quorum-maple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
      />
    </svg>
  )
}
