import Link from 'next/link'
import { ArrowRight, LogOut } from 'lucide-react'

export default function SignOutPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#0b1020] px-5 py-12 text-slate-100">
      <section className="w-full max-w-lg rounded-2xl border border-white/[.08] bg-[#111827] p-7 text-center shadow-2xl shadow-black/20 sm:p-10">
        <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-violet-500/15 text-violet-300">
          <LogOut className="size-6" />
        </div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[.16em] text-violet-300">
          Account access preview
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-.04em]">Sign out</h1>
        <p className="mt-4 text-sm leading-6 text-slate-400">
          Sign-out is not connected yet, so no account session was changed. When authentication is
          enabled, this page will end your session securely.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-violet-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-600"
          >
            Go to sign in <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/[.05]"
          >
            Back to home
          </Link>
        </div>
      </section>
    </main>
  )
}
