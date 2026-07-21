import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableReveal } from '@/editable/shell/EditableReveal'

export default function AboutPage() {
  return (
    <EditableSiteShell>
      <main className="bg-white text-[var(--slot4-page-text)]">
        <section className="mx-auto max-w-[var(--editable-container)] px-4 py-[var(--editable-section-y)] sm:px-6 lg:px-8">
          <EditableReveal className="grid gap-10 lg:grid-cols-[1fr_0.86fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--slot4-muted-text)]">{pagesContent.about.badge}</p>
              <h1 className="mt-6 text-[length:var(--editable-h2)] font-semibold leading-none">About {SITE_CONFIG.name}</h1>
              <p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--slot4-muted-text)]">{pagesContent.about.description}</p>
            </div>
            <div className="rounded-[var(--editable-radius-lg)] bg-[var(--slot4-accent-fill)] p-8">
              <p className="text-5xl font-semibold leading-none">Resources · Curators</p>
              <p className="mt-5 text-sm leading-7 text-[var(--slot4-muted-text)]">A public bookmarking surface designed for useful links, source context, and focused shelves.</p>
            </div>
          </EditableReveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <EditableReveal className="rounded-[var(--editable-radius-lg)] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-8 lg:p-10" index={1}>
              <div className="space-y-5 text-base leading-8 text-[var(--slot4-muted-text)]">
                {pagesContent.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </EditableReveal>
            <div className="grid gap-5">
              {pagesContent.about.values.map((value, index) => (
                <EditableReveal key={value.title} className="rounded-[var(--editable-radius-md)] border border-[var(--editable-border)] bg-white p-6" index={index + 2}>
                  <h2 className="text-2xl font-semibold">{value.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--slot4-muted-text)]">{value.description}</p>
                </EditableReveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
