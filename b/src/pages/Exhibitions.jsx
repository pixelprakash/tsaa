import { Calendar, PageHead, Print } from '../components.jsx'
import { t } from '../i18n.js'
import { exhibition, isPast, programmes } from '../site.js'

export default function Exhibitions() {
  const past = isPast(exhibition)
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
              <div><dt>{t(past ? 'Opened' : 'Opens')}</dt><dd><time dateTime={exhibition.start}>{t(exhibition.startLabel)}</time></dd></div>
              <div><dt>{t('Venue')}</dt><dd>{t(exhibition.venue)}, {t(exhibition.locality)}</dd></div>
              <div><dt>{t('Theme')}</dt><dd>{t(exhibition.theme)}</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <Calendar />
      <section className="section wrap" aria-labelledby="programmes">
        <h2 id="programmes">{t('Programmes')}</h2>
        <p className="lead">{t('Dates for the next season will be announced here.')}</p>
        <ul className="programmes">
          {programmes.map((p) => (
            <li key={p.id} id={p.id}>
              <Print name={p.image} alt={t(p.alt)} width="1000" height="495" />
              <h3>{t(p.name)}</h3>
              <p>{t(p.text)}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
