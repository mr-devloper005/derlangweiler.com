import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalLoginForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableReveal } from '@/editable/shell/EditableReveal'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/login', title: 'Login', description: pagesContent.auth.login.metadataDescription })
}

export default function LoginPage() {
  return (
    <EditableSiteShell>
      <main className="bg-[var(--slot4-panel-bg)] text-[var(--slot4-page-text)]">
        <section className="mx-auto grid min-h-[calc(100vh-12rem)] max-w-[var(--editable-container)] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.86fr] lg:px-8">
          <EditableReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--slot4-muted-text)]">{pagesContent.auth.login.badge}</p>
            <h1 className="mt-6 max-w-3xl text-[length:var(--editable-h2)] font-semibold leading-none">{pagesContent.auth.login.title}</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--slot4-muted-text)]">{pagesContent.auth.login.description}</p>
          </EditableReveal>
          <EditableReveal className="rounded-[var(--editable-radius-lg)] border border-[var(--editable-border)] bg-white p-7 shadow-[0_30px_90px_rgba(23,26,32,0.08)] sm:p-9" index={1}>
            <h2 className="text-3xl font-semibold">{pagesContent.auth.login.formTitle}</h2>
            <EditableLocalLoginForm />
            <p className="mt-6 text-sm text-[var(--slot4-muted-text)]">New here? <Link href="/signup" className="inline-flex items-center gap-1 font-semibold text-[var(--slot4-page-text)] underline-offset-4 hover:underline">{pagesContent.auth.login.createCta} <ArrowRight className="h-3.5 w-3.5" /></Link></p>
          </EditableReveal>
        </section>
      </main>
    </EditableSiteShell>
  )
}
