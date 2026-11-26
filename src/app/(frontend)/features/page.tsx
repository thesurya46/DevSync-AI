import {
  Bot,
  ChartNoAxesCombined,
  GitPullRequest,
  Kanban,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react'
import { InfoPage } from '@/components/marketing/InfoPage'

const items = [
  [
    Kanban,
    'Projects and issues',
    'Plan on boards, lists, timelines, and calendars with one consistent source of truth.',
  ],
  [
    MessageSquare,
    'Live collaboration',
    'Discuss work in context with mentions, presence, activity, and durable notifications.',
  ],
  [
    Bot,
    'AI Copilot',
    'Analyze issues, break down tasks, explain code, and search authorized project knowledge.',
  ],
  [
    GitPullRequest,
    'GitHub integration',
    'Bring pull requests, commits, branches, and repository activity into delivery context.',
  ],
  [
    ChartNoAxesCombined,
    'Engineering analytics',
    'Understand workload, flow, sprint progress, and delivery risk from real records.',
  ],
  [
    ShieldCheck,
    'Enterprise boundaries',
    'RBAC, organization isolation, audit logs, and server-enforced access protect every workflow.',
  ],
] as const

export default function FeaturesPage() {
  return (
    <InfoPage
      eyebrow="Platform features"
      title="Every engineering workflow, connected."
      copy="DevSync AI combines planning, collaboration, repository context, analytics, and AI in one permission-aware workspace."
    >
      <div className="grid gap-px overflow-hidden rounded-xl border border-white/[.07] bg-white/[.07] md:grid-cols-2">
        {items.map(([Icon, title, copy]) => (
          <article key={title} className="bg-[#111827] p-7">
            <Icon className="size-5 text-violet-300" />
            <h2 className="mt-7 text-lg font-medium">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">{copy}</p>
          </article>
        ))}
      </div>
    </InfoPage>
  )
}
