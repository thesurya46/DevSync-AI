'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'

type AccountMode = 'sign-in' | 'sign-up'

export function AccountForm({ mode }: { mode: AccountMode }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [message, setMessage] = useState('')
  const isSignUp = mode === 'sign-up'

  function handlePreview() {
    formRef.current?.reset()
    setMessage(
      isSignUp
        ? 'Account creation is not connected yet. Your details were not sent or saved.'
        : 'Sign-in is not connected yet. Your details were not sent or saved.',
    )
  }

  return (
    <>
      <form ref={formRef} className="space-y-5">
        {isSignUp && (
          <div>
            <label htmlFor="account-name" className="mb-2 block text-sm font-medium text-slate-200">
              Full name
            </label>
            <input
              id="account-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              className="w-full rounded-lg border border-white/10 bg-[#0b1020] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20"
              placeholder="Your name"
            />
          </div>
        )}
        <div>
          <label htmlFor="account-email" className="mb-2 block text-sm font-medium text-slate-200">
            Work email
          </label>
          <input
            id="account-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="w-full rounded-lg border border-white/10 bg-[#0b1020] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20"
            placeholder="you@company.com"
          />
        </div>
        <div>
          <label
            htmlFor="account-password"
            className="mb-2 block text-sm font-medium text-slate-200"
          >
            Password
          </label>
          <input
            id="account-password"
            name="password"
            type="password"
            autoComplete={isSignUp ? 'new-password' : 'current-password'}
            minLength={isSignUp ? 8 : undefined}
            required
            className="w-full rounded-lg border border-white/10 bg-[#0b1020] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20"
            placeholder={isSignUp ? 'At least 8 characters' : 'Enter your password'}
          />
        </div>
        <button
          type="button"
          onClick={handlePreview}
          className="w-full rounded-lg bg-violet-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:ring-offset-2 focus:ring-offset-[#111827]"
        >
          {isSignUp ? 'Create account' : 'Sign in'}
        </button>
      </form>
      {message && (
        <p
          className="mt-4 rounded-lg border border-sky-300/20 bg-sky-300/[.06] px-4 py-3 text-sm leading-5 text-sky-100/90"
          role="status"
          aria-live="polite"
        >
          {message}
        </p>
      )}
      <p className="mt-6 text-center text-sm text-slate-500">
        {isSignUp ? 'Already have an account?' : 'New to DevSync AI?'}{' '}
        <Link
          href={isSignUp ? '/login' : '/register'}
          className="font-medium text-violet-300 hover:text-violet-200"
        >
          {isSignUp ? 'Sign in' : 'Create an account'}
        </Link>
      </p>
    </>
  )
}
