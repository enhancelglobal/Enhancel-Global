import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Check,
  Clock3,
  Layers3,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})

const features = [
  {
    icon: BarChart3,
    title: 'Decision boards that stay current',
    description:
      'Turn scattered updates into live scorecards for revenue, adoption, support load, and delivery risk.',
  },
  {
    icon: Layers3,
    title: 'Workflows with visible ownership',
    description:
      'Map recurring work, assign clear owners, and surface the next blocked handoff before it becomes expensive.',
  },
  {
    icon: ShieldCheck,
    title: 'Governance built into the flow',
    description:
      'Approvals, audit trails, and role-aware access are part of the workspace instead of a separate compliance chore.',
  },
  {
    icon: Clock3,
    title: 'Weekly operating rhythm',
    description:
      'Send crisp Monday briefs, Friday wrap-ups, and executive summaries without rebuilding the same deck.',
  },
]

const testimonials = [
  {
    quote:
      'SignalStack replaced three standing meetings and gave our board a cleaner weekly view than our custom BI build.',
    name: 'Mara Bell',
    role: 'COO, Velin Labs',
  },
  {
    quote:
      'The team stopped debating whose spreadsheet was correct. Decisions now start from one operating record.',
    name: 'Dante Rowe',
    role: 'VP Revenue, Kestrel Supply',
  },
  {
    quote:
      'It feels designed for people who actually run a company: restrained, fast, and impossible to misread.',
    name: 'Priya Nandakumar',
    role: 'Founder, Aster Works',
  },
]

type NewsletterState = 'idle' | 'submitting' | 'success' | 'error'

function encodeForm(data: Record<string, string>) {
  return new URLSearchParams(data).toString()
}

function Home() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<NewsletterState>('idle')

  const handleNewsletterSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()
    setStatus('submitting')

    const formData = new FormData(event.currentTarget)
    const botField = String(formData.get('bot-field') ?? '')

    if (botField) {
      setStatus('success')
      return
    }

    try {
      const response = await fetch('/newsletter-form.html', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: encodeForm({
          'form-name': 'newsletter',
          email,
          'bot-field': botField,
        }),
      })

      if (!response.ok) {
        throw new Error('Newsletter submission failed')
      }

      setEmail('')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--page-bg)] text-[var(--ink)]">
      <section className="relative isolate px-5 py-6 sm:px-8 lg:px-10">
        <div className="texture-grid" aria-hidden="true" />
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between border-b border-[var(--line)] pb-5"
          aria-label="Primary navigation"
        >
          <a href="/" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-md bg-[var(--ink)] text-[var(--page-bg)]">
              <Sparkles size={18} />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              SignalStack
            </span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-[var(--muted)] md:flex">
            <a className="hover:text-[var(--ink)]" href="#features">
              Features
            </a>
            <a className="hover:text-[var(--ink)]" href="#testimonials">
              Results
            </a>
            <a className="hover:text-[var(--ink)]" href="#newsletter">
              Updates
            </a>
          </div>
          <a
            href="#cta"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[var(--accent-dark)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--page-bg)]"
          >
            Book a tour
            <ArrowRight size={16} />
          </a>
        </nav>

        <div className="mx-auto grid max-w-7xl gap-12 pb-16 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-24">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-[0.24em] text-[var(--accent-dark)]">
              <BadgeCheck size={15} />
              Operating clarity for scaling teams
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.94] tracking-tight text-[var(--ink)] sm:text-6xl lg:text-7xl">
              One command center for the company week.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              SignalStack gives leadership teams a shared operating layer for
              priorities, metrics, risks, and follow-through. Clean enough for
              executives, structured enough for the people doing the work.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#cta"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[var(--charcoal)] focus:outline-none focus:ring-2 focus:ring-[var(--ink)] focus:ring-offset-2 focus:ring-offset-[var(--page-bg)]"
              >
                Start with the weekly brief
                <ArrowRight size={17} />
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-white/75 px-6 py-3 text-sm font-semibold text-[var(--ink)] transition hover:-translate-y-0.5 hover:border-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--page-bg)]"
              >
                See the system
              </a>
            </div>
          </div>

          <div className="relative lg:pt-10">
            <div className="dashboard-shell">
              <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--muted)]">
                    Monday operating brief
                  </p>
                  <p className="mt-1 text-lg font-semibold">May week 1</p>
                </div>
                <span className="rounded-full bg-[var(--sage)] px-3 py-1 text-xs font-bold text-[var(--ink)]">
                  Live
                </span>
              </div>
              <div className="grid gap-4 p-5">
                <div className="grid grid-cols-3 gap-3">
                  <Metric label="Pipeline" value="$4.82M" />
                  <Metric label="Risk" value="7 open" />
                  <Metric label="NPS" value="48.6" />
                </div>
                <div className="rounded-lg border border-[var(--line)] bg-[var(--panel-soft)] p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-semibold">Priority ledger</p>
                    <p className="text-xs text-[var(--muted)]">4 teams</p>
                  </div>
                  {['Renewal save plan', 'Partner launch', 'Q3 hiring gate'].map(
                    (item, index) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 border-t border-[var(--line)] py-3 first:border-t-0 first:pt-0 last:pb-0"
                      >
                        <span className="grid size-7 place-items-center rounded-full bg-white text-xs font-bold">
                          {index + 1}
                        </span>
                        <span className="flex-1 text-sm font-medium">{item}</span>
                        <span className="h-2 w-20 rounded-full bg-[var(--accent)]/20">
                          <span
                            className="block h-2 rounded-full bg-[var(--accent)]"
                            style={{ width: `${72 - index * 17}%` }}
                          />
                        </span>
                      </div>
                    ),
                  )}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-[var(--ink)] p-4 text-white">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                      Decision needed
                    </p>
                    <p className="mt-3 text-2xl font-semibold">19 hours</p>
                  </div>
                  <div className="rounded-lg border border-[var(--line)] bg-white p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                      Owners synced
                    </p>
                    <p className="mt-3 text-2xl font-semibold">31 of 34</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--accent-dark)]">
                Feature highlights
              </p>
              <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
                Built for the moments when speed and judgment both matter.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="feature-card group rounded-lg border border-[var(--line)] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <feature.icon
                    className="mb-10 text-[var(--accent)] transition group-hover:scale-110"
                    size={30}
                  />
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-3 leading-7 text-[var(--muted)]">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl border-y border-[var(--line)] py-16">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--accent-dark)]">
                Trusted in the operating room
              </p>
              <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
                Teams use SignalStack when the work is too important for
                hallway updates.
              </h2>
            </div>
            <div className="rounded-lg bg-[var(--panel-soft)] px-5 py-4">
              <p className="text-3xl font-semibold">42.7%</p>
              <p className="text-sm text-[var(--muted)]">
                fewer status meetings reported after eight weeks
              </p>
            </div>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="rounded-lg border border-[var(--line)] bg-white p-6"
              >
                <blockquote className="text-lg leading-8">
                  "{testimonial.quote}"
                </blockquote>
                <figcaption className="mt-8 border-t border-[var(--line)] pt-4">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-[var(--muted)]">
                    {testimonial.role}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-lg bg-[var(--ink)] p-8 text-white sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:p-14">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--sage)]">
              Start focused
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Replace the weekly scramble with one operating brief.
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-5">
            <p className="leading-7 text-white/70">
              Bring priorities, metrics, risks, and decisions into one durable
              workspace before the next leadership meeting.
            </p>
            <a
              href="mailto:hello@signalstack.example?subject=SignalStack%20tour"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--ink)] transition hover:-translate-y-0.5 hover:bg-[var(--sage)] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[var(--ink)]"
            >
              Request a tour
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <footer
        id="newsletter"
        className="border-t border-[var(--line)] bg-[var(--footer-bg)] px-5 py-12 text-white sm:px-8 lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-md bg-white text-[var(--ink)]">
                <Sparkles size={18} />
              </span>
              <span className="text-lg font-semibold tracking-tight">
                SignalStack
              </span>
            </div>
            <p className="mt-5 max-w-md leading-7 text-white/68">
              A professional operating workspace for leadership teams that need
              clear context before every decision.
            </p>
          </div>

          <div>
            <div className="mb-5 flex items-center gap-3">
              <Mail className="text-[var(--sage)]" size={20} />
              <h2 className="text-2xl font-semibold tracking-tight">
                Get the operating memo
              </h2>
            </div>
            <form
              name="newsletter"
              onSubmit={handleNewsletterSubmit}
              className="grid gap-3 sm:grid-cols-[1fr_auto]"
            >
              <input type="hidden" name="form-name" value="newsletter" />
              <p className="hidden">
                <label>
                  Do not fill this out
                  <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (status !== 'idle') {
                    setStatus('idle')
                  }
                }}
                required
                placeholder="work@email.com"
                className="min-h-12 rounded-full border border-white/20 bg-white/10 px-5 text-white outline-none transition placeholder:text-white/45 focus:border-[var(--sage)] focus:bg-white/15"
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--sage)] px-6 text-sm font-semibold text-[var(--ink)] transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-2 focus:ring-white disabled:translate-y-0 disabled:cursor-wait disabled:opacity-70"
              >
                {status === 'submitting' ? 'Joining' : 'Join newsletter'}
                <Check size={17} />
              </button>
            </form>
            <div className="mt-3 min-h-6 text-sm text-white/68" role="status">
              {status === 'success' &&
                'Thanks. The next operating memo will land in your inbox.'}
              {status === 'error' &&
                'The signup did not go through. Please try again.'}
            </div>
            <p className="mt-8 text-sm text-white/45">
              (c) 2026 SignalStack. Built for the company week.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[var(--line)] bg-white p-4">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">
        {label}
      </p>
      <p className="mt-3 text-2xl font-semibold tracking-tight">{value}</p>
    </div>
  )
}
