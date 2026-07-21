import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const pagesContent = {
  home: {
    metadata: {
      title: 'Curated resources and bookmark collections',
      description: 'Explore curated bookmarks, collection shelves, and useful resources saved for focused discovery.',
      openGraphTitle: 'Curated resources and bookmark collections',
      openGraphDescription: 'A public library of useful links, collections, and resource shelves.',
      keywords: ['curated resources', 'bookmark collections', 'resource discovery', 'web library'],
    },
    hero: {
      badge: 'Resources · Curators',
      title: ['Curated bookmarks', 'for focused discovery.'],
      description: 'Browse useful links arranged into collections, scan source domains before opening, and return to shelves that keep reference material close at hand.',
      primaryCta: { label: 'Browse collections', href: '/sbm' },
      secondaryCta: { label: 'Search resources', href: '/search' },
      searchPlaceholder: 'Search resources, domains, and collections',
      focusLabel: 'Collection',
      featureCardBadge: 'live shelf',
      featureCardTitle: 'Fresh bookmarks shape the public library.',
      featureCardDescription: 'Recent resources and collection metadata stay central without exposing hidden identity surfaces.',
    },
    intro: {
      badge: 'About the library',
      title: 'Built for saving, comparing, and revisiting useful resources.',
      paragraphs: [
        'The public experience is organized around bookmarks, collection shelves, and resource notes that help visitors decide what to open next.',
        'Each resource keeps the important context visible: collection, source domain, tags, and a direct path to the original reference.',
        'Discovery stays calm and readable so the library feels useful on a quick scan and rewarding during a deeper browse.',
      ],
      sideBadge: 'At a glance',
      sidePoints: [
        'Collection-first browsing for saved links and references.',
        'Source and domain cues before visitors open a resource.',
        'Live resource grids powered by the existing feed.',
        'Quiet motion and modular cards inspired by the reference.',
      ],
      primaryLink: { label: 'Browse collections', href: '/sbm' },
      secondaryLink: { label: 'Search resources', href: '/search' },
    },
    cta: {
      badge: 'Start exploring',
      title: 'Find a useful resource, then follow the source when it fits.',
      description: 'Use collections, search, and source cues to move through the public library without noisy detours.',
      primaryCta: { label: 'Browse Collections', href: '/sbm' },
      secondaryCta: { label: 'Suggest a Resource', href: '/contact' },
    },
    taskSection: {
      heading: 'Latest {label}',
      descriptionSuffix: 'Browse the newest resources in this collection.',
    },
  },
  about: {
    badge: 'About the library',
    title: 'A calmer way to collect useful links.',
    description: `${slot4BrandConfig.siteName} keeps resource discovery organized around collections, source context, and clear next steps.`,
    paragraphs: [
      'The library is designed for people who want fewer noisy feeds and more dependable references. Each saved item is presented with enough context to judge whether it is worth opening.',
      'Collections keep related resources close together, making it easier to compare tools, revisit research, or build a focused reading list.',
    ],
    values: [
      {
        title: 'Collection-first',
        description: 'Shelves and categories make saved resources easier to browse than a flat feed.',
      },
      {
        title: 'Source-aware',
        description: 'Domain chips, tags, and quick facts help visitors understand a resource before leaving the site.',
      },
      {
        title: 'Quietly useful',
        description: 'The interface keeps the focus on bookmarks, summaries, and actions that help people decide faster.',
      },
    ],
  },
  contact: {
    eyebrow: `Contact ${slot4BrandConfig.siteName}`,
    title: 'Suggest a resource or ask about the library.',
    description: 'Send a useful link, request a collection, or share context that would help improve the public resource library.',
    formTitle: 'Send a message',
  },
  search: {
    metadata: {
      title: 'Search',
      description: 'Search resources, domains, topics, and collections across the site.',
    },
    hero: {
      badge: 'Search the library',
      title: 'Find resources by keyword, domain, or collection.',
      description: 'Use keywords, categories, and resource types to discover saved links from the active public library.',
      placeholder: 'Search by keyword, domain, topic, or title',
    },
    resultsTitle: 'Latest searchable resources',
  },
  create: {
    metadata: {
      title: 'Create',
      description: 'Create and submit a resource for the site.',
    },
    locked: {
      badge: 'Curator access',
      title: 'Login to submit a resource.',
      description: 'Use your account to open the publishing workspace and prepare a saved link for the public library.',
    },
    hero: {
      badge: 'Resource workspace',
      title: 'Add a bookmark to the collection.',
      description: 'Choose the public resource type, add source details, and prepare a clear summary with collection context.',
    },
    formTitle: 'Resource details',
    submitLabel: 'Submit resource',
    successTitle: 'Resource submitted successfully.',
  },
  auth: {
    login: {
      metadataDescription: 'Login page for this site.',
      badge: 'Curator access',
      title: 'Welcome back to the resource library.',
      description: 'Login to continue browsing, managing submissions, and adding useful links from your account.',
      formTitle: 'Login',
      submitLabel: 'Continue',
      noAccount: 'No account matched these details. Create an account first, then login.',
      success: 'Login successful. Redirecting...',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Signup page for this site.',
      badge: 'Library access',
      title: 'Create your account and start curating.',
      description: 'Create an account to access the publishing workspace, save details, and submit resources through the site.',
      formTitle: 'Create account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created successfully. Redirecting...',
      loginCta: 'Login',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'Related resources',
      fallbackTitle: 'Resource details',
    },
    listing: {
      relatedTitle: 'Related resources',
      fallbackTitle: 'Resource details',
    },
    image: {
      relatedTitle: 'Related resources',
      fallbackTitle: 'Resource details',
    },
    profile: {
      relatedTitle: 'Related resources',
      fallbackDescription: 'Identity details will appear here once available.',
      visitButton: 'Visit official site',
    },
  },
} as const
