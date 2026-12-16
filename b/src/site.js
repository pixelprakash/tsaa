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
  email: 'contact@tsaa.org.in',
  // Invite to the TSAA General group. If it is ever reset, also replace public/images/whatsapp-group.webp.
  whatsapp: 'https://chat.whatsapp.com/DxOTVIXAzd51ByjzK2xKU6?mode=gi_t',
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
  instagram: 'https://www.instagram.com/art_community_india/',
  onboarding: 'https://artcommunity.in/onboarding-form',
}

// Photos for the home page hero and the Media page, in order. For each one, put `<file>.webp` (up to 1920 px
// wide) and `<file>-sm.webp` (800 px wide) in public/hero.
// `focus` (0 top, 100 bottom) sets which part stays in view when the hero crops a tall photo.
// `clip` marks a short silent video and gives its length in seconds: add <file>.mp4 and
// <file>-sm.mp4 beside the still.
// `mediaOnly` keeps an item on the Media page but out of the hero.
export const photos = [
  {
    file: 'telangana-art-show', w: 1920, h: 1442, focus: 85,
    caption: 'Telangana Art Group Show 2024, State Art Gallery, Hyderabad',
    alt: 'Artists and guests, some wearing silk shawls, holding up the show’s booklet around a lit brass lamp in front of a TSAA banner.',
  },
  {
    mediaOnly: true, file: 'charminar-group', w: 1440, h: 1080, focus: 80, clip: 4.5,
    caption: 'Hyderabad Heritage Walk at Charminar, 14 April 2024',
    alt: 'A large group of walkers, school students and artists on steps beneath a tall arch, holding a World Heritage Day 2024 banner.',
  },
  {
    mediaOnly: true, file: 'world-heritage-day-2024', w: 1280, h: 853,
    caption: 'World Heritage Day programme, Salar Jung Museum, April 2024',
    alt: 'Guests and organisers standing in a row on stage in front of a banner with partner logos, with bouquets on the table.',
  },
  {
    mediaOnly: true, file: 'heritage-walk-artists', w: 1440, h: 1080, focus: 75, clip: 4.4,
    caption: 'Gathering for the Hyderabad Heritage Walk, Charminar, April 2024',
    alt: 'Walkers standing together beside a carved stone wall and lattice window, with a minaret and the city behind them.',
  },
  {
    file: 'museum-day-2024', w: 1920, h: 860,
    caption: 'International Museum Day 2024, Salar Jung Museum',
    alt: 'Artists and guests on stage beside an International Museum Day 2024 banner, with those in the front row holding certificates.',
  },
  {
    file: 'heritage-walk-2024', w: 1280, h: 853,
    caption: 'Hyderabad Heritage Walk, Charminar to Chowmahalla, 14 April 2024',
    alt: 'Artists and organisers in a palace courtyard, holding a World Heritage Day banner for the walk from Charminar to Chowmahalla.',
  },
  {
    file: 'art-design-2024', w: 1280, h: 854, focus: 0,
    caption: 'Art + Design, World Heritage Day celebrations, Salar Jung Museum, 20 April 2024',
    alt: 'Collage from the Art + Design event: the poster, its launch on stage, a talk to a full hall, a guest trying a mixed reality headset, two people sketching, and Charminar.',
  },
  {
    // Event name and date to be confirmed by TSAA
    file: 'gallery-group', w: 1920, h: 1280, focus: 90,
    caption: 'Artists and visitors at an exhibition',
    alt: 'A large group smiling for a photo in an exhibition hall, some standing and some sitting on the floor, with framed pictures on the walls behind them.',
  },
]

// "Voice of Indian Art" interviews on Art Community's Instagram, newest first. `id` is the
// last part of the reel's address; its cover goes in public/interviews/<id>.webp.
export const interviews = [
  { id: 'DgUXwfDIXC5', name: 'Kishore Korasala', medium: 'Painting', place: 'Hyderabad', date: '2026-11-29' },
  { id: 'DaDMhl9BBbt', name: 'Anita Raj', medium: 'Painting', place: 'Rajasthan', date: '2026-06-26' },
  { id: 'DZTpmtRBYvO', name: 'Sujith Kumar', medium: 'Painting', place: 'Karnataka', date: '2026-06-07' },
  { id: 'DZPNa-9h7h0', name: 'Gautam Patole', medium: 'Painting', place: 'Mumbai', date: '2026-06-06' },
  { id: 'DY6XiNyBIIJ', name: 'Pankaj Bawdekar', medium: 'Painting', place: 'Mumbai', date: '2026-05-28' },
  { id: 'DYoYhMTBbtX', name: 'Praveena Parepalli', medium: 'Painting', place: 'Mumbai', date: '2026-05-21' },
  { id: 'DYW1aBpBeh8', name: 'Ramdas Lobhi', medium: 'Painting', place: 'Maharashtra', date: '2026-05-15' },
  { id: 'DYHUDh_hzVf', name: 'Ajit', medium: 'Painting', place: 'Chennai', date: '2026-05-09' },
  { id: 'DX1pfrZBMJ0', name: 'M. Narayan', medium: 'Painting', place: 'Maharashtra', date: '2026-05-02' },
  { id: 'DX0qLrmBx76', name: 'Chaitanya Latha', medium: 'Painting', place: 'Hyderabad', date: '2026-05-01' },
  { id: 'DXqR4DsASL0', name: 'Shankar Paamarthy', medium: 'Cartoons', place: 'Hyderabad', date: '2026-04-27' },
  { id: 'DXleE10Eb_o', name: 'Arshiya Chawla', medium: 'Painting', place: 'New Delhi', date: '2026-04-25' },
]
export const reel = (id) => `https://www.instagram.com/reel/${id}/`

// "Canvas Conversations": interviews by Ganesh Kumar Malthurkar on the Design With Tejj YouTube channel,
// as embedded on ganeshmalthurkar.com/leadership. `id` is the YouTube id; covers are in public/interviews.
export const conversations = [
  { id: '8tuzGRR-bDc', name: 'Praveena Parepalli', topic: 'Art and emotions', minutes: 18, date: '2025-04-07' },
  { id: '2Kq6CFdZfxE', name: 'Rajiv Malayil', topic: 'Art and late-blooming creativity', minutes: 19, date: '2025-04-12' },
  { id: 'YH85lf4dzAc', name: 'Dr. Avani Rao Gandra', topic: 'Art, ecology and social change', minutes: 28, date: '2025-04-17' },
  { id: '4TjZ22zmX4g', name: 'P Gnana, Gnani Arts', topic: 'Abstract art, and South Indian artists abroad', minutes: 14, date: '2025-04-23' },
  { id: 'ifN90C9a7Po', name: 'Karan Singh', topic: 'Pichwai painting', minutes: 11, date: '2025-05-10' },
  { id: 'oPT4Z_jNY3g', name: 'Yuvraj Patil', topic: 'Monks in charcoal', minutes: 12, date: '2025-05-18' },
]
export const video = (id) => `https://www.youtube.com/watch?v=${id}`
export const videoEmbed = (id) => `https://www.youtube-nocookie.com/embed/${id}`

export const press = [
  {
    title: 'This Hyderabad exhibition celebrated Basava through 30 years of art',
    source: 'The Siasat Daily',
    date: '2026-07-30',
    day: '30 July 2026',
    url: 'https://www.siasat.com/this-hyderabad-exhibition-celebrated-basava-through-30-years-of-art-3516140/',
  },
  {
    title: 'Welcoming the India Art Festival to Hyderabad: A Celebration of Artistic Diversity',
    source: 'Colour Canvas, New Delhi',
    date: '2024-06-16',
    day: '16 to 30 June 2024',
    text: 'Ganesh (Gannu), vice president of TSAA, writes about the first India Art Festival in Hyderabad.',
    url: '/press/colour-canvas-2024.webp',
    clipping: { src: '/press/colour-canvas-2024-sm.webp', w: 2000, h: 1391, alt: 'Newspaper page with the article, a portrait of its author and two photos from the festival opening.' },
  },
]

// Newspaper cuttings about one event. `meaning` translates a Telugu headline; dates and pages are as
// printed on the cuttings. They name the artists but don't mention TSAA, so the text doesn't either.
export const musiWalk = {
  name: 'Musi River and Heritage Interface Walk',
  text: 'On 27 April 2024, about 60 people walked along the Musi with ICOMOS India and the Deccan Heritage Academy Trust. Artists Laxmi Narayana and Ganesh were among them.',
  cuttings: [
    {
      title: 'Over 60 people take part in Musi Walk',
      source: 'Telangana Today', date: '2024-04-29', day: '29 April 2024', page: 2,
      image: '/press/musi-walk-telangana-today.webp', w: 898, h: 1367,
    },
    {
      title: 'పాతబస్తీలో మూసీనది వెంబడి హెరిటేజ్ వాక్', meaning: 'A heritage walk along the Musi in the Old City',
      source: 'Vaartha', date: '2024-04-28', day: '28 April 2024', page: 2,
      image: '/press/musi-walk-vaartha.webp', w: 1064, h: 739,
    },
    {
      title: 'మూసీ రివర్... హెరిటేజ్ ఇంటర్ ఫేస్ వాక్', meaning: 'Musi River heritage interface walk',
      source: 'Kalam Nigha', date: '2024-04-28', day: '28 April 2024', page: 8,
      image: '/press/musi-walk-kalam-nigha.webp', w: 487, h: 957,
    },
    {
      title: 'వారసత్వ సంపదను పరిరక్షించుకోవాలి', meaning: 'We must protect our heritage',
      source: 'Praja Darbar', date: '2024-04-28', day: '28 April 2024', page: 2,
      image: '/press/musi-walk-praja-darbar.webp', w: 1099, h: 740,
    },
    {
      title: 'మూసీ నదితో హైదరాబాదీలకు విడదీయరాని బంధం', meaning: 'Hyderabadis’ unbreakable bond with the Musi',
      source: 'Visalaandhra', date: '2024-04-27', day: '27 April 2024', page: 6,
      image: '/press/musi-walk-visalaandhra.webp', w: 659, h: 1104,
    },
  ],
}

// Logos are from the cover of the 2024 Heritage Horizons booklet, except the State
// Gallery's and Telangana Tourism's, from stategalleryofart.telangana.gov.in,
// IIT Hyderabad's, from iith.ac.in, and Mindi Productions' and Creativee Community's, supplied as files.
// An entry without a logo is shown by name; add `logo`, `w` and `h` once there is a file.
export const ecosystem = [
  { name: 'Salar Jung Museum, Hyderabad', logo: 'salar-jung-museum', w: 299, h: 300 },
  { name: 'Chitramayee State Gallery of Art, Telangana', logo: 'state-gallery-of-art', w: 600, h: 286 },
  { name: 'Telangana Tourism', logo: 'telangana-tourism', w: 449, h: 300 },
  { name: 'Department of Language and Culture, Telangana' },
  { name: 'ICOMOS India, Council on Monuments and Sites', logo: 'icomos-india', w: 600, h: 193 },
  { name: 'Deccan Heritage Academy Trust', logo: 'deccan-heritage-academy-trust', w: 226, h: 300 },
  { name: 'Indian Institute of Technology Hyderabad', logo: 'iit-hyderabad', w: 640, h: 190 },
  { name: 'Mindi Productions', logo: 'mindi-productions', w: 453, h: 229 },
  { name: 'Creativee Community', logo: 'creativee-community', w: 506, h: 182 },
]

export const nav = [
  { href: '/b/about/', label: 'About' },
  { href: '/b/exhibitions/', label: 'Exhibitions & events' },
  { href: '/b/museum/', label: 'TSAA Gallery' },
  { href: '/b/media/', label: 'Media' },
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

// "A vibrant calendar" on the home page. Photos are from TSAA events; the panel and sketching
// ones are cut from the Art + Design collage in public/hero.
export const calendar = [
  {
    name: 'TSAA annual show',
    text: 'The TSAA Monsoon Art Exhibition and Sculptors Camp, held every year in Hyderabad.',
    image: '/calendar/annual.webp', w: 720, h: 463,
    alt: 'Artists and guests, some wearing silk shawls, holding up the show’s booklet around a lit brass lamp in front of a TSAA banner.',
    link: 'View annual show', href: '/b/exhibitions/',
  },
  {
    name: 'Curated shows at Salar Jung Museum',
    text: 'Our Art Group Show brought 31 artists to the museum in April 2024.',
    image: '/calendar/curated.webp', w: 720, h: 463,
    alt: 'Artists and guests on stage beside an International Museum Day 2024 banner, with those in the front row holding certificates.',
    link: 'Explore the works', href: '/b/museum/',
  },
  {
    name: 'Heritage walks',
    text: 'Walks with artists through historic places, such as Charminar to Chowmahalla in April 2024.',
    image: '/calendar/walk.webp', w: 720, h: 462,
    alt: 'A large group of walkers, school students and artists on steps beneath a tall arch, holding a World Heritage Day 2024 banner.',
    link: 'See the walks', href: '/b/exhibitions/#heritage-walk',
  },
  {
    name: 'Panel discussions and art talks',
    text: 'Artists and designers on heritage, with demonstrations of AR and VR art, at Art + Design 2024.',
    image: '/calendar/panel.webp', w: 440, h: 282,
    alt: 'A speaker at a lectern beside a seated panel on stage, seen from the audience.',
    link: 'See event photos', href: '/b/media/',
  },
]

// "Voices of TSAA": planned as three co-founders, then three leaders. Real, sourced words only.
// A co-founder appears once their profile in founders.js has a `quote`. Add leaders to the list as
// { id, kind: 'From our leaders', quote, name, role }, and take B P Sarathy out once all six are in.
const cofounders = founders.filter((f) => f.quote).map((f) => ({ id: f.id, kind: 'Co-founder’s thought', quote: f.quote, name: f.name, role: f.office, tsaa: true }))

// Sample text that holds the empty places while the real quotes are collected. Not anyone's words, so it has
// no names and shows only on the dev server, never in a build. Replace it, then delete this list.
const samples = import.meta.env?.DEV ? [
  { id: 's1', kind: 'Co-founder’s thought', quote: 'We started TSAA so that no artist in Telangana would have to work alone. A shared studio, a shared wall and an honest word from a senior can change a career.' },
  { id: 's2', kind: 'From our leaders', quote: 'Our monuments were made by artists. When today’s artists walk through them, sketch them and talk about them, heritage becomes a living thing again.' },
  { id: 's3', kind: 'From our leaders', quote: 'A museum comes alive when local artists feel it belongs to them. Working with TSAA brings new work, and new visitors, through the door.' },
  { id: 's4', kind: 'From our leaders', quote: 'Young artists need more than talent. They need mentors, materials and a place to be seen, and TSAA is building all three.' },
].map((v) => ({ ...v, name: 'Sample quote', role: 'Name and role to come' })) : []

export const voices = samples.length ? [...cofounders, ...samples] : [
  ...cofounders,
  // From the artist's biography in museum.js
  {
    id: 'artist', kind: 'From an exhibiting artist',
    quote: 'Painting isn’t a work, it’s a meditation, a way of syncing with the universe. The more you do it, the better you harmonise with the universe.',
    name: 'B P Sarathy', role: 'Artist, Heritage Horizons 2024',
  },
]

// What people can write to us about: boxes on the home page and beside the contact form, and choices in the
// form's dropdown. The first value is the box's address, as in /b/contact/#art-camps.
export const topics = [
  ['hampi-residency', 'Artist residency at Hampi', 'Ask about dates, who can apply and what the residency offers.'],
  ['annual-art-show', 'TSAA annual art show', 'Ask about showing your work, visiting or supporting the show.'],
  ['art-camps', 'Art camps', 'Ask about taking part in a camp, or hosting one with us.'],
  ['volunteer', 'Volunteer with TSAA', 'Offer your time at our exhibitions, walks and workshops.'],
  ['collaborate', 'Collaborative programmes', 'Plan an exhibition, workshop or walk with us, as an institution or a group.'],
]
