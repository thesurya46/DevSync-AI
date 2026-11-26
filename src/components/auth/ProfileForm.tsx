'use client'

import { useState } from 'react'

export function ProfileForm() {
  const [message, setMessage] = useState('')

  function handlePreview() {
    setMessage('Profile updates are not connected yet. Nothing was saved.')
  }

  return (
    <form
      className="mt-6 rounded-xl border border-white/[.08] bg-[#111827] p-5 sm:p-7"
    >
      <div className="flex items-center gap-4 border-b border-white/[.07] pb-6">
        <div className="grid size-14 place-items-center rounded-full bg-violet-500/20 text-lg font-semibold text-violet-200">
          Y
        </div>
        <div>
          <p className="font-medium text-white">Your profile</p>
          <p className="mt-1 text-sm text-slate-500">Personal information and preferences</p>
        </div>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-200">
          Full name
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1020] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20"
          />
        </label>
        <label className="text-sm font-medium text-slate-200">
          Work email
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@company.com"
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1020] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20"
          />
        </label>
        <label className="text-sm font-medium text-slate-200 sm:col-span-2">
          Role
          <input
            type="text"
            name="role"
            placeholder="e.g. Product engineer"
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1020] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20"
          />
        </label>
        <label className="text-sm font-medium text-slate-200 sm:col-span-2">
          About
          <textarea
            name="bio"
            rows={4}
            placeholder="What are you working on?"
            className="mt-2 w-full resize-y rounded-lg border border-white/10 bg-[#0b1020] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20"
          />
        </label>
      </div>
      <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/[.07] pt-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs leading-5 text-slate-500">
            Saving will be available when account storage is connected.
          </p>
          {message && (
            <p className="mt-2 text-xs text-sky-200" role="status" aria-live="polite">
              {message}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handlePreview}
          className="rounded-lg bg-violet-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-600"
        >
          Save changes
        </button>
      </div>
    </form>
  )
}
