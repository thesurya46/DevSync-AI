import Link from 'next/link'
import {
  ArrowRight,
  Bot,
  Check,
  GitPullRequest,
  LockKeyhole,
  Network,
  Sparkles,
  Zap,
} from 'lucide-react'
import { MarketingHeader } from '@/components/marketing/MarketingHeader'

const features = [
  [
    Network,
    'One engineering graph',
    'Connect roadmaps, projects, issues, tasks, discussions, and repository events without losing context.',
  ],
  [
    Bot,
    'Permission-aware AI',
    'Analyze issues, break down work, and search project knowledge while preserving organization boundaries.',
  ],
  [
    GitPullRequest,
    'GitHub-native workflows',
    'Link pull requests and commits to delivery work, then keep status visible to the whole team.',
  ],
  [
    Zap,
    'Real-time by design',
    'Live updates, comments, activity, presence, and notifications keep distributed teams in sync.',
  ],
] as const

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#0b1020] text-slate-100">
      <MarketingHeader />
      <main>
        <section className="relative px-5 pb-24 pt-24 lg:pb-32 lg:pt-32">
          <div className="absolute inset-x-0 top-0 -z-0 h-[620px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(124,92,252,.18),transparent_63%)]" />
          <div className="relative mx-auto max-w-5xl text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[.08] px-3 py-1.5 text-xs text-violet-200">
              <Sparkles className="size-3.5" /> Engineering intelligence, built into the workflow
            </div>
            <h1 className="mx-auto mt-7 max-w-4xl text-5xl font-semibold leading-[1.04] tracking-[-.055em] text-white sm:text-6xl lg:text-7xl">
              Build Together. Ship Smarter.
              <br />
              <span className="text-slate-500">Let AI Handle the Complexity.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
              An intelligent workspace for modern software teams. Manage projects, collaborate with
              developers, track issues, and accelerate engineering workflows with AI.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-violet-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_40px_rgba(124,92,252,.25)] transition hover:bg-violet-600"
              >
                Open Workspace <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/#product"
                className="rounded-lg border border-white/10 bg-white/[.03] px-5 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/[.06]"
              >
                Explore Platform
              </Link>
            </div>
          </div>
          <div
            id="product"
            className="relative mx-auto mt-20 max-w-6xl rounded-2xl border border-white/10 bg-[#0d1426] p-2 shadow-[0_40px_100px_rgba(0,0,0,.45)]"
          >
            <div className="flex h-11 items-center gap-2 border-b border-white/[.07] px-3">
              <span className="size-2.5 rounded-full bg-red-400/70" />
              <span className="size-2.5 rounded-full bg-amber-400/70" />
              <span className="size-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-3 text-[11px] text-slate-600">
                DevSync / Platform engineering
              </span>
            </div>
            <div className="grid min-h-[430px] grid-cols-[64px_1fr] sm:grid-cols-[190px_1fr]">
              <div className="border-r border-white/[.07] p-3">
                <div className="mb-7 h-8 w-8 rounded-lg bg-violet-500/20" />
                {['Overview', 'Projects', 'My tasks', 'AI Copilot', 'Analytics'].map(
                  (item, index) => (
                    <div
                      key={item}
                      className={`mb-2 hidden rounded-md px-2 py-2 text-xs sm:block ${index === 0 ? 'bg-violet-500/10 text-violet-200' : 'text-slate-600'}`}
                    >
                      {item}
                    </div>
                  ),
                )}
              </div>
              <div className="p-5 sm:p-7">
                <p className="text-xs text-violet-300">Monday, April 20</p>
                <h2 className="mt-2 text-xl font-semibold">Engineering overview</h2>
                <div className="mt-6 grid gap-3 md:grid-cols-3">
                  {[
                    ['Sprint velocity', '34 pts', '+12%'],
                    ['Open issues', '18', '6 high priority'],
                    ['Release health', 'On track', 'May 02'],
                  ].map(([label, value, detail]) => (
                    <div
                      key={label}
                      className="rounded-lg border border-white/[.07] bg-white/[.025] p-4"
                    >
                      <p className="text-xs text-slate-600">{label}</p>
                      <p className="mt-3 text-2xl font-semibold">{value}</p>
                      <p className="mt-2 text-[11px] text-emerald-400/80">{detail}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_.7fr]">
                  <div className="rounded-lg border border-white/[.07] p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">Delivery momentum</p>
                      <p className="text-[10px] text-slate-600">Last 8 weeks</p>
                    </div>
                    <div className="mt-9 flex h-28 items-end gap-2">
                      {[34, 52, 45, 68, 61, 80, 73, 92].map((height, index) => (
                        <div
                          key={index}
                          className="flex-1 rounded-t bg-violet-500/45"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/[.07] p-4">
                    <p className="text-sm font-medium">AI focus</p>
                    <div className="mt-5 rounded-lg bg-violet-500/[.08] p-3">
                      <Bot className="size-4 text-violet-300" />
                      <p className="mt-3 text-xs leading-5 text-slate-400">
                        Two blocked authentication tasks share the same API dependency.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="border-y border-white/[.07] bg-[#0d1324] px-5 py-24">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-sky-300">
              Built for the full delivery loop
            </p>
            <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <h2 className="max-w-xl text-3xl font-semibold tracking-[-.04em] sm:text-4xl">
                Less coordination overhead.
                <br />
                More engineering momentum.
              </h2>
              <p className="max-w-md text-sm leading-6 text-slate-500">
                DevSync AI gives every contributor the context they need while giving leaders a
                trustworthy view of delivery.
              </p>
            </div>
            <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-white/[.07] bg-white/[.07] md:grid-cols-2">
              {features.map(([Icon, title, copy]) => (
                <article key={title} className="bg-[#0d1324] p-7">
                  <Icon className="size-5 text-violet-300" />
                  <h3 className="mt-8 text-lg font-medium">{title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="solutions" className="px-5 py-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-violet-300">
                Trust by default
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-.045em]">
                Your organization context stays in its lane.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-slate-400">
                Tenant-aware authorization, auditable activity, protected sessions, and
                permission-filtered AI retrieval are architectural boundaries—not optional UI
                settings.
              </p>
              <div className="mt-8 grid gap-3">
                {[
                  'Server-enforced organization roles',
                  'Secure HTTP-only application sessions',
                  'Explicit AI review and approval flows',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="grid size-6 place-items-center rounded-full bg-emerald-400/10">
                      <Check className="size-3.5 text-emerald-400" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/[.08] bg-[#111827] p-8">
              <LockKeyhole className="size-8 text-sky-300" />
              <p className="mt-12 text-xs uppercase tracking-[.16em] text-slate-600">
                Security posture
              </p>
              <h3 className="mt-3 text-2xl font-semibold">
                Access follows membership, everywhere.
              </h3>
              <div className="mt-8 space-y-3">
                {[
                  'Organization boundary',
                  'Project membership',
                  'Resource permission',
                  'AI retrieval filter',
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-lg border border-white/[.07] bg-white/[.02] px-4 py-3 text-sm"
                  >
                    <span className="text-slate-400">{item}</span>
                    <span className="text-xs text-emerald-400">
                      {index === 3 ? 'Scoped' : 'Verified'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="border-t border-white/[.07] px-5 py-24 text-center">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-violet-300">
              Your next release starts here
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-.045em] sm:text-5xl">
              Give your team one place to build with clarity.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
              Start free, bring your existing workflow, and add intelligence without adding another
              disconnected tool.
            </p>
            <Link
              href="/dashboard"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-violet-700 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-600"
            >
              Open your workspace <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>
      <footer className="border-t border-white/[.07] px-5 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs text-slate-600 sm:flex-row">
          <p>© 2026 DevSync AI. Engineering work, intelligently connected.</p>
          <div className="flex gap-5">
            <Link href="/docs">Documentation</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/dashboard">Workspace</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
