import Link from 'next/link'
import { ArrowRight, Bot, FolderKanban, Plus, UsersRound } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm text-violet-300">Workspace overview</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-.04em]">Welcome to DevSync AI.</h1>
          <p className="mt-2 text-sm text-slate-500">
            Your workspace is ready. Start by creating an organization and inviting your team.
          </p>
        </div>
        <Link
          href="/onboarding"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-violet-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-violet-600"
        >
          <Plus className="size-4" /> Create organization
        </Link>
      </div>
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          [
            FolderKanban,
            'Projects',
            'No projects yet',
            'Projects will collect issues, tasks, releases, and repository activity.',
          ],
          [
            UsersRound,
            'Team',
            'Ready for your team',
            'Team collaboration will appear here after your first organization is created.',
          ],
          [
            Bot,
            'AI Copilot',
            'Context comes first',
            'Copilot activates after a project exists, keeping suggestions scoped and permission-aware.',
          ],
        ].map(([Icon, label, title, copy]) => (
          <article
            key={String(label)}
            className="rounded-xl border border-white/[0.08] bg-[#111827] p-5"
          >
            <Icon className="size-5 text-violet-300" />
            <p className="mt-8 text-xs font-semibold uppercase tracking-[.15em] text-slate-600">
              {String(label)}
            </p>
            <h2 className="mt-2 font-medium text-white">{String(title)}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">{String(copy)}</p>
          </article>
        ))}
      </section>
      <section className="mt-4 rounded-xl border border-dashed border-white/10 bg-white/[0.015] p-8 text-center">
        <p className="text-sm font-medium text-slate-300">No activity to report yet</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
          Real project activity, assignment changes, comments, and repository events will appear
          here—never fabricated sample metrics.
        </p>
        <Link
          href="/onboarding"
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-violet-300 hover:text-violet-200"
        >
          Set up your workspace <ArrowRight className="size-4" />
        </Link>
      </section>
    </div>
  )
}
