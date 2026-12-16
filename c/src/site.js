// All site content lives here. Pages, structured data, sitemap and llms.txt
// are generated from it, so edit a fact once and it changes everywhere.

import { founders, profilePath } from './founders.js'

export const site = {
  url: 'https://www.tsaa.org.in',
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
    caption: 'Telangana Art Group Show, State Art Gallery, Hyderabad',
    alt: 'Artists and guests, some wearing silk shawls, holding up the show’s booklet around a lit brass lamp in front of a TSAA banner.',
  },
  {
    mediaOnly: true, file: 'charminar-group', w: 1440, h: 1080, focus: 80, clip: 4.5,
    caption: 'Hyderabad Heritage Walk at Charminar',
    alt: 'A large group of walkers, school students and artists on steps beneath a tall arch, holding a World Heritage Day 2024 banner.',
  },
  {
    mediaOnly: true, file: 'world-heritage-day-2024', w: 1280, h: 853,
    caption: 'World Heritage Day programme, Salar Jung Museum',
    alt: 'Guests and organisers standing in a row on stage in front of a banner with partner logos, with bouquets on the table.',
  },
  {
    mediaOnly: true, file: 'heritage-walk-artists', w: 1440, h: 1080, focus: 75, clip: 4.4,
    caption: 'Gathering for the Hyderabad Heritage Walk, Charminar',
    alt: 'Walkers standing together beside a carved stone wall and lattice window, with a minaret and the city behind them.',
  },
  {
    file: 'museum-day-2024', w: 1920, h: 860,
    caption: 'International Museum Day, Salar Jung Museum',
    alt: 'Artists and guests on stage beside an International Museum Day 2024 banner, with those in the front row holding certificates.',
  },
  {
    file: 'heritage-walk-2024', w: 1280, h: 853,
    caption: 'Hyderabad Heritage Walk, Charminar to Chowmahalla',
    alt: 'Artists and organisers in a palace courtyard, holding a World Heritage Day banner for the walk from Charminar to Chowmahalla.',
  },
  {
    file: 'art-design-2024', w: 1280, h: 854, focus: 0,
    caption: 'Art + Design, World Heritage Day celebrations, Salar Jung Museum',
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

// `about` is the id of a co-founder whose profile also shows the article
export const press = [
  {
    title: 'This Hyderabad exhibition celebrated Basava through 30 years of art',
    source: 'The Siasat Daily',
    date: '2026-07-30',
    day: '30 July 2026',
    url: 'https://www.siasat.com/this-hyderabad-exhibition-celebrated-basava-through-30-years-of-art-3516140/',
    about: 'hothi-baswaraj',
    photo: { src: '/press/basava-exhibition-2026.webp', w: 1280, h: 720, alt: 'Visitors in a gallery stand behind a row of brightly painted sculptures of figures in tall green headdresses.' },
  },
  {
    title: 'Whispering Rocks: When Art, Ecology, and Culture Speak as One',
    source: 'Colour Canvas, New Delhi',
    date: '2025-05-01',
    day: '1 to 15 May 2025',
    text: 'Ganesh Kumar Malthurkar (Gannu), vice president of TSAA, writes about Whispering Rocks: The Deccan Legacy, which brought together 26 artists at Forestrek Park, Hyderabad.',
    url: '/press/colour-canvas-2025.webp',
    clipping: { src: '/press/colour-canvas-2025.webp', w: 1264, h: 1140, alt: 'Newspaper page with the article, a portrait of its author and photos of decorated rocks and visitors at the park.' },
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

// Cuttings about a co-founder's work, shown on their profile. The Vaartha date is the one its report
// is filed under; the Andhra Prabha cutting shows no date, only that it covers the opening.
export const founderCuttings = {
  'hothi-baswaraj': [
    {
      title: '‘బసవ’ కళా ప్రదర్శన', meaning: '‘Basava’ art exhibition',
      source: 'Telugu Prabha', date: '2026-07-31', day: '31 July 2026', page: 11,
      image: '/press/basava-telugu-prabha.webp', w: 984, h: 572,
    },
    {
      title: 'స్టేట్ ఆర్ట్ గ్యాలరీలో శిల్పకళా ప్రదర్శన', meaning: 'Sculpture exhibition at the State Art Gallery',
      source: 'Vaartha', date: '2026-07-28', day: '28 July 2026',
      image: '/press/basava-vaartha.webp', w: 895, h: 1030,
    },
    {
      title: 'Artist shows Basava’s cultural role',
      source: 'Deccan Chronicle', date: '2026-07-26', day: '26 July 2026',
      image: '/press/basava-deccan-chronicle.webp', w: 704, h: 428,
    },
    {
      title: 'సమాజానికి కళలే ప్రేరణ', meaning: 'The arts inspire society',
      source: 'Andhra Prabha', date: '2026-07', day: 'July 2026',
      image: '/press/basava-andhra-prabha.webp', w: 520, h: 1065,
    },
    {
      title: 'Events Today: Basava, a solo show by sculptor Dr Hothi Baswaraj',
      source: 'Deccan Chronicle', date: '2026-07-25', day: '25 July 2026',
      image: '/press/basava-deccan-chronicle-events.webp', w: 386, h: 356,
    },
  ],
}

// Newspaper cuttings about one event. `meaning` translates a Telugu headline; dates and pages are as
// printed on the cuttings. They name the artists but don't mention TSAA, so the text doesn't either.
export const musiWalk = {
  name: 'Musi River and Heritage Interface Walk',
  text: 'About 60 people walked along the Musi with ICOMOS India and the Deccan Heritage Academy Trust. Artists Laxmi Narayana and Ganesh were among them.',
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
// IIT Hyderabad's, from iith.ac.in, and India Art Festival's, InnoMission's, Mindi Productions' and Creativee Community's, supplied as files.
// An entry without a logo is shown by name; add `logo`, `w` and `h` once there is a file.
export const ecosystem = [
  { name: 'Telangana Tourism', logo: 'telangana-tourism', w: 449, h: 300 },
  { name: 'India Art Festival', logo: 'india-art-festival', w: 600, h: 397 },
  { name: 'ICOMOS India, Council on Monuments and Sites', logo: 'icomos-india', w: 600, h: 193 },
  { name: 'Salar Jung Museum, Hyderabad', logo: 'salar-jung-museum', w: 299, h: 300 },
  { name: 'Chitramayee State Gallery of Art, Telangana', logo: 'state-gallery-of-art', w: 600, h: 286 },
  { name: 'Deccan Heritage Academy Trust', logo: 'deccan-heritage-academy-trust', w: 226, h: 300 },
  { name: 'Department of Language and Culture, Telangana' },
  { name: 'Indian Institute of Technology Hyderabad', logo: 'iit-hyderabad', w: 640, h: 190 },
  { name: 'InnoMission', logo: 'innomission', w: 560, h: 226 },
  { name: 'Mindi Productions', logo: 'mindi-productions', w: 453, h: 229 },
  { name: 'Creativee Community', logo: 'creativee-community', w: 506, h: 182 },
]

export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/exhibitions/', label: 'Exhibitions & Events' },
  { href: '/museum/', label: 'TSAA Gallery' },
  { href: '/media/', label: 'Media' },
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
    bio: 'Dr. Hothi Baswaraj is a contemporary sculptor and painter from Telangana. His artistic practice engages with sculpture, painting and the expressive possibilities of form and material. His work includes monumental public sculptures and distinctive approaches to sculptural making.',
    disciplines: ['sculpture', 'painting'],
  },
  {
    id: 'kota-partha-saradhi',
    name: 'Kota Partha Saradhi',
    role: 'Sculptor and co-founder',
    place: 'Telangana',
    bio: 'Kota Partha Saradhi is a sculptor with over 25 years of experience. His artistic practice explores themes of humanity, identity and cultural heritage. His works include “Yodha” and the series “Our Tribes”, which engage with human resilience and indigenous traditions.',
    disciplines: ['sculpture'],
  },
  {
    id: 'ganesh-kumar-malthurkar',
    name: 'Ganesh Kumar Malthurkar',
    role: 'Sculptor, designer, researcher and co-founder',
    place: 'Hyderabad',
    bio: 'Ganesh Kumar Malthurkar is a sculptor, designer and researcher whose practice explores the relationship between material, form and creative expression. Working with wood, steel, bronze and iron, his work brings together artistic practice, design thinking and research. He is currently a PhD Scholar in Art and Design Education at the Department of Design, IIT Hyderabad.',
    disciplines: ['sculpture', 'printmaking'],
    portfolio: 'https://artcommunity.in/artist-directory/gannu',
  },
].map((a) => {
  const profile = founders.find((f) => f.id === a.id)
  return { ...a, bio: a.bio ?? profile?.summary, profile: profile && profilePath(a.id) }
})

export const exhibition = {
  venue: 'State Gallery of Art',
  locality: 'Madhapur, Hyderabad',
}

// The pictures for the `topics` below, in the Programmes section of the exhibitions page
export const topicPrints = {
  'hampi-residency': ['heritage', 'Engraving of visitors walking between the carved halls of a stone temple.'],
  'annual-art-show': ['monsoon', 'Engraving of a gallery hung with paintings, with a bronze sculpture on a plinth.'],
  'art-camps': ['symposium', 'Engraving of two sculptors working on either side of a carved stone bust.'],
  volunteer: ['gallery', 'Engraving of a group looking at paintings in a gallery.'],
  collaborate: ['printmaking', 'Engraving of two hands working on a print laid flat on a table.'],
}

export const mentorship = [
  {
    name: 'Peer-to-Peer Mentorship',
    text: 'A space for artists to share work in progress, exchange feedback, discuss creative challenges and learn from one another’s experiences.',
  },
  {
    name: 'Masterclasses & Knowledge Exchange',
    text: 'Opportunities to engage with experienced artists and practitioners through demonstrations, discussions and focused learning sessions on artistic techniques, materials and professional practice.',
  },
  // Grants and studio space are left out until TSAA confirms it offers them
  {
    name: 'Encouraging Emerging Artists',
    text: 'Creating greater visibility for new and emerging artists and exploring opportunities for access to creative spaces, guidance and platforms to present their work.',
  },
]

export const objectives = [
  { name: 'Bringing Artists Together', text: 'Building connections across artistic disciplines and creating opportunities for artists to meet, exchange ideas, share experiences and develop professional relationships.' },
  { name: 'Nurturing Creative Talent', text: 'Encouraging emerging artists through interaction with experienced practitioners, opportunities for learning and exposure to diverse artistic practices.' },
  { name: 'Celebrating Art & Heritage', text: 'Recognising Telangana’s rich artistic traditions and the sculptural and cultural heritage of the Deccan, while encouraging new interpretations and contemporary expressions.' },
  { name: 'Strengthening the Artistic Community', text: 'Working towards an inclusive environment where artists are recognised, creative voices are encouraged and artistic practice receives greater visibility and appreciation.' },
]

// Activities on the home page. Photos are from TSAA events; the panel and sketching
// ones are cut from the Art + Design collage in public/hero.
export const calendar = [
  {
    name: 'TSAA Annual Art Exhibition',
    text: 'A platform for artists and sculptors to present their creative practices, exchange ideas and engage with fellow artists and audiences.',
    image: '/calendar/annual.webp', w: 720, h: 463,
    alt: 'Artists and guests, some wearing silk shawls, holding up the show’s booklet around a lit brass lamp in front of a TSAA banner.',
    link: 'Explore the Annual Exhibition', href: '/exhibitions/#exhibition',
  },
  {
    name: 'Curated Exhibitions',
    text: 'Bringing artists and their works into meaningful exhibition spaces, connecting diverse artistic expressions with audiences and cultural institutions.',
    image: '/calendar/curated.webp', w: 720, h: 463,
    alt: 'Artists and guests on stage beside an International Museum Day 2024 banner, with those in the front row holding certificates.',
    link: 'Explore Curated Shows', href: '/exhibitions/#curated',
  },
  {
    name: 'Heritage Walks',
    text: 'Connecting art, architecture, history and public spaces through guided explorations of Telangana’s cultural landmarks and historic neighbourhoods.',
    image: '/calendar/walk.webp', w: 720, h: 462,
    alt: 'A large group of walkers, school students and artists on steps beneath a tall arch, holding a World Heritage Day 2024 banner.',
    link: 'Discover Heritage Initiatives', href: '/exhibitions/#walks',
  },
  {
    name: 'Art Talks & Panel Discussions',
    text: 'Creating opportunities for artists, designers, scholars and cultural practitioners to exchange perspectives on contemporary art, heritage and creative practice, with demonstrations of AR and VR art at Art + Design.',
    image: '/calendar/panel.webp', w: 440, h: 282,
    alt: 'A speaker at a lectern beside a seated panel on stage, seen from the audience.',
    link: 'Explore Conversations', href: '/exhibitions/#talks',
  },
  {
    wide: true, name: 'Public Engagement & Creative Participation',
    text: 'Encouraging wider participation in art through workshops, interactive experiences, art camps and community-oriented activities.',
    image: '/calendar/sketching.webp', w: 294, h: 236,
    alt: 'Two people standing side by side, drawing in sketchbooks.',
    link: 'Get Involved', href: '/contact/',
  },
]

// "Voices of TSAA": planned as three co-founders, then three leaders. Real, sourced words only.
// A co-founder appears once their profile in founders.js has a `quote`. Add leaders to the list as
// { id, kind: 'From our leaders', quote, name, role }, and take B P Sarathy out once all six are in.
// A co-founder's `voice` is their words about TSAA, approved by them. Without one, the quote from their profile is used.
const cofounders = ['kota-partha-saradhi', 'ganesh-kumar-malthurkar', 'hothi-baswaraj'].map((id) => founders.find((f) => f.id === id)).map((f) => ({
  id: f.id, kind: 'Co-founder’s thought', quote: f.voice ?? f.quote, name: f.name, role: f.office, tsaa: true, face: `/founders/${f.id}-face.webp`,
}))

// `about` describes the person in our words, so it is shown without quotation marks.
// `face` is a small square photo, 256 pixels wide.
export const voices = [
  // Name and award as in the 2017 Padma awards. The award is not part of the name.
  { id: 'yadagiri-rao', kind: 'Leaders in the arts', about: 'A respected voice whose experience and contribution to the arts offer inspiration to the wider artistic community.', name: 'Aekka Yadagiri Rao', face: '/voices/aekka-yadagiri-rao.webp', url: 'https://www.aekkayadagirirao.com/', role: 'Eminent sculptor, Padma Shri 2017' },
  { id: 'sivanagi-reddy', kind: 'Leaders in the arts', about: 'A distinguished perspective on the importance of art history, heritage conservation, and the relationship between artistic practice and cultural identity.', name: 'Dr. E. Sivanagi Reddy', face: '/voices/sivanagi-reddy.webp', url: 'https://www.linkedin.com/in/dr-emani-sivanagi-reddy-a5087622b/', role: 'Eminent art historian' },
  ...cofounders,
]

// What people can write to us about. `id` is the address of its box beside the contact form, as in
// /contact/#art-camps, and `enquiry` the choice in the form. `name` and `text` are the box on the home
// page, and `programme` its name, text and button on the exhibitions page.
export const topics = [
  { id: 'membership', enquiry: 'Artist Membership', text: 'Connect with the association and become part of a growing artistic community.' },
  {
    id: 'hampi-residency', enquiry: 'Artist Residency at Hampi', name: 'Artist Residency at Hampi', text: 'Enquire about opportunities for artistic exploration and engagement.',
    programme: ['Artist Residency at Hampi', 'An opportunity to explore artistic practice in a culturally rich setting. Connect with TSAA to enquire about the proposed residency, its format, eligibility and availability.', 'Enquire About Residency'],
  },
  {
    id: 'annual-art-show', enquiry: 'TSAA Annual Art Exhibition', name: 'Annual Art Exhibition', text: 'Connect with TSAA about exhibiting, visiting or supporting the show.',
    programme: ['TSAA Annual Art Show', 'Be part of TSAA’s exhibition platform. Artists, art enthusiasts and supporters can connect with the association regarding participation, exhibition visits and collaboration.', 'Enquire About the Art Show'],
  },
  {
    id: 'art-camps', enquiry: 'Art Camps', name: 'Art Camps', text: 'Participate in or propose a collaborative art camp.',
    programme: ['Art Camps', 'Art camps create opportunities for artists to work, experiment, demonstrate techniques and exchange creative knowledge. Contact TSAA to discuss participation or propose a camp.', 'Enquire About Art Camps'],
  },
  {
    id: 'volunteer', enquiry: 'Volunteering', name: 'Volunteer with TSAA', text: 'Contribute to exhibitions, heritage walks and creative programmes.',
    programme: ['Volunteer with TSAA', 'Contribute your time, skills and enthusiasm to the association’s exhibitions, heritage initiatives and creative programmes.', 'Volunteer with TSAA'],
  },
  {
    id: 'collaborate', enquiry: 'Collaborative Programmes', name: 'Collaborate with TSAA', text: 'Develop exhibitions, workshops and cultural initiatives with us.',
    programme: ['Collaborative Programmes', 'TSAA welcomes proposals from institutions, organisations and creative groups interested in exhibitions, workshops, heritage walks and other art-related initiatives.', 'Propose a Collaboration'],
  },
]
