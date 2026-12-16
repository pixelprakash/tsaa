import { Out } from '../components.jsx'
import { founders, profilePath } from '../founders.js'
import { t, to } from '../i18n.js'
import { mentorship, objectives, partner } from '../site.js'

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
      <section className="soft" aria-labelledby="founders">
        <div className="wrap">
          <h2 id="founders">{t('Meet the co-founders')}</h2>
          <ul className="people">
            {founders.map((f) => (
              <li key={f.id} id={f.id}>
                <a href={to(profilePath(f.id))}>
                  <img src={`/founders/${f.id}.webp`} alt="" width={f.portrait.w} height={f.portrait.h} loading="lazy" decoding="async" />
                  <h3>{f.name}</h3>
                </a>
                <p className="quiet">{t(f.office.replace('Co-founder and ', ''))}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section wrap" id="mentorship" aria-labelledby="mentorship-title">
        <h2 id="mentorship-title">{t('Learn from each other')}</h2>
        <Terms items={mentorship} />
      </section>
      <section className="section wrap flush intro-row" aria-labelledby="portfolio">
        <h2 id="portfolio">{t('Your work, online')}</h2>
        <div>
          <p className="lead">{t('Our partner, Art Community, gives artists a digital portfolio that people across India can find.')}</p>
          <Out className="more" href={partner.url}>{t('Visit Art Community')}</Out>
        </div>
      </section>
    </>
  )
}

function Terms({ items }) {
  return (
    <ul className="terms">
      {items.map((i) => (
        <li key={i.name}>
          <h3>{t(i.name)}</h3>
          {i.text && <p>{t(i.text)}</p>}
        </li>
      ))}
    </ul>
  )
}
