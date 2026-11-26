import Link from 'next/link'

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="DevSync AI home">
      <span className="grid size-8 place-items-center rounded-lg border border-violet-400/30 bg-violet-500/15 shadow-[inset_0_1px_0_rgba(255,255,255,.12)]">
        <span className="size-3.5 rotate-45 rounded-[3px] border-2 border-violet-300 transition-transform group-hover:rotate-90" />
      </span>
      {!compact && (
        <span className="text-[15px] font-semibold tracking-[-0.02em] text-slate-50">
          DevSync <span className="text-violet-300">AI</span>
        </span>
      )}
    </Link>
  )
}
