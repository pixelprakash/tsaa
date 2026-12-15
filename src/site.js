// All site content lives here. Pages, structured data, sitemap and llms.txt
// are generated from it, so edit a fact once and it changes everywhere.

import { founders, profilePath } from './founders.js'

export const site = {
  url: 'https://tsaa.org',
  name: 'Telangana Sculptors and Artists Association',
  short: 'TSAA',
  founded: '2017',
  description:
    'A community of sculptors, painters, printmakers, photographers, visual artists and designers in Telangana, founded in 2017.',
  email: 'tsaa.artists@gmail.com',
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/telanganasculptorsandartists/' },
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61557418710208' },
    { name: 'YouTube', url: 'https://www.youtube.com/channel/UCAsOgBhQ3e1WPAtVuDICkHQ' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/telangana-sculptors-and-artist-association/' },
  ],
}

export const partner = {
  name: 'Art Community',
  url: 'https://artcommunity.in/',
  onboarding: 'https://artcommunity.in/onboarding-form',
}

export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/artists/', label: 'Artists' },
  { href: '/museum/', label: 'Museum' },
  { href: '/exhibitions/', label: 'Exhibitions' },
  { href: '/about/#mentorship', label: 'Mentorship' },
]

// Telugu names use a subsetted font (public/fonts/tiro-telugu.woff2).
// If you change them, regenerate the subset or the new letters may not join.
export const disciplines = [
  { id: 'sculpture', name: 'Sculpture', te: 'శిల్పం' },
  { id: 'painting', name: 'Painting', te: 'చిత్రలేఖనం' },
  { id: 'printmaking', name: 'Printmaking', te: 'ముద్రణ కళ' },
  { id: 'photography', name: 'Photography', te: 'ఛాయాచిత్రకళ' },
  { id: 'visual-arts', name: 'Visual arts and design', te: 'దృశ్య కళలు' },
]

// Artists with a profile in founders.js link to it.
export const artists = [
  {
    id: 'hothi-baswaraj',
    name: 'Dr. Hothi Baswaraj',
    role: 'Sculptor, painter and co-founder',
    place: 'Hyderabad',
    disciplines: ['sculpture', 'painting'],
  },
  {
    id: 'kota-partha-saradhi',
    name: 'Kota Partha Saradhi',
    role: 'Sculptor and co-founder',
    place: 'Telangana',
    disciplines: ['sculpture'],
  },
  {
    id: 'ganesh-kumar-malthurkar',
    name: 'Ganesh Kumar Malthurkar',
    role: 'Sculptor, researcher and co-founder',
    place: 'Hyderabad',
    disciplines: ['sculpture', 'printmaking'],
    portfolio: 'https://artcommunity.in/artist-directory/gannu',
  },
].map((a) => {
  const profile = founders.find((f) => f.id === a.id)
  return { ...a, bio: a.bio ?? profile?.summary, profile: profile && profilePath(a.id) }
})

export const exhibition = {
  name: '10th Annual TSAA Monsoon Art Exhibition and Sculptors Camp',
  start: '2026-08-15',
  startLabel: '15 August 2026',
  venue: 'State Gallery of Art',
  locality: 'Madhapur, Hyderabad',
  theme: 'Tactile form and regional heritage',
}

export const programmes = [
  {
    id: 'symposium',
    name: 'Telangana Sculpture Symposium and Workshop',
    text: 'A hands-on camp for working in stone and bronze.',
    image: 'symposium',
    alt: 'Engraving of two sculptors working on either side of a carved stone bust.',
  },
  {
    id: 'heritage-walk',
    name: 'Heritage Art Walk and Study Tour',
    text: 'Visits to historic Kakatiya and Deccan sculpture, studied on site.',
    image: 'heritage',
    alt: 'Engraving of visitors walking between the carved halls of a stone temple.',
  },
  {
    id: 'printmaking-workshop',
    name: 'Annual Members Printmaking Workshop',
    text: 'Members cut, ink and print together.',
    image: 'printmaking',
    alt: 'Engraving of two hands working on a print laid flat on a table.',
  },
  {
    id: 'open-call',
    name: 'Emerging Artist Open Call',
    text: 'An invitation to artists at the start of their practice to show their work.',
    image: 'gallery',
    alt: 'Engraving of a group looking at paintings in a gallery.',
  },
]

export const mentorship = [
  {
    name: 'Peer-to-peer mentorship',
    text: 'Artists at different stages meet to look at work in progress and talk it through.',
  },
  {
    name: 'Masterclasses',
    text: 'Senior artists teach technique and professional practice in person.',
  },
  {
    name: 'Grants and space for emerging artists',
    text: 'Support for sculptors, painters, photographers, visual artists and designers who are starting out.',
  },
]

export const objectives = [
  { name: 'Exchange ideas', text: 'Build camaraderie between artists across the visual arts.' },
  { name: 'Nurture new talent', text: 'Give emerging artists guidance from experienced masters.' },
  { name: 'Celebrate heritage', text: 'Preserve and share the sculptural legacy of Telangana and the Deccan.' },
  { name: 'Sustain working artists', text: 'Build an inclusive community that lasts.' },
]

export const isPast = (event) => new Date(event.start) < new Date()
