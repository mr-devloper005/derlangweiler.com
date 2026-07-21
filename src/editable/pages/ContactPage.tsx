'use client'

import { Bookmark, Mail, Search, Sparkles } from 'lucide-react'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableReveal } from '@/editable/shell/EditableReveal'

const lanes = [
  { icon: Bookmark, title: 'Resource suggestions', body: 'Send links, tools, references, and shelves that would make the library more useful.' },
  { icon: Search, title: 'Collection requests', body: 'Ask for a focused collection when a topic needs better saved-resource coverage.' },
  { icon: Sparkles, title: 'Curator support', body: 'Share context, fixes, and organization notes for links already in the library.' },
]

export default function ContactPage() {
  return (
    <EditableSiteShell>
      <main className="bg-white text-[var(--slot4-page-text)]">
        <section className="mx-auto max-w-[var(--editable-container)] px-4 py-[var(--editable-section-y)] sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <EditableReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--slot4-muted-text)]">{pagesContent.contact.eyebrow}</p>
              <h1 className="mt-6 text-[length:var(--editable-h2)] font-semibold leading-none">{pagesContent.contact.title}</h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--slot4-muted-text)]">{pagesContent.contact.description}</p>
              <div className="mt-9 grid gap-4">
                {lanes.map((lane, index) => (
                  <EditableReveal key={lane.title} className="rounded-[var(--editable-radius-md)] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-5" index={index + 1}>
                    <lane.icon className="h-5 w-5 text-[var(--slot4-accent)]" />
                    <h2 className="mt-3 text-xl font-semibold">{lane.title}</h2>
                    <p className="mt-2 text-sm leading-7 text-[var(--slot4-muted-text)]">{lane.body}</p>
                  </EditableReveal>
                ))}
              </div>
            </EditableReveal>

            <EditableReveal className="rounded-[var(--editable-radius-lg)] border border-[var(--editable-border)] bg-white p-7 shadow-[0_30px_90px_rgba(23,26,32,0.08)]" index={1}>
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--slot4-accent-fill)]"><Mail className="h-5 w-5" /></span>
                <h2 className="text-3xl font-semibold">{pagesContent.contact.formTitle}</h2>
              </div>
              <EditableContactLeadForm />
            </EditableReveal>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
