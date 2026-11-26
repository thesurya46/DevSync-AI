import type { ReactNode } from 'react'
import Link from 'next/link'
import {
  Bell,
  Bot,
  ChartNoAxesCombined,
  CheckSquare,
  GitBranch,
  LayoutDashboard,
  LogOut,
  Search,
  Settings,
  Shapes,
  UserRound,
  UsersRound,
} from 'lucide-react'
import { Logo } from '@/components/brand/Logo'

const navigation = [
  ['Overview', '/dashboard', LayoutDashboard],
  ['My tasks', '/dashboard#tasks', CheckSquare],
  ['Projects', '/dashboard#projects', Shapes],
  ['Teams', '/dashboard#teams', UsersRound],
  ['AI Copilot', '/dashboard#copilot', Bot],
  ['GitHub', '/dashboard#github', GitBranch],
  ['Analytics', '/dashboard#analytics', ChartNoAxesCombined],
] as const

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0b1020] text-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-white/[0.07] bg-[#0d1324] p-5 lg:block">
        <Logo />
        <div className="mt-8 rounded-lg border border-white/[0.08] bg-white/[0.03] p-3">
          <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-600">
            Workspace
          </p>
          <p className="mt-1.5 truncate text-sm font-medium text-slate-200">Personal workspace</p>
        </div>
        <nav className="mt-6 grid gap-1" aria-label="Workspace navigation">
          {navigation.map(([label, href, Icon], index) => (
            <Link
              key={label}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${index === 0 ? 'bg-violet-500/12 text-violet-200' : 'text-slate-500 hover:bg-white/[0.04] hover:text-slate-200'}`}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          ))}
        </nav>
        <Link
          href="/settings/profile"
          className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-500 hover:bg-white/[0.04] hover:text-slate-200"
        >
          <Settings className="size-4" /> Settings
        </Link>
      </aside>
      <div className="lg:pl-64">
        <header className="flex h-16 items-center justify-between border-b border-white/[0.07] px-5 lg:px-8">
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <Search className="size-4" />
            <span className="hidden sm:inline">Search projects, issues, and docs</span>
            <kbd className="hidden rounded border border-white/10 px-1.5 py-0.5 text-[10px] md:inline">
              ⌘ K
            </kbd>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Notifications"
              className="grid size-9 place-items-center rounded-lg border border-white/[0.08] text-slate-400"
            >
              <Bell className="size-4" />
            </button>
            <Link
              href="/settings/profile"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/[0.05]"
            >
              <UserRound className="size-4" />
              <span className="hidden sm:inline">Profile</span>
            </Link>
            <Link
              href="/signout"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/[0.05]"
            >
              <LogOut className="size-4" />
              <span className="hidden sm:inline">Sign out</span>
            </Link>
          </div>
        </header>
        <main className="p-5 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
