import Link from 'next/link'

export default function ProfileSettingsPage() {
  return (
    <main className="min-h-screen bg-[#0b1020] px-5 py-12 text-white">
      <div className="mx-auto max-w-2xl">
        <Link href="/dashboard" className="text-sm text-violet-300">
          ← Dashboard
        </Link>
        <h1 className="mt-8 text-3xl font-semibold">Workspace preferences</h1>
        <p className="mt-3 text-sm text-slate-500">
          Configure how this open workspace looks and behaves. User profiles and account controls
          have been removed.
        </p>
        <div className="mt-8 rounded-xl border border-white/[.08] bg-[#111827] p-6">
          <p className="text-xs uppercase tracking-[.15em] text-slate-600">Access mode</p>
          <p className="mt-3 font-medium">Open workspace — no sign-in required</p>
        </div>
      </div>
    </main>
  )
}
