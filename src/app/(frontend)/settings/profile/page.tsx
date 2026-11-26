import Link from 'next/link'
import { ProfileForm } from '@/components/auth/ProfileForm'
import { AppShell } from '@/components/dashboard/AppShell'

export default function ProfileSettingsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-4xl">
        <Link href="/dashboard" className="text-sm text-violet-300 hover:text-violet-200">
          Back to dashboard
        </Link>
        <div className="mt-6">
          <p className="text-sm text-violet-300">Your account</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-.04em]">Profile settings</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Review the profile details that will be used across your DevSync workspace.
          </p>
        </div>
        <div className="mt-6 rounded-xl border border-amber-300/20 bg-amber-300/[.06] px-5 py-4 text-sm leading-6 text-amber-100/80">
          Profile editing is a preview. Changes are not connected to an account or saved.
        </div>
        <ProfileForm />
      </div>
    </AppShell>
  )
}
