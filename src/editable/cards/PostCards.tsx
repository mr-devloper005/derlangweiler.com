import Link from 'next/link'
import { ArrowRight, Clock3, ExternalLink, Globe2 } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { TaskKey } from '@/lib/site-config'
import { editableDesignContract as dc, editablePalette as pal } from '@/editable/layouts/design-contract'

export function getEditablePostImage(post?: SitePost | null) {
  const media = Array.isArray(post?.media) ? post?.media : []
  const mediaUrl = media.find((item) => typeof item?.url === 'string' && item.url)?.url
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  const images = Array.isArray(content.images) ? content.images : []
  const contentImage = images.find((url): url is string => typeof url === 'string' && Boolean(url))
  const logo = typeof content.logo === 'string' ? content.logo : ''
  return mediaUrl || contentImage || logo || '/placeholder.svg?height=900&width=1400'
}

export function toPlainText(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function getEditableExcerpt(post?: SitePost | null, limit = 150) {
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  const raw =
    (typeof content.description === 'string' && content.description) ||
    (typeof content.summary === 'string' && content.summary) ||
    (typeof post?.summary === 'string' && post.summary) ||
    (typeof content.body === 'string' && content.body) ||
    (typeof content.excerpt === 'string' && content.excerpt) ||
    ''
  const clean = toPlainText(raw)
  return clean.length > limit ? `${clean.slice(0, limit).trim()}...` : clean
}

export function getEditableCategory(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  return (typeof content.category === 'string' && content.category) || post?.tags?.[0] || 'Collection'
}

export function getEditableUrl(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  return ['website', 'url', 'link'].map((key) => content[key]).find((value): value is string => typeof value === 'string' && Boolean(value.trim())) || ''
}

export function cleanDomain(value: string) {
  return value.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/.*$/, '')
}

export function postHref(task: TaskKey, post: SitePost, route = `/${task}`) {
  return `${route}/${post.slug}`
}

export function EditorialFeatureCard({ post, href, label = 'Featured resource' }: { post: SitePost; href: string; label?: string }) {
  const domain = cleanDomain(getEditableUrl(post))
  return (
    <Link href={href} className={`group block min-w-0 overflow-hidden ${dc.surface.dark} ${dc.motion.lift}`}>
      <div className="relative min-h-[520px] p-6 sm:p-8 lg:min-h-[620px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(244,252,214,0.28),transparent_34%),linear-gradient(135deg,#171a20,#242832)]" />
        <div className="relative z-10 flex h-full min-h-[460px] flex-col justify-between lg:min-h-[560px]">
          <div className="flex items-center justify-between gap-4">
            <span className="rounded-full bg-[var(--slot4-accent-fill)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--slot4-on-accent)]">{label}</span>
            {domain ? <span className="truncate text-sm text-white/50">{domain}</span> : null}
          </div>
          <div>
            <h3 className="max-w-3xl text-5xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-7xl">{post.title}</h3>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/68">{getEditableExcerpt(post, 190)}</p>
            <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[var(--slot4-page-text)]">
              Open shelf <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export function RailPostCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  const domain = cleanDomain(getEditableUrl(post))
  return (
    <Link href={href} className={`group ${dc.layout.minRailCard} block overflow-hidden ${dc.surface.card} ${dc.motion.lift}`}>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--slot4-accent-fill)] text-sm font-semibold text-[var(--slot4-on-accent)]">{String(index + 1).padStart(2, '0')}</span>
          <Globe2 className="h-5 w-5 text-[var(--slot4-muted-text)]" />
        </div>
        <p className={`mt-8 ${dc.type.eyebrow}`}>{getEditableCategory(post)}</p>
        <h3 className={`mt-3 line-clamp-3 text-2xl font-semibold leading-tight ${pal.panelText}`}>{post.title}</h3>
        <p className={`mt-4 line-clamp-3 text-sm leading-7 ${pal.softMutedText}`}>{getEditableExcerpt(post, 135)}</p>
        {domain ? <p className="mt-5 truncate text-xs font-semibold text-[var(--slot4-accent)]">{domain}</p> : null}
      </div>
    </Link>
  )
}

export function CompactIndexCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className={`group block min-w-0 ${dc.surface.soft} p-5 ${dc.motion.lift}`}>
      <div className="flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--slot4-page-text)] text-xs font-semibold text-white">{index + 1}</span>
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--slot4-muted-text)]"><Clock3 className="h-3.5 w-3.5" /> {getEditableCategory(post)}</p>
          <h3 className={`mt-2 line-clamp-2 text-xl font-semibold leading-tight ${pal.panelText}`}>{post.title}</h3>
          <p className={`mt-2 line-clamp-2 text-sm leading-6 ${pal.softMutedText}`}>{getEditableExcerpt(post, 105)}</p>
        </div>
      </div>
    </Link>
  )
}

export function ArticleListCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  const domain = cleanDomain(getEditableUrl(post))
  return (
    <Link href={href} className={`group grid min-w-0 gap-5 overflow-hidden ${dc.surface.card} p-5 ${dc.motion.lift} sm:grid-cols-[72px_minmax(0,1fr)]`}>
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--slot4-accent-fill)] text-sm font-semibold text-[var(--slot4-on-accent)]">{String(index + 1).padStart(2, '0')}</span>
      <div className="min-w-0">
        <p className={`${dc.type.eyebrow}`}>{getEditableCategory(post)}</p>
        <h2 className={`mt-3 line-clamp-3 text-2xl font-semibold leading-tight ${pal.panelText} sm:text-3xl`}>{post.title}</h2>
        <p className={`mt-4 line-clamp-3 text-sm leading-7 ${pal.softMutedText}`}>{getEditableExcerpt(post, 180)}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--slot4-page-text)]">
          {domain || 'View resource'} <ExternalLink className="h-4 w-4" />
        </span>
      </div>
    </Link>
  )
}
