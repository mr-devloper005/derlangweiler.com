import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const uiHiddenTaskKeys = ['profile'] as const

export const isUiHiddenTask = (key: string) => (uiHiddenTaskKeys as readonly string[]).includes(key)

export const globalContent = {
  site: {
    name: slot4BrandConfig.siteName,
    tagline: slot4BrandConfig.tagline || 'Independent reading platform',
    domain: slot4BrandConfig.domain,
    baseUrl: slot4BrandConfig.baseUrl,
  },
  nav: {
    tagline: 'Curated resources library',
    primaryLinks: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
    actions: {
      primary: { label: 'Search resources', href: '/search' },
      secondary: { label: 'Suggest a link', href: '/contact' },
    },
  },
  footer: {
    tagline: 'Resources · Curators',
    description: 'A public library of curated bookmarks, collection shelves, and useful references worth returning to.',
    columns: [
      {
        title: 'Collections',
        links: [
          { label: 'Design', href: '/sbm?category=design' },
          { label: 'Tools', href: '/sbm?category=tools' },
          { label: 'Research', href: '/sbm?category=research' },
          { label: 'Learning', href: '/sbm?category=learning' },
        ],
      },
      {
        title: 'Site',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Contact', href: '/contact' },
        ],
      },
    ],
    bottomNote: 'Collected for slower browsing, sharper decisions, and better saved references.',
  },
  commonLabels: {
    readMore: 'Read more',
    viewAll: 'View all',
    explore: 'Explore',
    latest: 'Latest',
    related: 'Related',
    published: 'Published',
  },
} as const
