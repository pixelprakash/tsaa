import { ArtistRow, Out, PageHead, Partners } from '../components.jsx'
import { t } from '../i18n.js'
import { artists, mentorship, objectives, partner } from '../site.js'

export default function About() {
  return (
    <>
      <PageHead title={t('Our vision, mentorship and leadership')}>
        {t('TSAA was founded in 2017 as a shared platform for Telangana’s artists: a place to meet, exchange ideas and raise the profile of the state’s cultural heritage.')}
      </PageHead>
      <section className="section wrap" aria-labelledby="vision">
        <h2 id="vision">{t('What we work towards')}</h2>
        <Terms items={objectives} />
      </section>
      <section className="accent" id="mentorship" aria-labelledby="mentorship-title">
        <div className="wrap">
          <h2 id="mentorship-title">{t('Mentorship')}</h2>
          <Terms items={mentorship} />
        </div>
      </section>
      <section className="section wrap" aria-labelledby="founders">
        <h2 id="founders">{t('Co-founders')}</h2>
        <ul className="artists">
          {artists.map((a) => <ArtistRow key={a.id} artist={a} />)}
        </ul>
      </section>
      <section className="section wrap split" aria-labelledby="partners">
        <h2 id="partners">{t('Our partner, Art Community')}</h2>
        <div>
          <p className="lead">{t('Art Community is a directory of artists from across India. It hosts the portfolios of TSAA artists.')}</p>
          <Out className="link" href={partner.url}>{t('Visit artcommunity.in')}</Out>
        </div>
      </section>
      <Partners />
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
