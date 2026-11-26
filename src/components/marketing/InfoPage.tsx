import type { ReactNode } from 'react'
import { MarketingHeader } from '@/components/marketing/MarketingHeader'

export function InfoPage({
  eyebrow,
  title,
  copy,
  children,
}: {
  eyebrow: string
  title: string
  copy: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#0b1020] text-slate-100">
      <MarketingHeader />
      <main className="px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-violet-300">
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold tracking-[-.05em]">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400">{copy}</p>
          <div className="mt-14">{children}</div>
        </div>
      </main>
    </div>
  )
}
