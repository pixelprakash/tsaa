import { ArtistRow, Lead, Out, PageHead, Partners } from '../components.jsx'
import { t, to } from '../i18n.js'
import { artists, mentorship, objectives, partner } from '../site.js'

export default function About() {
  return (
    <>
      <PageHead title="A Collective Voice for Art, Artists and Heritage" text={[
        'The Telangana Sculptors and Artists Association (TSAA) was founded in 2017 with a shared vision: to bring artists together, strengthen the creative community and celebrate the artistic and cultural heritage of Telangana.',
        'TSAA provides a common platform for sculptors, painters, printmakers, photographers, visual artists and designers to connect, exchange ideas and present their work. The association recognises the importance of both traditional artistic knowledge and contemporary creative practices, encouraging dialogue between generations, disciplines and communities.',
        'At its heart, TSAA believes that artists play an essential role in shaping cultural identity, enriching society and inspiring future generations.',
      ]} />
      <section className="section wrap" aria-labelledby="vision">
        <h2 id="vision">{t('Our Vision in Action')}</h2>
        <Lead text={['Our work is guided by a commitment to building a connected, supportive and culturally engaged artistic community.']} />
        <Terms items={objectives} />
      </section>
      <section className="accent" id="mentorship" aria-labelledby="mentorship-title">
        <div className="wrap">
          <h2 id="mentorship-title">{t('Learning Through Experience. Growing Through Exchange.')}</h2>
          <Lead text={[
            'Artistic growth is a continuous journey shaped by practice, observation, experimentation and the exchange of knowledge. TSAA recognises the value of bringing artists at different stages of their journeys together.',
            'Through mentorship-oriented interactions, learning opportunities and professional exchange, the association aims to encourage emerging practitioners and strengthen connections within the artistic community.',
          ]} />
          <Terms items={mentorship} />
        </div>
      </section>
      <section className="section wrap" aria-labelledby="founders">
        <h2 id="founders">{t('The People Behind the Vision')}</h2>
        <Lead text={['TSAA emerged from a shared belief in the value of collective action for the arts. Its co-founders brought together their artistic experience, professional perspectives and commitment to building a stronger platform for artists in Telangana.']} />
        <ul className="artists">
          {artists.map((a) => <ArtistRow key={a.id} artist={a} />)}
        </ul>
      </section>
      <section className="section wrap split flush" aria-labelledby="partners">
        <h2 id="partners">{t('Extending Artist Visibility Beyond Boundaries')}</h2>
        <div>
          <Lead text={[
            'TSAA believes that artists deserve greater visibility and opportunities to connect with wider audiences.',
            'Art Community is a digital artist directory that helps artists present their portfolios, showcase their work and become discoverable by art enthusiasts, institutions and creative communities across India.',
            'Through this association with Art Community, TSAA artists can take their creative presence beyond physical exhibitions and build a digital portfolio of their artistic journey.',
          ]} />
          <Out className="button" href={partner.url}>{t('Explore Art Community')}</Out>
        </div>
      </section>
      <Partners title="A Shared Ecosystem for Art and Culture" text={[
        'The artistic landscape grows through connections between artists, cultural institutions, museums, galleries, educational organisations and heritage initiatives.',
        'TSAA values these connections as opportunities for knowledge exchange, creative collaboration and wider public engagement. Through institutional interactions and creative partnerships, the association seeks to contribute to a more connected and dynamic cultural ecosystem.',
      ]}>
        <a className="button" href={to('/contact/')}>{t('Connect with TSAA')}</a>
      </Partners>
    </>
  )
}

function Terms({ items }) {
  return (
    <ul className="terms">
      {items.map((i) => (
        <li key={i.name}>
          <h3>{t(i.name)}</h3>
          <p>{t(i.text)}</p>
        </li>
      ))}
    </ul>
  )
}
