import { founders, profilePath } from './founders.js'
import { languages, plain, t, to } from './i18n.js'
import { artistCount, show, works } from './museum.js'
import { artists, conversations, interviews, partner, photos, reel, site, video, videoEmbed } from './site.js'

const abs = (path) => new URL(path, site.url).href
// An English page, whichever language is being built
const english = (path) => abs(to(path, 'en'))
const orgId = abs('/#organization')

const person = (a) => ({
  '@type': 'Person',
  '@id': english(a.profile ? `${a.profile}#person` : `/about/#${a.id}`),
  name: a.name,
  ...(a.profile && { url: english(a.profile) }),
  jobTitle: a.role,
  ...(a.portfolio && { sameAs: [a.portfolio] }),
})

const organization = {
  '@type': 'Organization',
  '@id': orgId,
  name: site.name,
  alternateName: site.short,
  url: abs('/'),
  logo: abs('/logo.png'),
  description: site.description,
  foundingDate: site.founded,
  areaServed: { '@type': 'State', name: 'Telangana' },
  founder: artists.filter((a) => a.role.includes('co-founder')).map(person),
  ...(site.email && { email: site.email }),
  ...(site.socials.length && { sameAs: site.socials.map((s) => s.url) }),
}

const founderPage = (f) => ({
  path: to(profilePath(f.id)),
  name: f.name,
  parent: { name: 'About', path: '/about/' },
  title: t(`{name}, ${f.craft.split(/ and |,/)[0].toLowerCase()} | TSAA`, f),
  description: t('{office} of TSAA. {summary}', { office: t(f.office), summary: t(f.summary) }),
  type: 'ProfilePage',
  image: `/founders/${f.id}.webp`,
  entity: abs(`${profilePath(f.id)}#person`),
  graph: [
    {
      '@type': 'Person',
      '@id': abs(`${profilePath(f.id)}#person`),
      name: f.name,
      ...(f.alternateName && { alternateName: f.alternateName }),
      url: abs(profilePath(f.id)),
      image: abs(`/founders/${f.id}.webp`),
      jobTitle: f.craft.split(', also')[0],
      description: f.summary,
      ...(f.born && { birthDate: f.born }),
      memberOf: { '@id': orgId },
      alumniOf: f.alumniOf.map((name) => ({ '@type': 'CollegeOrUniversity', name })),
      award: f.sections.filter((s) => s.awards).flatMap((s) => s.records.map(([year, text]) => `${text} (${year})`)),
      ...((f.website || f.sameAs.length) && { sameAs: [f.website, ...f.sameAs].filter(Boolean) }),
    },
  ],
})

const groupShow = {
  '@type': 'ExhibitionEvent',
  '@id': english('/museum/#show'),
  name: `${show.name}: ${show.event}`,
  startDate: show.start,
  endDate: show.end,
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Museum',
    name: show.venue,
    address: { '@type': 'PostalAddress', addressLocality: show.city, addressRegion: 'Telangana', addressCountry: 'IN' },
  },
  organizer: { '@id': orgId },
  image: abs(`/museum/${works[0].id}.webp`),
  workFeatured: works.map((w) => ({
    '@type': 'VisualArtwork',
    '@id': english(`/museum/#${w.id}`),
    name: w.title ?? `Untitled, by ${w.artist}`,
    creator: { '@type': 'Person', name: w.artist },
    ...(w.medium && { artMedium: w.medium }),
    ...(w.size && { size: w.size }),
    image: abs(`/museum/${w.id}.webp`),
  })),
}

// interactive: ship React to the browser. Other pages are plain HTML and CSS.
export const makePages = () => [
  {
    path: to('/'),
    name: 'Home',
    title: t('TSAA | Telangana Sculptors and Artists Association'),
    description: t('TSAA is a community of sculptors, painters, printmakers, photographers and designers in Telangana. See the artists, exhibitions and mentorship.'),
    graph: [{ '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: site.name, inLanguage: 'en-IN', publisher: { '@id': orgId } }],
  },
  ...founders.map(founderPage),
  {
    path: to('/museum/'),
    name: 'TSAA Gallery',
    title: t('TSAA Gallery: Heritage Horizons'),
    description: t('Walk along {works} paintings, prints, photographs and sculptures by {artists} artists from the TSAA show at Salar Jung Museum, Hyderabad.', { works: works.length, artists: artistCount }),
    interactive: true,
    type: 'CollectionPage',
    graph: [groupShow],
  },
  {
    path: to('/exhibitions/'),
    name: 'Exhibitions',
    title: t('Exhibitions and workshops in Hyderabad | TSAA'),
    description: t('The annual TSAA art exhibition in Hyderabad, plus an artist residency at Hampi, art camps, heritage walks and collaborative programmes.'),
  },
  {
    path: to('/media/'),
    name: 'Media',
    title: t('Photos, news and videos | TSAA'),
    description: t('Photos from TSAA exhibitions, heritage walks and events in Hyderabad, video interviews with artists from across India, and news coverage.'),
    type: 'CollectionPage',
    graph: [
      ...photos.map((p) => ({ '@type': 'ImageObject', contentUrl: abs(`/hero/${p.file}.webp`), caption: p.caption, description: p.alt, width: p.w, height: p.h })),
      ...interviews.map((v) => ({
        '@type': 'VideoObject', name: `Voice of Indian Art: ${v.name}`, description: `Interview with ${v.name}, ${v.medium.toLowerCase()}, ${v.place}, filmed at India Art Festival 2026.`,
        thumbnailUrl: abs(`/interviews/${v.id}.webp`), uploadDate: v.date, url: reel(v.id), embedUrl: `${reel(v.id)}embed/`,
        publisher: { '@type': 'Organization', name: partner.name, url: partner.url },
      })),
      ...conversations.map((v) => ({
        '@type': 'VideoObject', name: `Canvas Conversations: ${v.name}`, description: `Ganesh Kumar Malthurkar interviews ${v.name}. ${v.topic}.`,
        thumbnailUrl: abs(`/interviews/${v.id}.webp`), uploadDate: v.date, duration: `PT${v.minutes}M`, url: video(v.id), embedUrl: videoEmbed(v.id),
        publisher: { '@type': 'Organization', name: 'Design With Tejj', url: 'https://www.youtube.com/@DesignWithTejj' },
      })),
    ],
  },
  {
    path: to('/about/'),
    name: 'About',
    title: t('About, mentorship and co-founders | TSAA'),
    description: t('What the Telangana Sculptors and Artists Association works towards, how its mentorship runs, and the artists who founded it in 2017.'),
    type: 'AboutPage',
  },
  {
    path: to('/contact/'),
    name: 'Contact',
    title: t('Contact and join us | TSAA'),
    description: t('Write to the Telangana Sculptors and Artists Association, join as an artist or designer, meet members on WhatsApp, or follow us on social media.'),
    type: 'ContactPage',
  },
]

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function head(page) {
  const tags = [`<title>${esc(page.title)}</title>`, `<meta name="description" content="${esc(page.description)}" />`]
  if (page.noindex) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ')

  const url = abs(page.path)
  const graph = [
    organization,
    { '@type': page.type ?? 'WebPage', '@id': url, url, name: page.title, description: page.description, inLanguage: 'en-IN', [page.entity ? 'mainEntity' : 'about']: { '@id': page.entity ?? orgId } },
    ...(page.graph ?? []),
  ]
  if (plain(page.path) !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { name: 'Home', item: abs('/') },
        page.parent && { name: page.parent.name, item: abs(page.parent.path) },
        { name: page.name, item: url },
      ].filter(Boolean).map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
    })
  }
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
  return [
    ...tags,
    `<link rel="canonical" href="${url}" />`,
    ...languages.map((l) => `<link rel="alternate" hreflang="${l.html}" href="${abs(to(plain(page.path), l.code))}" />`),
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${abs(page.image ?? '/og.png')}" />`,
    `<meta property="og:image:alt" content="${esc(page.image ? page.name : 'TSAA, with an engraving of sculptors carving stone')}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ')
}

export const notFound = { path: '/404/', title: 'Page not found | TSAA', description: 'This page does not exist.', noindex: true }

export const sitemap = (pages) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${abs(p.path)}</loc></url>`)
    .join('\n')}\n</urlset>\n`

export const llms = (pages) => `# ${site.name} (${site.short})

> ${site.description}

Every page is also available as Markdown at the links below.

## Pages

${pages.map((p) => `- [${p.name}](${abs(`${p.path}index.md`)}): ${p.description}`).join('\n')}

## Works in the TSAA Gallery

${works.map((w) => `- ${[w.title ?? 'Untitled', w.artist, w.medium, w.size].filter(Boolean).join(', ')}`).join('\n')}
`

export const robots = () => `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`
