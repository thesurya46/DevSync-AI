import Link from 'next/link'
import { Check } from 'lucide-react'
import { InfoPage } from '@/components/marketing/InfoPage'

const plans = [
  ['Free', '$0', ['Up to 5 members', 'Core projects and issues', 'Community support']],
  ['Team', '$18', ['Unlimited members', 'AI workflow assistance', 'GitHub and analytics']],
  ['Enterprise', 'Custom', ['SAML and advanced RBAC', 'Audit exports', 'Priority support']],
] as const

export default function PricingPage() {
  return (
    <InfoPage
      eyebrow="Simple pricing"
      title="Start small. Scale without a migration."
      copy="Clear plans for individual builders, growing product teams, and organizations with advanced governance needs."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map(([name, price, features], index) => (
          <article
            key={name}
            className={`rounded-xl border p-6 ${index === 1 ? 'border-violet-400/40 bg-violet-500/[.07]' : 'border-white/[.08] bg-[#111827]'}`}
          >
            <p className="text-sm font-medium text-violet-300">{name}</p>
            <p className="mt-5 text-4xl font-semibold">{price}</p>
            {price.startsWith('$') && (
              <p className="mt-1 text-xs text-slate-600">per user / month</p>
            )}
            <ul className="mt-7 space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex gap-2.5 text-sm text-slate-400">
                  <Check className="mt-0.5 size-4 text-emerald-400" />
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href="/dashboard"
              className="mt-8 block rounded-lg border border-white/10 px-4 py-2.5 text-center text-sm font-medium hover:bg-white/[.04]"
            >
              {index === 2 ? 'Contact sales' : 'Start free'}
            </Link>
          </article>
        ))}
      </div>
    </InfoPage>
  )
}
