import { ArtistRow, Lead, Out, Partners } from '../components.jsx'
import { t, to } from '../i18n.js'
import { artists, objectives, partner } from '../site.js'

export default function About() {
  return (
    <>
      <div className="page-head wrap">
        <h1>{t('Our vision')}</h1>
        <p className="vision">{t('To create a thriving and collaborative artistic community where artists are empowered, creativity flourishes, and Telangana’s art and visual culture inspire generations.')}</p>
      </div>
      <section className="section wrap flush" aria-labelledby="vision">
        <h2 id="vision">{t('What we work towards')}</h2>
        <Terms items={objectives} />
      </section>
      <section className="section wrap flush" aria-labelledby="founders">
        <h2 id="founders">{t('The People Behind the Vision')}</h2>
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
        </li>
      ))}
    </ul>
  )
}
