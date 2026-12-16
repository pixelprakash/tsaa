import { Calendar, PageHead, Print } from '../components.jsx'
import { t, to } from '../i18n.js'
import { exhibition, topicPrints, topics } from '../site.js'

export default function Exhibitions() {
  return (
    <>
      <PageHead title={t('Exhibitions, workshops and programmes')}>
        {t('An annual show in Hyderabad, and camps, walks and workshops for members.')}
      </PageHead>
      <section className="dark" aria-labelledby="exhibition">
        <div className="wrap exhibition">
          <Print name="monsoon" alt={t('Engraving of a gallery hung with paintings, with a bronze sculpture on a plinth.')} width="1000" height="771" />
          <div>
            <h2 id="exhibition">{t(exhibition.name)}</h2>
            <dl className="facts">
              <div><dt>{t('Date')}</dt><dd>{t('Coming soon')}</dd></div>
              <div><dt>{t('Venue')}</dt><dd>{t(exhibition.venue)}, {t(exhibition.locality)}</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <Calendar />
      <section className="section wrap" aria-labelledby="programmes">
        <h2 id="programmes">{t('Programmes')}</h2>
        <p className="lead">{t('Dates for the next season will be announced here.')}</p>
        <ul className="programmes">
          {topics.map(([id, name, text]) => (
            <li key={id} id={id}>
              <Print name={topicPrints[id][0]} alt={t(topicPrints[id][1])} width="1000" height="495" />
              <h3>{t(name)}</h3>
              <p>{t(text)}</p>
              <a className="button button-small" href={to(`/b/contact/#${id}`)}>{t('Contact us')}<span className="sr-only">: {t(name)}</span></a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
