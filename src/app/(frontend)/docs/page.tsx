import { InfoPage } from '@/components/marketing/InfoPage'

export default function DocsPage() {
  return (
    <InfoPage
      eyebrow="Documentation"
      title="Architecture before complexity."
      copy="DevSync AI is being delivered in verified increments. This guide tracks the stable foundation and the boundaries each later module builds upon."
    >
      <div className="grid gap-4 md:grid-cols-[220px_1fr]">
        <aside className="rounded-xl border border-white/[.08] bg-[#111827] p-5 text-sm text-slate-500">
          <p className="font-medium text-white">Getting started</p>
          <p className="mt-4 text-violet-300">Platform overview</p>
          <p className="mt-3">Authentication</p>
          <p className="mt-3">Organizations</p>
          <p className="mt-3">API conventions</p>
        </aside>
        <article className="rounded-xl border border-white/[.08] bg-[#111827] p-7">
          <h2 className="text-2xl font-semibold">Platform overview</h2>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            The current foundation uses Next.js App Router for the product and Payload for durable
            application records, authentication, uploads, and server-side access rules. Public
            marketing pages are static; authenticated product pages are request-time and resolve an
            isolated application session.
          </p>
          <h3 className="mt-8 font-medium">Delivery status</h3>
          <div className="mt-4 rounded-lg border border-emerald-400/15 bg-emerald-400/[.05] p-4 text-sm text-emerald-100/80">
            Phase 1: design foundation and email/password application auth.
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            See <code className="text-slate-300">docs/ARCHITECTURE.md</code> in the repository for
            system boundaries, entity relationships, milestones, and setup details.
          </p>
        </article>
      </div>
    </InfoPage>
  )
}
