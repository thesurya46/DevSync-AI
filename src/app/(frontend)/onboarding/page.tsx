import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-[#0b1020] px-5 py-10 text-slate-100">
      <div className="mx-auto max-w-3xl">
        <Logo />
        <div className="mt-16 grid gap-10 md:grid-cols-[180px_1fr]">
          <ol className="space-y-5 text-sm">
            <li className="flex items-center gap-3 text-white">
              <span className="grid size-6 place-items-center rounded-full border border-violet-400">
                1
              </span>
              Organization
            </li>
            <li className="flex items-center gap-3 text-slate-600">
              <span className="grid size-6 place-items-center rounded-full border border-white/10">
                2
              </span>
              First project
            </li>
          </ol>
          <section className="rounded-2xl border border-white/[.08] bg-[#111827] p-7">
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-violet-300">
              Phase 2
            </p>
            <h1 className="mt-3 text-2xl font-semibold tracking-[-.03em]">
              Organization setup is next
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              The next increment adds organization creation, team setup, invitations, and workspace
              configuration without requiring a user account.
            </p>
            <div className="mt-7 rounded-lg border border-sky-400/15 bg-sky-400/[.06] p-4 text-sm leading-6 text-sky-100/80">
              This staged delivery keeps the app runnable while each domain boundary is modeled and
              verified before project data is introduced.
            </div>
            <Link
              href="/dashboard"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-violet-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-violet-600"
            >
              Continue to dashboard <ChevronRight className="size-4" />
            </Link>
          </section>
        </div>
      </div>
    </main>
  )
}
