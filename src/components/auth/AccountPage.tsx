import Link from 'next/link'
import { AccountForm } from './AccountForm'

type AccountMode = 'sign-in' | 'sign-up'

const pageContent = {
  'sign-in': {
    eyebrow: 'Welcome back',
    title: 'Sign in to DevSync AI',
    description: 'Bring your engineering work back into focus.',
  },
  'sign-up': {
    eyebrow: 'Get started',
    title: 'Create your account',
    description: 'Set up your space for clearer engineering work.',
  },
} satisfies Record<AccountMode, { eyebrow: string; title: string; description: string }>

export function AccountPage({ mode }: { mode: AccountMode }) {
  const content = pageContent[mode]

  return (
    <main className="min-h-screen bg-[#0b1020] px-5 py-8 text-slate-100 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-16">
      <section className="mx-auto w-full max-w-xl">
        <Link href="/" className="inline-flex items-center gap-3 text-sm font-semibold text-white">
          <span className="grid size-10 place-items-center rounded-xl bg-violet-700 text-base font-bold text-white">
            D
          </span>
          DevSync AI
        </Link>
        <div className="mt-16 max-w-lg lg:mt-24">
          <p className="text-sm font-medium text-violet-300">Engineering, in sync</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-[-.045em] sm:text-5xl">
            A clearer view of the work that moves your team forward.
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-slate-400">
            Keep your projects, team context, and next steps together in one workspace.
          </p>
        </div>
        <p className="mt-12 text-xs text-slate-600">
          Account access is a preview and is not connected to a live authentication service.
        </p>
      </section>

      <section className="mx-auto mt-12 w-full max-w-md rounded-2xl border border-white/[.08] bg-[#111827] p-6 shadow-2xl shadow-black/20 sm:p-8 lg:mt-0">
        <p className="text-xs font-semibold uppercase tracking-[.16em] text-violet-300">
          {content.eyebrow}
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-.03em]">{content.title}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">{content.description}</p>
        <div className="mt-6 rounded-lg border border-amber-300/20 bg-amber-300/[.06] px-4 py-3 text-xs leading-5 text-amber-100/80">
          Preview only: form submissions do not create or access accounts.
        </div>
        <div className="mt-7">
          <AccountForm mode={mode} />
        </div>
      </section>
    </main>
  )
}
