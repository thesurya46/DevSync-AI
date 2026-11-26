import Link from 'next/link'
import { Logo } from '@/components/brand/Logo'

const links = [
  ['Product', '/#product'],
  ['Features', '/features'],
  ['Solutions', '/#solutions'],
  ['Pricing', '/pricing'],
  ['Documentation', '/docs'],
] as const

export function MarketingHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#0b1020]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />
        <nav
          className="hidden items-center gap-7 text-sm text-slate-400 md:flex"
          aria-label="Main navigation"
        >
          {links.map(([label, href]) => (
            <Link key={label} href={href} className="transition-colors hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/login"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:text-white sm:px-4"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-violet-700 px-3 py-2 text-sm font-medium text-white shadow-[0_8px_30px_rgba(124,92,252,.22)] transition hover:bg-violet-600 sm:px-4"
          >
            Create account
          </Link>
        </div>
      </div>
    </header>
  )
}
