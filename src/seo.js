import { founders, profilePath } from './founders.js'
import { artistCount, show, titleOf, works } from './museum.js'
import { artists, ecosystem, exhibition, interviews, partner, photos, programmes, reel, site } from './site.js'

const abs = (path) => new URL(path, site.url).href
const orgId = abs('/#organization')

const person = (a) => ({
  '@type': 'Person',
  '@id': abs(a.profile ? `${a.profile}#person` : `/artists/#${a.id}`),
  name: a.name,
  ...(a.profile && { url: abs(a.profile) }),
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

const event = {
  '@type': 'ExhibitionEvent',
  name: exhibition.name,
  startDate: exhibition.start,
  description: `Theme: ${exhibition.theme}.`,
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: exhibition.venue,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Madhapur',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
  },
  organizer: { '@id': orgId },
  image: abs('/og.png'),
}

const founderPage = (f) => ({
  path: profilePath(f.id),
  name: f.name,
  parent: { name: 'Artists', path: '/artists/' },
  title: `${f.name}, ${f.craft.split(/ and |,/)[0].toLowerCase()} | TSAA`,
  description: `${f.office} of TSAA. ${f.summary}`,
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
      ...(f.sameAs.length && { sameAs: f.sameAs }),
    },
  ],
})

const groupShow = {
  '@type': 'ExhibitionEvent',
  '@id': abs('/museum/#show'),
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
    '@id': abs(`/museum/#${w.id}`),
    name: w.title ?? `Untitled, by ${w.artist}`,
    creator: { '@type': 'Person', name: w.artist },
    ...(w.medium && { artMedium: w.medium }),
    ...(w.size && { size: w.size }),
    image: abs(`/museum/${w.id}.webp`),
  })),
}

// interactive: ship React to the browser. Other pages are plain HTML and CSS.
export const pages = [
  {
    path: '/',
    name: 'Home',
    title: 'TSAA | Telangana Sculptors and Artists Association',
    description:
      'TSAA is a community of sculptors, painters, printmakers, photographers and designers in Telangana. See the artists, exhibitions and mentorship.',
    graph: [{ '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: site.name, inLanguage: 'en-IN', publisher: { '@id': orgId } }],
  },
  {
    path: '/artists/',
    name: 'Artists',
    title: 'Artists and portfolios | TSAA',
    description: 'Find TSAA sculptors and visual artists in Telangana by name, medium or place, and see their portfolios on Art Community.',
    interactive: true,
    type: 'CollectionPage',
    graph: [{ '@type': 'ItemList', itemListElement: artists.map((a, i) => ({ '@type': 'ListItem', position: i + 1, item: person(a) })) }],
  },
  ...founders.map(founderPage),
  {
    path: '/museum/',
    name: 'Museum',
    title: 'Online museum: Heritage Horizons | TSAA',
    description: `Walk along ${works.length} paintings, prints, photographs and sculptures by ${artistCount} artists from the TSAA show at Salar Jung Museum, Hyderabad, April 2024.`,
    interactive: true,
    type: 'CollectionPage',
    graph: [groupShow],
  },
  {
    path: '/exhibitions/',
    name: 'Exhibitions',
    title: 'Exhibitions and workshops in Hyderabad | TSAA',
    description: 'The annual TSAA Monsoon Art Exhibition in Hyderabad, plus sculpture camps, heritage walks, printmaking workshops and open calls.',
    graph: [event],
  },
  {
    path: '/media/',
    name: 'Media',
    title: 'Photos, news and videos | TSAA',
    description: 'Photos from TSAA exhibitions, heritage walks and events in Hyderabad, video interviews with artists from across India, and news coverage.',
    type: 'CollectionPage',
    graph: [
      ...photos.map((p) => ({ '@type': 'ImageObject', contentUrl: abs(`/hero/${p.file}.webp`), caption: p.caption, description: p.alt, width: p.w, height: p.h })),
      ...interviews.map((v) => ({
        '@type': 'VideoObject', name: `Voice of Indian Art: ${v.name}`, description: `Interview with ${v.name}, ${v.medium.toLowerCase()}, ${v.place}, filmed at India Art Festival 2026.`,
        thumbnailUrl: abs(`/interviews/${v.id}.webp`), uploadDate: v.date, url: reel(v.id), embedUrl: `${reel(v.id)}embed/`,
        publisher: { '@type': 'Organization', name: partner.name, url: partner.url },
      })),
    ],
  },
  {
    path: '/about/',
    name: 'About',
    title: 'About, mentorship and co-founders | TSAA',
    description: 'What the Telangana Sculptors and Artists Association works towards, how its mentorship runs, and the artists who founded it in 2017.',
    type: 'AboutPage',
  },
  {
    path: '/contact/',
    name: 'Contact',
    title: 'Contact us | TSAA',
    description: 'Email the Telangana Sculptors and Artists Association about exhibitions, events, partnerships or membership, or follow us on social media.',
    type: 'ContactPage',
  },
  {
    path: '/join/',
    name: 'Join',
    title: 'Join the association | TSAA',
    description: 'TSAA welcomes sculptors, painters, printmakers, photographers, visual artists and designers working in Telangana.',
  },
]

export const notFound = { path: '/404/', title: 'Page not found | TSAA', description: 'This page does not exist.', noindex: true }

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
  if (page.path !== '/') {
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
    `<link rel="alternate" type="text/markdown" href="${page.path}index.md" />`,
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

export const sitemap = () =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${abs(p.path)}</loc></url>`)
    .join('\n')}\n</urlset>\n`

export const robots = () => `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`

export const llms = () => `# ${site.name} (${site.short})

> ${site.description}

Every page is also available as Markdown at the links below.

## Pages

${pages.map((p) => `- [${p.name}](${abs(`${p.path}index.md`)}): ${p.description}`).join('\n')}

## Works in the online museum

${works.map((w) => `- ${[titleOf(w), w.artist, w.medium, w.size].filter(Boolean).join(', ')}`).join('\n')}

## Programmes

${programmes.map((p) => `- ${p.name}: ${p.text}`).join('\n')}

## Related

- [${partner.name}](${partner.url}): partner directory that hosts artist portfolios
- Ecosystem partners: ${ecosystem.map((p) => p.name).join('; ')}
`
