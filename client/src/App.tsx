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
      setMessage('Thanks — we’ll be in touch.')
      setEmail('')
      setName('')
    } catch {
      setStatus('error')
      setMessage('Could not reach the server. Try again in a moment.')
    }
  }

  return (
    <div className="min-h-svh bg-quorum-navy text-slate-300">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
          <span className="font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight text-slate-100">
            Quorum
          </span>
          <button
            type="button"
            onClick={scrollToForm}
            className="rounded-md bg-quorum-maple px-4 py-2 text-sm font-medium text-white transition hover:bg-quorum-maple-hover"
          >
            Request early access
          </button>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
          <h1 className="font-[family-name:var(--font-heading)] text-balance text-3xl font-semibold leading-tight text-slate-100 sm:text-4xl md:text-5xl">
            Compliance software for Canadian political campaigns.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-400 sm:text-xl">
            Real-time contribution checks, Elections Canada returns, and an audit-ready evidence file. Built for the
            financial agents who carry the liability.
          </p>
          <button
            type="button"
            onClick={scrollToForm}
            className="mt-10 inline-flex rounded-md bg-quorum-maple px-6 py-3 text-base font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-quorum-maple-hover"
          >
            Request early access
          </button>
        </section>

        <section className="border-t border-white/10 bg-quorum-navy-mid/80">
          <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-slate-100 sm:text-3xl">
              Spreadsheets aren&apos;t a compliance strategy.
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-400 sm:text-lg">
              <p>
                The financial agent role is a volunteer position with professional-grade liability. Most campaigns run
                out of a chaotic mix of spreadsheets and paper receipts.
              </p>
              <p>
                Errors aren&apos;t caught until the post-election return is filed. By then, the violation is already on
                the public record with the Commissioner of Canada Elections.
              </p>
              <p>
                The stakes are real: candidate disqualification, personal fines, and agent burnout. Quorum moves
                compliance from the end of the race to the point of intake.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
          <h2 className="font-[family-name:var(--font-heading)] text-center text-2xl font-semibold text-slate-100 sm:text-3xl">
            Product
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            <article className="rounded-lg border border-white/10 bg-white/[0.03] p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-quorum-maple/15 text-quorum-maple">
                <IconIntake />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-slate-100">Intake</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                Real-time donor eligibility and limit checks against latest Elections Canada rules. Stop
                over-contributions before they happen.
              </p>
            </article>
            <article className="rounded-lg border border-white/10 bg-white/[0.03] p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-quorum-maple/15 text-quorum-maple">
                <IconReport />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-slate-100">Reporting</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                One-click generation of the EC 2050 financial return. No more 48-hour marathons before filing deadlines.
              </p>
            </article>
            <article className="rounded-lg border border-white/10 bg-white/[0.03] p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-quorum-maple/15 text-quorum-maple">
                <IconAudit />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-slate-100">Audit-Ready</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                An automated evidence file. Every transaction is backed by a digital paper trail, organized exactly how an
                auditor expects to see it.
              </p>
            </article>
          </div>
        </section>

        <section className="border-t border-white/10 bg-quorum-navy-mid/50">
          <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-slate-100 sm:text-3xl">
              Who it&apos;s for
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Purpose-built for financial agents and official agents of federal candidates, EDA&apos;s, and nomination
              contestants. Currently onboarding Ontario Liberal riding associations for the upcoming cycle.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <blockquote className="rounded-xl border border-slate-600/30 bg-quorum-cream px-6 py-8 text-slate-800 shadow-inner sm:px-10 sm:py-10">
            <p className="font-[family-name:var(--font-heading)] text-lg italic leading-relaxed sm:text-xl">
              &ldquo;I spent the start of 2026 inside KPMG&apos;s audit practice and left to build this. As a CJPAC alum
              active in the Liberal youth network, I&apos;ve seen how the administrative burden of compliance sidelines
              good people. We&apos;re fixing that.&rdquo;
            </p>
            <footer className="mt-6 text-sm font-medium text-slate-600 sm:text-base">— Adam Cote</footer>
          </blockquote>
        </section>

        <section
          id="early-access"
          className="border-t border-white/10 bg-quorum-navy-mid/90 px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-lg text-center">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-slate-100 sm:text-3xl">
              Request early access
            </h2>
            <p className="mt-3 text-slate-400">
              Leave your email and we&apos;ll reach out when spots open. You can also wire this form to{' '}
              <a href="https://formspree.io" className="text-slate-300 underline underline-offset-2 hover:text-white">
                Formspree
              </a>{' '}
              or{' '}
              <a href="https://tally.so" className="text-slate-300 underline underline-offset-2 hover:text-white">
                Tally
              </a>{' '}
              by changing the frontend action — the included API stores leads locally for development.
            </p>
            <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-4 text-left">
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
                  className="w-full rounded-md border border-white/15 bg-quorum-navy px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-quorum-maple focus:outline-none focus:ring-1 focus:ring-quorum-maple"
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
                  className="w-full rounded-md border border-white/15 bg-quorum-navy px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-quorum-maple focus:outline-none focus:ring-1 focus:ring-quorum-maple"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="rounded-md bg-quorum-maple py-3 text-base font-semibold text-white transition hover:bg-quorum-maple-hover disabled:opacity-60"
              >
                {status === 'loading' ? 'Sending…' : 'Join the waitlist'}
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

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
        <p>
          Adam Cote{' '}
          <span className="text-slate-600" aria-hidden="true">
            |
          </span>{' '}
          <span className="text-slate-400">[Your Email]</span>{' '}
          <span className="text-slate-600" aria-hidden="true">
            |
          </span>{' '}
          Toronto, Canada
        </p>
      </footer>
    </div>
  )
}

function IconIntake() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  )
}

function IconReport() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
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
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
      />
    </svg>
  )
}
