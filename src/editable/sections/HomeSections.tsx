import Link from 'next/link'
import { ArrowRight, Bookmark, Check, ExternalLink, Globe2, Search, Sparkles } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { CATEGORY_OPTIONS } from '@/lib/categories'
import { pagesContent } from '@/editable/content/pages.content'
import { cleanDomain, getEditableCategory, getEditableExcerpt, getEditableUrl, postHref } from '@/editable/cards/PostCards'
import { EditableReveal } from '@/editable/shell/EditableReveal'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const container = 'mx-auto w-full max-w-[var(--editable-container)] px-4 sm:px-6 lg:px-8'

function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  const out: SitePost[] = []
  for (const post of posts) {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(post)
  }
  return out
}

function categoryOf(post?: SitePost | null) {
  return getEditableCategory(post)
}

const archiveCategoryLinks = CATEGORY_OPTIONS.map((item) => ({
  label: item.name,
  href: `/sbm?category=${item.slug}`,
}))

function ResourceMiniCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  const domain = cleanDomain(getEditableUrl(post))
  return (
    <Link href={href} className="group block rounded-[var(--editable-radius-md)] border border-[var(--editable-border)] bg-white p-5 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_70px_rgba(23,26,32,0.12)]">
      <div className="flex items-center justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--slot4-accent-fill)] text-sm font-semibold text-[var(--slot4-on-accent)]">{String(index + 1).padStart(2, '0')}</span>
        <Globe2 className="h-5 w-5 text-[var(--slot4-muted-text)]" />
      </div>
      <p className="mt-7 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--slot4-muted-text)]">{categoryOf(post)}</p>
      <h3 className="mt-3 line-clamp-2 text-xl font-semibold leading-tight">{post.title}</h3>
      <p className="mt-3 line-clamp-3 text-sm leading-7 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 140)}</p>
      <p className="mt-5 truncate text-xs font-semibold text-[var(--slot4-accent)]">{domain || 'Curated resource'}</p>
    </Link>
  )
}

export function EditableHomeHero({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const spotlight = pool.slice(0, 5)

  return (
    <section className="overflow-hidden bg-white">
      <div className={`${container} py-[var(--editable-section-y)]`}>
        <EditableReveal className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--slot4-muted-text)]">{pagesContent.home.hero.badge}</p>
            <h1 className="mt-6 max-w-5xl text-[length:var(--editable-h1)] font-semibold leading-[0.92]">
              {pagesContent.home.hero.title.join(' ')}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--slot4-muted-text)]">{pagesContent.home.hero.description}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={primaryRoute} className="inline-flex items-center gap-2 rounded-full bg-[var(--slot4-accent-fill)] px-6 py-3 text-sm font-semibold text-[var(--slot4-on-accent)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--slot4-page-text)] hover:text-white">
                Browse collections <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/search" className="inline-flex items-center gap-2 rounded-full border border-[var(--editable-border)] bg-white px-6 py-3 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 hover:border-[var(--slot4-page-text)]">
                Search resources <Search className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="rounded-[var(--editable-radius-lg)] border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-4 sm:p-5">
            <div className="rounded-[1.35rem] bg-[var(--slot4-page-text)] p-5 text-white">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[var(--slot4-accent-fill)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--slot4-on-accent)]">Live shelf</span>
                <Bookmark className="h-5 w-5 text-white/60" />
              </div>
              <div className="mt-8 grid gap-3">
                {spotlight.length ? spotlight.map((post, index) => (
                  <Link key={post.id || post.slug} href={postHref('sbm', post, primaryRoute)} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:bg-white/[0.08]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">{String(index + 1).padStart(2, '0')} · {categoryOf(post)}</p>
                    <h2 className="mt-2 line-clamp-1 text-lg font-semibold">{post.title}</h2>
                  </Link>
                )) : (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-white/60">Fresh resource cards will appear here as the feed fills.</div>
                )}
              </div>
            </div>
          </div>
        </EditableReveal>
      </div>
    </section>
  )
}

export function EditableStoryRail({ primaryRoute }: HomeSectionProps) {
  return (
    <section className="border-y border-[var(--editable-border)] bg-[var(--slot4-accent-fill)]">
      <EditableReveal className={`${container} flex gap-3 overflow-hidden py-5`} index={1}>
        {[...archiveCategoryLinks, ...archiveCategoryLinks].map((item, index) => (
          <Link key={`${item.href}-${index}`} href={item.href || primaryRoute} className="shrink-0 rounded-full border border-[var(--slot4-page-text)]/12 bg-white/40 px-5 py-2 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 hover:bg-white">
            {item.label}
          </Link>
        ))}
      </EditableReveal>
    </section>
  )
}

export function EditableMagazineSplit({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const featured = pool[0]
  const cards = pool.slice(1, 7)

  return (
    <section className="bg-[var(--slot4-panel-bg)]">
      <div className={`${container} py-[var(--editable-section-y)]`}>
        <EditableReveal className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center" index={2}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">Collections that do the sorting</p>
            <h2 className="mt-5 text-[length:var(--editable-h2)] font-semibold leading-none">Useful links, arranged for return visits.</h2>
            <div className="mt-8 grid gap-4">
              {['Domain chips make sources scannable before opening.', 'Collection shelves keep related resources close together.', 'Direct visit actions stay reserved for the resource detail view.'].map((item) => (
                <p key={item} className="flex items-start gap-3 text-base leading-8 text-[var(--slot4-muted-text)]"><Check className="mt-1 h-5 w-5 shrink-0 text-[var(--slot4-accent)]" /> {item}</p>
              ))}
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {featured ? (
              <Link href={postHref('sbm', featured, primaryRoute)} className="group rounded-[var(--editable-radius-lg)] bg-[var(--slot4-page-text)] p-7 text-white transition duration-500 hover:-translate-y-1.5 md:row-span-2">
                <Sparkles className="h-7 w-7 text-[var(--slot4-accent-fill)]" />
                <p className="mt-10 text-xs font-semibold uppercase tracking-[0.22em] text-white/45">{categoryOf(featured)}</p>
                <h3 className="mt-4 text-4xl font-semibold leading-none">{featured.title}</h3>
                <p className="mt-5 text-sm leading-7 text-white/62">{getEditableExcerpt(featured, 170)}</p>
              </Link>
            ) : null}
            {cards.slice(0, 4).map((post, index) => <ResourceMiniCard key={post.id || post.slug} post={post} href={postHref('sbm', post, primaryRoute)} index={index} />)}
          </div>
        </EditableReveal>
      </div>
    </section>
  )
}

const sectionCopy: Record<string, { eyebrow: string; title: string }> = {
  spotlight: { eyebrow: 'Fresh this week', title: 'Newly saved resources' },
  browse: { eyebrow: 'Trending now', title: 'Popular collection shelf' },
  index: { eyebrow: 'Evergreen', title: 'Reference links worth keeping' },
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const sections =
    timeSections.length > 0
      ? timeSections
      : ([
          { key: 'spotlight', posts: posts.slice(0, 8), href: primaryRoute },
          { key: 'browse', posts: posts.slice(8, 16), href: primaryRoute },
          { key: 'index', posts: posts.slice(16, 24), href: primaryRoute },
        ] as Pick<HomeTimeSection, 'key' | 'posts' | 'href'>[])

  const visible = sections.filter((section) => section.posts.length)
  if (!visible.length) return null

  return (
    <>
      <section className="bg-white">
        <div className={`${container} grid gap-5 py-[var(--editable-section-y-tight)] sm:grid-cols-2 lg:grid-cols-4`}>
          {archiveCategoryLinks.map((item, index) => (
            <EditableReveal key={item.href} index={index} className="rounded-[var(--editable-radius-md)] border border-[var(--editable-border)] bg-white p-6 transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(23,26,32,0.1)]">
              <Link href={item.href} className="block">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--slot4-muted-text)]">Collection</p>
                <h2 className="mt-4 text-3xl font-semibold">{item.label}</h2>
                <p className="mt-4 text-sm leading-7 text-[var(--slot4-muted-text)]">A focused shelf for bookmarks that belong together.</p>
              </Link>
            </EditableReveal>
          ))}
        </div>
      </section>
      {visible.map((section, index) => {
        const copy = sectionCopy[section.key] || { eyebrow: 'Discover', title: 'More resources to explore' }
        return (
          <section key={section.key} className={index % 2 === 0 ? 'bg-white' : 'bg-[var(--slot4-panel-bg)]'}>
            <div className={`${container} py-[var(--editable-section-y-tight)]`}>
              <EditableReveal className="flex flex-wrap items-end justify-between gap-5" index={index}>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">{copy.eyebrow}</p>
                  <h2 className="mt-3 text-[length:var(--editable-h3)] font-semibold leading-none">{copy.title}</h2>
                </div>
                <Link href={section.href || primaryRoute} className="inline-flex items-center gap-2 rounded-full border border-[var(--editable-border)] bg-white px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5">
                  View shelf <ArrowRight className="h-4 w-4" />
                </Link>
              </EditableReveal>
              <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {section.posts.slice(0, 8).map((post, cardIndex) => (
                  <EditableReveal key={post.id || post.slug} index={cardIndex}>
                    <ResourceMiniCard post={post} href={postHref(primaryTask, post, primaryRoute)} index={cardIndex} />
                  </EditableReveal>
                ))}
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}

export function EditableHomeCta() {
  return (
    <>
      <section className="bg-[var(--slot4-page-text)] text-white">
        <EditableReveal className={`${container} grid gap-8 py-[var(--editable-section-y-tight)] lg:grid-cols-[1fr_1fr] lg:items-center`} index={1}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">Curated by people who notice useful things</p>
            <h2 className="mt-5 text-[length:var(--editable-h3)] font-semibold leading-none">Public shelves, sharper sources, no noisy identity promotion.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {['Collection-led browsing', 'Verified source cues', 'Direct resource actions'].map((item) => (
              <div key={item} className="rounded-[var(--editable-radius-md)] border border-white/10 p-5 text-sm font-semibold text-white/72">{item}</div>
            ))}
          </div>
        </EditableReveal>
      </section>
      <section className="bg-[var(--slot4-accent-fill)]">
        <EditableReveal className={`${container} py-[var(--editable-section-y-tight)] text-center`} index={2}>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">FAQ</p>
          <div className="mx-auto mt-6 grid max-w-4xl gap-3 text-left">
            {[
              ['What is this library for?', 'Finding curated bookmarks, collections, and reference links without digging through noisy feeds.'],
              ['Can I suggest a resource?', 'Yes. Use the contact page or the publishing workspace when signed in.'],
              ['Where are identity pages?', 'They stay available by direct URL for functionality, but public discovery is focused on resources.'],
            ].map(([question, answer]) => (
              <details key={question} className="rounded-[var(--editable-radius-md)] border border-[var(--editable-border)] bg-white p-5">
                <summary className="cursor-pointer text-lg font-semibold">{question}</summary>
                <p className="mt-3 text-sm leading-7 text-[var(--slot4-muted-text)]">{answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/search" className="inline-flex items-center gap-2 rounded-full bg-[var(--slot4-page-text)] px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">Search the library <Search className="h-4 w-4" /></Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-[var(--slot4-page-text)]/15 bg-white px-7 py-3 text-sm font-semibold transition hover:-translate-y-0.5">Suggest a resource <ExternalLink className="h-4 w-4" /></Link>
          </div>
        </EditableReveal>
      </section>
    </>
  )
}
