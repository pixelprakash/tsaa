// Source: "Heritage Horizons: A Celebration of Artistic Expressions", the TSAA
// booklet for the Art Group Show at Salar Jung Museum, April 2024.
// Titles, media, sizes and biographies are as printed there. Where the booklet
// gives no title, medium or size, the field is left out rather than guessed.

import { t } from './i18n.js'

export const show = {
  name: 'Heritage Horizons',
  subtitle: 'A Celebration of Artistic Expressions',
  event: 'Art Group Show',
  venue: 'Salar Jung Museum',
  city: 'Hyderabad',
  dates: '18 to 21 April 2024',
  start: '2024-04-18',
  end: '2024-04-21',
}

const gannu = {
  artist: 'Ganesh Kumar Malthurkar (? Gannu)',
  role: 'Sculptor',
  page: 29,
  note: 'The booklet names two sculptures by this artist, “Don’t Pick” and “Slow Life”, but does not say which is which.',
  bio: '? Gannu, is a sculptor and PhD scholar, specializing in wood medium. Inspired by a Telugu proverb, his sculptures “Don’t Pick” and “Slow Life” explore profound themes. His unique signature is feathers. ? Gannu has participated in prestigious national and state-level art exhibitions, garnering numerous awards.',
}

const kota = {
  artist: 'Partha Saradhi Kota',
  role: 'Sculptor',
  page: 33,
  bio: 'Parthasaradhi Kota, a seasoned sculptor with 25 years of experience, holds a BFA in Sculpture from JNTU and an MFA in Creative Sculpture from the University of Mysore. His artwork “Yodha” portrays humanity as warriors, reflecting life’s battles and the resilience to overcome challenges. Additionally, his series “Our Tribes” celebrates the rich traditions and heritage of indigenous communities, emphasizing the importance of preservation.',
}

export const works = [
  {
    id: 'mythological-god', w: 1400, h: 1369, page: 14,
    title: 'Mythological God', medium: 'Acrylic',
    artist: 'Satya Gannoju', role: 'Artist',
    bio: 'Satya Gannoju specializes in Hindu mythological themes, painting gods and goddesses in a stylistic manner. His work showcases intricate decorative motifs and miniature impression treatments, blending tradition with artistic flair. He holds a BFA from JNTU and an MFA from SV College.',
    alt: 'Painting of a golden deity in profile holding a flute and a lotus, with a halo of peacock feathers.',
  },
  {
    id: 'the-labour', w: 1014, h: 1400, page: 15,
    title: 'The Labour', medium: 'Oil on canvas', size: '36 x 48 inches',
    artist: 'B P Sarathy', role: 'Artist',
    bio: 'Gold medalist in Applied Arts from JNTU. Creative Director at a leading Advertising Agency in Hyderabad, India. In his opinion, “Painting isn’t a work, it’s a meditation, a way of syncing with the universe. The more you do it, the better you harmonise with the universe.”',
    alt: 'Painting of a smiling worker in a yellow helmet. Half of the face is made of tools and machine parts.',
  },
  {
    id: 'ambresh-untitled', w: 1400, h: 946, page: 16,
    title: 'Untitled',
    artist: 'Ambresh B', role: 'Artist',
    bio: 'Ambresh B vividly portrays the pain and hardships of child labor through realistic, expressive paintings.',
    alt: 'Close portrait of a child in a red headscarf with a fierce gaze, hand raised to the mouth.',
  },
  {
    id: 'veduka-series', w: 1400, h: 1369, page: 17,
    title: 'The Veduka Series', medium: 'Oil on canvas', size: '35 x 70 inches',
    artist: 'K.V. Nagamani', role: 'Painter',
    bio: 'K.V. Nagamani, a Visiting Faculty at Jawaharlal Nehru Architecture and Fine Arts University, specializes in the “Veduka” series of paintings, depicting traditional Telangana women’s accessories and antique household pieces using innovative mediums.',
    alt: 'Painting of three women in bright saris trying on jewellery beside a carved wooden chest.',
  },
  {
    id: 'gayathri-untitled', w: 899, h: 1400, page: 18,
    title: 'Untitled',
    artist: 'Gayathri K', role: 'Painter',
    bio: 'Gayathri Kanuparthy, a self-taught artist from Hyderabad, expresses her unique talent through canvas brushstrokes. With a postgraduate degree in mathematics, her journey is marked by passion. Participating in art shows and camps, showcasing skills in both painting and poetry.',
    alt: 'Painting of a woman with long black hair resting her face against a blue peacock. A blue figure playing a flute is painted on her shoulder.',
  },
  {
    id: 'ganji-swapna', w: 1014, h: 1400, page: 19,
    medium: 'Acrylic on paper',
    artist: 'Ganji Swapna', role: 'Artist',
    bio: 'Ganji Swapna, an Assistant Engineer at TSTRANSCO, discovered her passion for art in 2020. Her exhibited works include a pencil sketch of Chowmahalla Palace and an acrylic painting of the clock tower on paper.',
    alt: 'Painting of a tall orange and grey clock tower rising above green trees.',
  },
  {
    id: 'kota-prasanna-jyothi', w: 908, h: 1400, page: 20,
    artist: 'Kota Prasanna Jyothi', role: 'Artist',
    bio: 'Self-taught artist passionate about acrylic exploration, painting the mythological story of Radha Krishna.',
    alt: 'Painting of Krishna playing the flute while Radha leans against him, with rays of green and white light behind them.',
  },
  {
    id: 'goddess-saraswati', w: 989, h: 1400, page: 21,
    title: 'Goddess Saraswati', medium: 'Watercolor',
    artist: 'Dr Ina Jain', role: 'Artist',
    bio: 'An ophthalmologist with over 30 years of experience, Dr. Ina Jain retired during the Covid-19 pandemic to pursue her passion for art. Now a full-time artist, she partners with Udayancare.org to support underprivileged girls through education. Her watercolor painting “Goddess Saraswati” captures the goddess’s serene poise and elegance, reflecting a deep love for heritage and wisdom.',
    alt: 'Watercolour of a seated four-armed stone goddess in a carved niche.',
  },
  {
    id: 'bull', w: 1054, h: 1400, page: 22,
    title: 'Bull', medium: 'Mixed',
    artist: 'Dr. Hothi Baswaraj', role: 'Sculptor',
    bio: 'Born on June 19, 1979, in Nyalkal village, Dr. Hothi Baswaraj is a sculptor with a BFA in Sculpture from JNTU Hyderabad and an MFA from Mysore University. He holds a Doctorate in Sculpture from Day Spring Christian University. Awarded for his unique turmeric Ganesha idol, he has received numerous accolades and participated in state and national exhibitions. His work “Bull” is inspired by Harappan civilization models.',
    alt: 'Sculpture of a humped bull with a rough dark body and tall horns made from curved metal callipers.',
  },
  {
    id: 'temple', w: 1015, h: 1400, page: 23,
    title: 'Temple', medium: 'Wood',
    artist: 'Madhubabu Mangalagiri', role: 'Sculptor',
    bio: 'Madhubabu Mangalagiri, a BFA graduate from JNAFAU and pursuing MFA student at PSTU, specializes in stone and wood sculptures. His artwork “Temple,” inspired by Hyderabad’s Jagannath Temple, celebrates the beauty of Nagara style architecture.',
    alt: 'Carved wooden temple tower with ribbed sides and a small doorway, against black.',
  },
  {
    id: 'cultural-fusion', w: 1400, h: 1391, page: 24,
    title: 'Cultural Fusion',
    artist: 'Lakshmi Rekha Korasala', role: 'Painter',
    bio: 'Lakshmi Rekha Korasala, a seasoned artist with 25 years of expertise, skillfully combines traditional and modern media. Her celebrated painting, “Cultural Fusion,” depicts a grand temple setting with women in traditional clothing and musicians, conveying the essence of heritage and community. She has a BFA from Osmania University and an MA in English, and has won awards, including the MEGA Award and the ArtScape jury award.',
    alt: 'Painting of two turbaned drummers with blue faces and a woman carrying a tray of offerings, between carved temple figures.',
  },
  {
    id: 'chaitanya-latha', w: 1167, h: 1400, page: 25,
    artist: 'Chaitanya Latha S.', role: 'Artist',
    bio: 'Chaitanya Latha S., a Warangal native now thriving in Hyderabad, paints harmonious blends of nature and mythology. With a BFA from JNTU, her work graces numerous group shows, inviting viewers to contemplate her artistic vision through canvas paintings, Mandala art, and doodling.',
    alt: 'Painting densely covered in small blue, gold and red flowers, with green hollows and patterned white wings showing through.',
  },
  {
    id: 'amarnadh-untitled', w: 1400, h: 1075, page: 26,
    title: 'Untitled',
    artist: 'Amarnadh Nallapati', role: 'Artist',
    bio: 'Amarnadh Nallapati captures historical palaces in watercolor, beautiful depictions of their illustrious histories.',
    alt: 'Painting of a two-storey palace with rows of pointed arches and three stepped towers, in front of a hill.',
  },
  {
    id: 'hampi-city-of-ruins', w: 1400, h: 1042, page: 27,
    title: 'Hampi - The City of Ruins', medium: 'Acrylic on canvas', size: '34 x 47 inches',
    artist: 'Chaitali Maji', role: 'Artist',
    bio: 'Chaitali Maji, a self-taught artist from Hyderabad, works in various genres and mediums. Her paintings encompass nature, mythology, cultural heritage, social awareness, and womanhood, blending realistic and contemporary styles to express her thoughts, observations, and emotions.',
    alt: 'Painting of the stone chariot at Hampi, with carved wheels and elephants, in golden light.',
  },
  {
    id: 'sravan-kumar-malthurkar', w: 1400, h: 973, page: 28,
    medium: 'Photography',
    artist: 'Sravan Kumar Malthurkar', role: 'Photographer',
    bio: 'Sravan Kumar Malthurkar is a passionate photographer driven by a fascination for capturing natural moments through camera lenses. As a professional designer, he brings a unique perspective to his photographic compositions, exploring the beauty of ruins with an artistic eye.',
    alt: 'Framed photograph of a ruined stone aqueduct on tall pillars, among green scrub under a violet sky.',
  },
  {
    ...gannu, id: 'gannu-wood', w: 1400, h: 954,
    alt: 'Sculpture of three curved slabs of wood stacked on a rod, each with thin metal stalks rising from one end.',
  },
  {
    ...gannu, id: 'gannu-bird', w: 804, h: 546,
    alt: 'Sculpture of a round bird hatching from a cracked egg, with feathers of fine sticks, standing on a board.',
  },
  {
    id: 'village-beauties', w: 1400, h: 1358, page: 30,
    title: 'Village Beauties',
    artist: 'Rajeshwar Nannuta', role: 'Artist',
    bio: 'Nannuta Rajeshwar, artist from Warangal, holds BFA and MFA degrees from JNTU College of Fine Arts, Hyderabad. With over a decade of experience, his artwork has been showcased in solo/group exhibitions across India. His piece at Salarjung Museum, “Village Beauties,” harmonizes contemporary art with Telangana’s cultural essence, celebrating regional women’s heritage.',
    alt: 'Painting of three women in red and turquoise saris carrying baskets of flowers and fruit, against a green temple wall.',
  },
  {
    id: 'ram-mohan', w: 1400, h: 1007, page: 31,
    artist: 'Ram Mohan E', role: 'Artist',
    bio: 'Ram Mohan E, a retired Telecom Engineer turned self-taught artist, celebrates cultural heritage through his paintings. Inspired by iconic sculptures like those at Khajuraho and Ellora, his artwork at the Salarjung Museum pays homage to our rich historical legacy.',
    alt: 'Painting of a carved stone couple embracing, in greys and browns.',
  },
  {
    id: 'hyderabad-festival', w: 1048, h: 1400, page: 32,
    title: 'Hyderabad Festival', medium: 'Oil painting',
    artist: 'Muralidhar Kurup', role: 'Artist',
    bio: 'With over 30 years of experience, Muralidhar Kurup is a versatile artist proficient in oil painting, clay art, and sculpture. He follows eco-friendly practices by repurposing waste materials into captivating artworks. His oil painting titled “Hyderabad Festival” beautifully encapsulates the city’s vibrancy with Birla Mandir as the backdrop.',
    alt: 'Night painting of drummers and women carrying pots in procession below a floodlit white temple.',
  },
  {
    ...kota, id: 'yodha', w: 902, h: 1400,
    title: 'Yodha',
    alt: 'Sculpture of a warrior’s head carved in warm brown wood, with a dark metal helmet, chains and shoulder armour.',
  },
  {
    ...kota, id: 'kota-relief', w: 567, h: 570,
    note: 'The booklet shows this relief beside “Yodha” without a title.',
    alt: 'Framed clay relief of a face with a head covering, earrings and a heavy necklace.',
  },
  {
    id: 'purushotham-kanithi', w: 933, h: 1400, page: 34,
    artist: 'Purushotham Kanithi', role: 'Artist',
    bio: 'Purushotham Kanithi is an artist whose vibrant and abstract paintings reflect fascination with the interplay of color and form. Influenced by urban surroundings, his work explores themes of city life, movement, and energy. With a journey rooted in formal education and inspired by Warangal’s diverse culture, Purushotham’s art has earned recognition in galleries and exhibitions across the state.',
    alt: 'A woman in a many-coloured sari sits before the Charminar, with broad strokes of orange, red and grey behind.',
  },
  {
    id: 'hampi-sethu', w: 1400, h: 1053, page: 35,
    title: 'Hampi Sethu', medium: 'Linocut',
    artist: 'R. Sunitha Rani', role: 'Printmaker',
    bio: 'Sunitha Rani is a self-taught artist whose work investigates self-portraiture, reflecting personal experiences. “Hampi Sethu” is a linocut capturing the essence of a historical monument. Alongside her artistic pursuits, she serves as a Judiciary employee, bringing a unique perspective to her creations.',
    alt: 'Black and white print of a woman in front of a ruined stone bridge.',
  },
  {
    id: 'memories-of-heritage', w: 1019, h: 1400, page: 36,
    title: 'Memories of Heritage',
    artist: 'Rajesh Mindi', role: 'Photographer',
    bio: 'Rajesh Mindi, a commerce and law graduate, has shared expertise as a visiting faculty in film schools globally. His work, “Memories of Heritage,” captures poignant glimpses of cultural legacy through the lens of his camera.',
    alt: 'Ink and wash drawing looking up at an arch and a minaret, in ochre and brown on pale blue.',
  },
  {
    id: 'mallesh-sampangi', w: 1037, h: 1400, page: 37,
    artist: 'Mallesh Sampangi', role: 'Printmaker',
    bio: 'Born in 1985 in Hyderabad, Mallesh Sampangi holds a Bachelor of Painting from Osmania University and a Master’s in Printmaking from Indira Kala Sangeet Vishwavidyalaya. His work has been featured in numerous exhibitions, including the Bombay Art Society Annual Shows and the Hyderabad Art Society All India Art Exhibition. His art engages with the historical and subjective dimensions of everyday objects.',
    alt: 'Print of a circle divided like a gun sight and filled with temple sculptures, on pink, with a rifle below.',
  },
  {
    id: 'telangana-bonalu', w: 1392, h: 1400, page: 38,
    title: 'Telangana Bonalu',
    artist: 'Ram Prathap Kalipatnapu', role: 'Artist',
    bio: 'Ram Prathap Kalipatnapu, an emerging artist from Hyderabad, inherits his passion for art from his father. With a Bachelor of Fine Arts degree and numerous awards, he’s dedicated to nurturing artistic talent through his painting institute, impacting over 100 students in 15 years.',
    alt: 'Painting of a goddess’s face glowing yellow above a decorated pot, with a row of dancers and drummers below on green.',
  },
  {
    id: 'shubha-raju', w: 1400, h: 998, page: 39,
    artist: 'Shubha Raju', role: 'Artist',
    bio: 'Shubha Raju, originally from Hyderabad, rediscovered her artistic passion in Chicago, drawing inspiration from the old masters. After graduating from Samsara Art Academy in 2024, she delved into art competitions and exhibitions, showcasing her diverse talents honed over 35 years in hair & beauty and textiles.',
    alt: 'Still life of a stone deity with red cloth, a painted wooden doll and elephant, petals and a hanging brass lamp.',
  },
  {
    id: 'beauty-of-traditional', w: 1121, h: 1400, page: 40,
    title: 'Beauty of Traditional',
    artist: 'Sreedhar Mandaloju', role: 'Artist',
    bio: 'Sreedhar Mandaloju, a BFA Sculpture graduate from Telugu University, Hyderabad in 1999, brings three decades of experience as a mural artist, sculptor, and contemporary artist. His work reflects a deep appreciation for traditional beauty blended with modern artistic sensibilities.',
    alt: 'Painting of a blue-faced woman with a gold nose ring, wrapped in bands of geometric pattern, above a deer and a bird.',
  },
  {
    id: 'dharma-raj', w: 1400, h: 1143, page: 41,
    artist: 'T Dharma Raj', role: 'Artist',
    bio: 'T Dharma Raj originally from Port Blair, Andaman & Nicobar Islands, is an artist dedicated to sharing his passion for art and engaging others in their artistic journey. His work, influenced by tribal art, explores the emotional connection between the Jarawa tribe and modern society, reflecting their cultural symbols and art forms.',
    alt: 'Painting of a smiling face in green, purple and brown, beside white outlines of a dugong and turtles.',
  },
  {
    id: 'u-vijay-kumar', w: 1395, h: 1400, page: 42,
    artist: 'U. Vijay Kumar', role: 'Artist',
    bio: 'U. Vijay Kumar, an alumnus of MS University, Baroda, has studied MFA, has showcased his artwork nationally and internationally, including solo exhibitions in major Indian cities. His poignant piece captures the bittersweet essence of bidding farewell, reflecting on life’s journey, memories, and the contentment found in one’s final moments.',
    alt: 'Dark drawing of a large head in profile with closed eyes, circled by branches and birds, above a row of small silhouettes.',
  },
  {
    id: 'naresh-bollu', w: 1400, h: 1400, page: 43,
    artist: 'Naresh Bollu', role: 'Artist',
    bio: 'Naresh Bollu, a multifaceted artist, holds degrees in M.F.A Painting, B.F.A Print Making, and D.T.S.A Painting. His diverse portfolio includes solo and group exhibitions nationwide, showcasing his talent and dedication to the arts.',
    alt: 'Painting of a hornbill with a huge orange beak standing in front of a finely drawn city.',
  },
  {
    id: 'syed-ibrahim', w: 1400, h: 1345, page: 45,
    artist: 'Syed Ibrahim', role: 'Artist',
    bio: 'Syed Ibrahim began his career as a cinema banner artist and ventured into diverse mediums like pop, wood, and foam art. For the past five years, he has specialized in Arabic calligraphy, showcasing his work internationally and nationally in over 10 countries.',
    alt: 'Framed Arabic calligraphy in pale lettering inside a dark arch, surrounded by a gold star pattern.',
  },
]

export const artistCount = new Set(works.map((w) => w.artist)).size
// Titles stay as the artists gave them, in every language
export const titleOf = ({ title = 'Untitled' }) => (title === 'Untitled' ? t(title) : title)
export const factsOf = ({ medium, size }) => [t(medium), size?.replace('inches', t('inches'))].filter(Boolean).join(', ')
