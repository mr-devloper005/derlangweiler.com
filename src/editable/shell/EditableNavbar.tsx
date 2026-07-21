'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, LogIn, Menu, PlusCircle, Search, UserPlus, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()

  const authItems = session
    ? [{ label: 'Create', href: '/create' }]
    : [
        { label: 'Login', href: '/login' },
        { label: 'Sign up', href: '/signup' },
      ]

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--editable-border)] bg-white/82 text-[var(--editable-nav-text)] shadow-[0_18px_60px_rgba(23,26,32,0.07)] backdrop-blur-2xl">
      <div className="h-px bg-[linear-gradient(90deg,transparent,rgba(23,26,32,0.16),transparent)]" />
      <nav className="mx-auto flex min-h-[82px] w-full max-w-[var(--editable-container)] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-3 rounded-full border border-transparent py-2 pr-3 transition duration-300 hover:border-[var(--editable-border)] hover:bg-white/70">
          <span className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[var(--editable-border)] bg-[var(--slot4-accent-fill)] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_14px_34px_rgba(23,26,32,0.12)] transition duration-300 group-hover:-translate-y-0.5">
            <span className="absolute inset-1 rounded-full border border-white/70" />
            <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="relative h-10 w-10 object-contain" />
          </span>
          <span className="min-w-0">
            <span className="editable-display block max-w-[240px] truncate text-2xl font-semibold leading-none">{SITE_CONFIG.name}</span>
            <span className="mt-1 hidden max-w-[240px] truncate text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--slot4-muted-text)] sm:block">
              {globalContent.nav.tagline}
            </span>
          </span>
        </Link>

        <div className="ml-8 hidden items-center gap-1 rounded-full border border-[var(--editable-border)] bg-white/72 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.86)] lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition duration-300 ${
                  active
                    ? 'bg-[var(--slot4-page-text)] text-white shadow-[0_10px_28px_rgba(23,26,32,0.18)]'
                    : 'text-[var(--slot4-muted-text)] hover:bg-[var(--slot4-panel-bg)] hover:text-[var(--slot4-page-text)]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <Link
            href="/search"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--editable-border)] bg-white/80 text-[var(--slot4-page-text)] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--slot4-page-text)] hover:shadow-[0_14px_34px_rgba(23,26,32,0.12)]"
            aria-label="Search resources"
          >
            <Search className="h-4 w-4" />
          </Link>
          {session ? (
            <>
              <Link href="/create" className="hidden items-center gap-2 rounded-full border border-[var(--slot4-page-text)] bg-[var(--slot4-page-text)] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_36px_rgba(23,26,32,0.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--slot4-accent-fill)] hover:text-[var(--slot4-page-text)] sm:inline-flex">
                <PlusCircle className="h-4 w-4" /> Create <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <button type="button" onClick={logout} className="hidden rounded-full px-4 py-3 text-sm font-semibold text-[var(--slot4-muted-text)] transition hover:text-[var(--slot4-page-text)] sm:inline-flex">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hidden items-center gap-2 rounded-full border border-[var(--editable-border)] bg-white/72 px-5 py-3 text-sm font-semibold text-[var(--slot4-page-text)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--slot4-page-text)] sm:inline-flex">
                <LogIn className="h-4 w-4" /> Login
              </Link>
              <Link href="/signup" className="hidden items-center gap-2 rounded-full border border-[var(--slot4-page-text)] bg-[var(--slot4-page-text)] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_36px_rgba(23,26,32,0.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--slot4-accent-fill)] hover:text-[var(--slot4-page-text)] sm:inline-flex">
                <UserPlus className="h-4 w-4" /> Sign up <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--editable-border)] bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-[var(--editable-border)] bg-white/92 px-4 py-5 backdrop-blur-2xl lg:hidden">
          <div className="grid gap-2 rounded-[var(--editable-radius-lg)] border border-[var(--editable-border)] bg-white p-3 shadow-[0_24px_70px_rgba(23,26,32,0.12)]">
            {[{ label: 'Home', href: '/' }, ...navItems, { label: 'Search', href: '/search' }, ...authItems].map((item) => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? 'bg-[var(--slot4-page-text)] text-white'
                      : 'text-[var(--slot4-muted-text)] hover:bg-[var(--slot4-panel-bg)] hover:text-[var(--slot4-page-text)]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
            {session ? (
              <button type="button" onClick={() => { logout(); setOpen(false) }} className="rounded-2xl px-4 py-3 text-left text-sm font-semibold text-[var(--slot4-muted-text)] hover:bg-[var(--slot4-panel-bg)]">
                Logout
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </header>
  )
}
