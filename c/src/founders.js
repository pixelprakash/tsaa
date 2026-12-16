// Founder profiles. Sources:
//   Hothi Baswaraj: text and brochure supplied by TSAA, plus the Siasat report
//     on his July 2026 show (venue, dates, Tank Bund statue)
//   Ganesh Kumar Malthurkar: his artist résumé
//   Kota Parthasaradhi: the biography supplied in December 2026, and the TSAA booklet for the 2024 Salar Jung Museum show
// Phone numbers and email addresses are the ones the co-founders sent for publishing here.
// A record is [year, text]; leave the year empty when the source gives none.

export const founders = [
  {
    id: 'kota-partha-saradhi',
    phone: '+91 98496 37088',
    email: 'kotaps@gmail.com',
    name: 'Kota Parthasaradhi',
    museumName: 'Partha Saradhi Kota',
    office: 'Co-founder and President',
    voice: 'Art must connect with people and nature. By creating platforms for artists to share their stories, processes, and ideas, we can strengthen public awareness and appreciation of Indian art.',
    tagline: 'Sculptor | Visual Artist | Overland Explorer | Cultural Researcher | Environmental Advocate | Co-founder, TSAA',
    craft: 'Sculptor',
    portrait: { w: 480, h: 609, alt: 'Portrait of Kota Parthasaradhi with his sculpture Yodha behind him.' },
    summary: 'Sculptor, activist and nature explorer, recognised for his works “Yodha” and the series “Our Tribes”.',
    about: [
      'Kota Parthasaradhi is an accomplished sculptor and visual artist with an MFA in Sculpture from the University of Mysore and a BFA from JNTU, Hyderabad, where he received the Gold Medal.',
      'His sculptural practice explores material, form, texture and the connections between art, culture and society. His works have been exhibited nationally and are held in institutional, corporate and private collections.',
      'A passionate cultural explorer and motorcycle traveller, he documents India’s indigenous communities, traditional knowledge and relationship with nature. His interests in tribal heritage, environmental conservation and sustainable living deeply inform his artistic practice. As co-founder of TSAA, he is committed to strengthening the artistic community and promoting visual arts in Telangana.',
    ],
    // His own photographs, in rows as they hang on a wide screen. Only “Yodha” has come with a title.
    folder: 'kota-works',
    works: [
      [
        { id: 'warrior-wood-metal', w: 680, h: 1018, title: 'Yodha', alt: 'Warrior’s head carved in wood, wearing a dark metal helmet, chains and shoulder armour, photographed outdoors.' },
        { id: 'pair-pipe', w: 427, h: 640, alt: 'Two wooden figures standing side by side, joined at the shoulders by a steel pipe that forms their arms.' },
        { id: 'pair-pipe-detail', w: 640, h: 424, alt: 'Close view of the two wooden heads, with round metal eyes, above the steel pipe.' },
        { id: 'figure-wood-chains', w: 427, h: 640, alt: 'Standing wooden figure of a man with chains around his neck, hands and feet.' },
      ],
      [
        { id: 'figure-slate-chains', w: 706, h: 436, alt: 'Reddish figure lying face down on a slate covered in Hindi writing, its hands and feet chained to iron rings.' },
        { id: 'raised-arms-relief', w: 539, h: 356, alt: 'Clay relief of seven figures in a row with open mouths and raised arms.' },
      ],
      [
        { id: 'pair-log-front', w: 539, h: 806, alt: 'Two wooden figures with metal arms standing close together in front of a hollowed, rough tree trunk.' },
        { id: 'pair-log-side', w: 539, h: 806, alt: 'The same two figures and tree trunk seen from the side.' },
        { id: 'woman-terracotta-earrings', w: 1037, h: 1030, alt: 'Framed clay relief of a woman’s face under a head covering, with large earrings and a heavy necklace.' },
        { id: 'woman-terracotta-necklaces', w: 706, h: 688, alt: 'Framed clay relief of a woman’s face under a head covering, with a forehead ornament and many necklaces.' },
      ],
      [
        { id: 'beetle-wood-top', w: 448, h: 402, alt: 'Polished wooden beetle with thin metal legs and curved black jaws, seen from above.' },
        { id: 'beetle-wood-side', w: 566, h: 425, alt: 'The same wooden beetle seen from the front, showing its round black eyes.' },
        { id: 'insect-stone', w: 706, h: 500, alt: 'Blue-grey stone insect with large black eyes and a row of short metal legs, on a black background.' },
      ],
      [
        { id: 'insect-steel-lawn', w: 706, h: 527, alt: 'Giant metal insect on long bent legs, standing on a green lawn with buildings behind.' },
        { id: 'insect-steel-head', w: 704, h: 937, alt: 'The head of a giant metal insect seen from below, filled with rounded tanks and metal parts.' },
        { id: 'insect-stone-broken', w: 706, h: 449, alt: 'Pale stone insect in two parts with a jagged gap between them, lying on a slab outdoors.' },
      ],
      [
        { id: 'herdsman-cattle', w: 638, h: 289, alt: 'Wooden herdsman with a staff and five cattle, set on a long piece of rough, dark timber.' },
        { id: 'carving-stone', w: 706, h: 932, alt: 'A sculptor in a red shirt bending over a large block of stone, carving it with a hammer and chisel.' },
      ],
    ],
    sections: [
      {
        title: 'Education',
        records: [
          ['', 'MFA in Creative Sculpture, University of Mysore'],
          ['', 'BFA in Sculpture, JNTU'],
        ],
      },
      {
        title: 'With TSAA',
        records: [
          ['2024', 'Art Group Show, Salar Jung Museum, Hyderabad'],
          ['2024', 'Panel on storytelling in arts, design and heritage, Art + Design, Salar Jung Museum'],
        ],
      },
    ],
    alumniOf: ['JNTU', 'University of Mysore'],
    sameAs: [],
  },
  {
    id: 'hothi-baswaraj',
    phone: '+91 99516 69922',
    email: 'hbraj.nkl@gmail.com',
    name: 'Dr. Hothi Baswaraj',
    museumName: 'Dr. Hothi Baswaraj',
    office: 'Co-founder and General Secretary',
    craft: 'Sculptor, painter and creative artist',
    portrait: { w: 884, h: 1068, alt: 'Portrait of Dr. Hothi Baswaraj in a yellow kurta and patterned scarf.' },
    summary: 'Contemporary sculptor and painter from Telangana, known for monumental public statues.',
    about: [
      'Dr. Hothi Baswaraj, born on 19 June 1979, is a contemporary sculptor and painter from Telangana. He is known for monumental public statues and for sculpting blindfolded.',
      'He has made statues of national leaders, saints, social reformers and tribal heroes, and large-scale sculptures for tribal museums across Telangana and Andhra Pradesh. He has taken part in 11 art camps and 40 national group exhibitions, and holds 16 state and national honours.',
      'His work draws on the Lingayat philosophy of Basaveshwara, the traditions of Telangana, tribal heritage and the natural world. He works in stone, bronze, wood, fibre, iron and mixed media.',
    ],
    quote: 'Every sculpture carries a story; every form carries a message.',
    sections: [
      {
        title: 'Solo exhibition',
        photo: { src: '/press/basava-visitors-2026.webp', w: 1280, h: 720, alt: 'A group of visitors looking at a tall dark metal sculpture of a bull while one of them points to its details.', caption: 'Visitors at the Basava exhibition, State Gallery of Art, Madhapur' },
        records: [['2026', 'Basava, Chitramayee State Gallery of Art, Madhapur, Hyderabad, 25 to 30 July']],
      },
      {
        title: 'Awards',
        awards: true,
        records: [
          ['2024', 'National Award, Indian Academy of Fine Arts, Amritsar, Punjab, at the 89th All India Exhibition of Arts'],
          ['2023', 'Viswa Guru World Record for a turmeric Ganesha sculpture, 5 feet 6 inches high, made with 51 kg of turmeric powder'],
          ['2018', 'Best Sculptor Award, Telangana Government, Formation Day, Sangareddy district'],
          ['2017', 'Highly Commendable Certificate, 76th All India Art Exhibition, Hyderabad Art Society'],
          ['2017', 'Basava Gaurava Sanman, Telangana Government, Basaveshwara statue installed at Tank Bund, Hyderabad'],
          ['2017', 'Best Sculpture Award, and Jury Award in 2013, national art, sculpture and painting competition, Sri Ajanta Kalaramam, Tenali, Andhra Pradesh'],
          ['2015', 'State Best Citizen of Telangana State Award, A.P. State Cultural Awareness Society, Vizag'],
          ['2015', 'Best Sculptor Artist Award, Telangana Formation Day, Nyalkal Mandal, Medak district'],
          ['2012', 'Ugadi Puraskar Best Sculptor Award, Vibhas Shwanchanda Seva, Gajwel, Medak'],
          ['2007', 'First State Level Award, State Gallery of Fine Arts, Chitramayee, Hyderabad'],
          ['2006', 'Cash Award, A.P. State Level Exhibition, PS Telugu University, Hyderabad'],
          ['2005', 'Silver Medal, All India National Arts, Agnipath Arts Society, New Delhi'],
          ['2005', 'Merit Certificate, Hyderabad Art Society'],
          ['2004', 'AIFACS State Level, Andhra Pradesh'],
          ['2003', 'Award, PS Telugu University Art Competition, Hyderabad'],
          ['2002', 'Highly Commendable Certificate, Hyderabad Art Society'],
        ],
      },
      {
        title: 'Art camps',
        records: [
          ['2019', 'Painting camp for the Telangana Government anniversary celebrations, State Gallery of Art'],
          ['2014', 'Artistic Expression, scrap material, on “Goddess of Durga”, sponsored by Archaeology and Museums, Government of Andhra Pradesh'],
          ['2013', 'Artistic Expressions, scrap sculpture camp on Ganesh-3, Department of A.P. Tourism'],
          ['2013', 'Artistic Expressions, scrap sculpture camp on birds and animals, State Gallery of Art, Hyderabad'],
          ['2007', 'KSK Energy Ventures Ltd., Hyderabad'],
          ['2006', 'Variations-06, a camp of young artists from all over India, St. Xavier’s College, Ahmedabad, Gujarat'],
          ['2005', 'Lalit Kala Akademi Regional Centre, Chennai, at Visual Arts, Bangalore University, Bangalore'],
          ['2003', 'PSTU Art Camp, Hyderabad'],
          ['2003', 'JNTU terracotta camp, Hyderabad'],
          ['2003', 'A.P. Tourism stone camp, Shilparamam, Hyderabad'],
          ['2002', 'International Sculpture Symposium by P.L. Raju Construction Pvt. Ltd., Shilparamam, Hyderabad'],
        ],
      },
      {
        title: 'Education and teaching',
        records: [
          ['', 'MFA in Creative Sculpture, Mysore'],
          ['2003', 'BFA in Sculpture, JNTU, Hyderabad'],
          ['2004–05', 'Gold medalist, JNTU College of Fine Arts'],
          ['2005', 'Faculty, JNTU College of Fine Arts, Hyderabad'],
          ['', 'TTC in Drawing, A.P. Government'],
        ],
      },
      {
        title: 'Collections',
        records: [
          'Lalit Kala Akademi Regional Centre, Chennai, at Visual Arts, Bangalore University, Bengaluru',
          'State Art Gallery, Kavuri Hills, Hyderabad',
          'A.P. Tourism, Shilparamam, Hyderabad',
          'P.L. Raju Construction Pvt. Ltd., Hyderabad',
          'PSTU Nampally, Hyderabad',
          'JNTU Open Art Gallery, Hyderabad',
          'Rotary Club of Hyderabad',
          'AIFACS, New Delhi',
          'KSK Energy Ventures Ltd., Hyderabad',
          'St. Xavier’s College, Ahmedabad, Gujarat',
        ].map((text) => ['', text]),
      },
    ],
    born: '1979-06-19',
    alumniOf: ['JNTU College of Fine Arts, Hyderabad'],
    sameAs: [],
  },
  {
    id: 'ganesh-kumar-malthurkar',
    phone: '+91 99129 33546',
    email: 'artandganesh@gmail.com',
    name: 'Ganesh Kumar Malthurkar',
    alternateName: 'Gannu',
    museumName: 'Ganesh Kumar Malthurkar (? Gannu)',
    office: 'Co-founder and Vice President',
    voice: 'TSAA’s collective vision is rooted in creating a strong platform for artists, encouraging creative exchange and strengthening the professional art community.',
    signature: '(?Gannu)', // how he signs his work
    tagline: 'Sculptor | Innovator | Design Researcher | Co-founder, TSAA',
    craft: 'Sculptor, innovator and design researcher',
    portrait: { w: 480, h: 609, alt: 'Portrait of Ganesh Kumar Malthurkar in a cream shirt, looking to one side.' },
    summary: 'Sculptor, innovator and PhD researcher in Art and Design Education at IIT Hyderabad.',
    about: [
      'Ganesh Kumar Malthurkar is a multidisciplinary sculptor, innovator, and UX design professional with over 15 years of industry experience. He is a PhD Scholar in Art and Design Education at the Department of Design, IIT Hyderabad.',
      'His sculptural practice spans clay, terracotta, wood, stone, metal and fibre, bringing traditional materials into dialogue with contemporary technologies. He explores augmented reality, virtual reality and artificial intelligence in sculptural and spatial experiences.',
      'A holder of four utility patents and US grants for design solutions. He is also the founder of InnoMission, an initiative connecting academia, industry, and government through open innovation.',
    ],
    quote: 'Artist’s hands. Designer’s mind. Researcher’s curiosity.',
    folder: 'ganesh-works',
    works: [
      [
        { id: 'gannu-wood', w: 1400, h: 954, museum: true, alt: 'Sculpture of three curved slabs of wood stacked on a rod, each with thin metal stalks rising from one end.' },
        { id: 'gannu-bird', w: 804, h: 546, museum: true, alt: 'Sculpture of a round bird hatching from a cracked egg, with feathers of fine sticks, standing on a board.' },
      ],
      [
        { id: 'jointed-forms-log', w: 587, h: 760, alt: 'Two pale, jointed wooden forms, one tall and one small, rising from a dark log.' },
        { id: 'chained-torso', w: 595, h: 770, alt: 'Carved wooden torso and legs with a keyhole on the belly, a metal bar at the waist and chains down to rings at the ankles.' },
        { id: 'curved-block-post', w: 361, h: 770, alt: 'Curved wooden block on top of a tall, tapering wooden post.' },
        { id: 'face-bent-forms', w: 561, h: 764, alt: 'Dark face with closed eyes and a moustache on a wooden stand, between two bent wooden forms with blackened ends.' },
      ],
    ],
    sections: [
      {
        title: 'Awards',
        awards: true,
        records: [
          ['2024', 'Young Researcher Award, Design Innovation Center, IIT Hyderabad'],
          ['2006', 'Special Appreciation Award, 72nd All India Art Exhibition, Amritsar, Punjab'],
          ['2005', 'Gold Medal, All India Art Contest, Agnipath, New Delhi'],
          ['2005', 'Highly Commendable Certificate, Hyderabad Art Society'],
          ['2003', 'Highly Commendable Certificate, Hyderabad Art Society'],
        ],
      },
      {
        title: 'Exhibitions',
        records: [
          ['2024', 'Art Group Show, Salar Jung Museum, Hyderabad'],
          ['2024', 'Telangana Art Group Show, State Art Gallery, Hyderabad'],
          ['2016', 'State Level Art Exhibition, Chitramayee State Art Gallery, Hyderabad'],
          ['2012', 'Nostalgia, National Group Art Exhibition, State Art Gallery, Hyderabad'],
          ['2006', '72nd All India Art Exhibition of Arts, Amritsar, Punjab'],
          ['2006', 'AIFACS 78th Annual All India Art Exhibition, New Delhi'],
          ['2005', '65th All India Art Exhibition, Hyderabad Art Society'],
          ['2005', 'All India Art Exhibition, Agnipath, New Delhi'],
          ['2004', 'Sculptors Exhibition, JNTU, Hyderabad'],
          ['2003', '63rd All India Art Exhibition, Hyderabad Art Society'],
          ['2003', 'Open Art Gallery, Durgam Cheruvu, Madhapur, Hyderabad'],
          ['2003', 'Group Exhibition, JNTU, Hyderabad'],
        ],
      },
      {
        title: 'Curation',
        records: [
          ['2025', 'Typo Art Workshop, IKEA Hyderabad'],
          ['2024', 'Art Group Show, Salar Jung Museum, for World Heritage Day'],
          ['2012', 'Nostalgia, National Group Art Show'],
          ['2004', 'Scribbles ICT, artist exhibition, Hyderabad'],
        ],
      },
      {
        title: 'Art camps',
        records: [
          ['2004', 'Scribbles sculpture workshop, Genesis School, Hyderabad'],
          ['2003', 'Installation camp, JNTU, Hyderabad'],
          ['2002', 'Terracotta camp, JNTU, Hyderabad'],
        ],
      },
      {
        title: 'Education',
        records: [
          ['2024', 'Pursuing a PhD in Design Education, Design Department, IIT Hyderabad'],
          ['', 'Junior Fellowship, Ministry of Education, Government of India'],
          ['2018', 'Strategic Design Program, Rhode Island School of Design'],
          ['2013', 'MSc Psychology, Madras University'],
          ['2010', 'MA in Advertising and Public Relations, Madurai Kamaraj University'],
          ['2006', 'Art History and Aesthetics (bridge course), MS University, Baroda'],
          ['2005', 'BFA in Sculpture and Visual Communication, JNTU, Hyderabad'],
          ['2003', 'Teacher Training Certification in Drawing'],
          ['2001', 'Bachelor of Commerce and Computer Science, Osmania University'],
          ['2001', 'Certificate in Residential Interior Design, JNTU'],
          ['', 'Certified Usability Analyst, Human Factors International'],
        ],
      },
      {
        title: 'Teaching and membership',
        records: [
          ['', 'Board of Studies, JNAFA University'],
          ['', 'Design Thinking workshops for students and professionals'],
          ['', 'Member, Hyderabad Art Society'],
        ],
      },
    ],
    alumniOf: ['JNTU, Hyderabad', 'Madras University', 'Madurai Kamaraj University', 'Osmania University'],
    website: 'https://www.ganeshmalthurkar.com/',
    sameAs: ['https://artcommunity.in/artist-directory/gannu'],
  },
]

export const profilePath = (id) => `/artists/${id}/`
