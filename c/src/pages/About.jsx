import { ArtistRow, Out, Partners } from '../components.jsx'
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
        <h2 id="partners">{t('Our partner, Art Community')}</h2>
        <div>
          <p className="lead">{t('Art Community is a directory of artists from across India. It hosts the portfolios of TSAA artists.')}</p>
          <Out className="link" href={partner.url}>{t('Visit artcommunity.in')}</Out>
        </div>
      </section>
      <Partners title="A Shared Ecosystem for Art and Culture" text={[
        'The artistic landscape grows through connections between artists, cultural institutions, museums, galleries, educational organisations and heritage initiatives.',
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
