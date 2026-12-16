import { PageHead } from '../components.jsx'
import { t, to } from '../i18n.js'
import { site } from '../site.js'

export default function Contact() {
  return (
    <>
      <PageHead title={t('Contact us')}>
        {t('Write to us about exhibitions, events, partnerships or membership.')}
      </PageHead>
      <section className="accent" aria-labelledby="email">
        <div className="wrap split">
          <h2 id="email">{t('Email')}</h2>
          <p className="lead contact-email"><a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </section>
      <section className="section wrap split" aria-labelledby="social">
        <h2 id="social">{t('Follow our work')}</h2>
        <ul className="contact-links">
          {site.socials.map((s) => <li key={s.url}><a href={s.url}>{s.name}</a></li>)}
        </ul>
      </section>
      <section className="section wrap split flush" aria-labelledby="join">
        <h2 id="join">{t('Become a member')}</h2>
        <div>
          <p className="lead">{t('We welcome artists and designers working in Telangana.')}</p>
          <a className="button" href={to('/b/join/')}>{t('Join the association')}</a>
        </div>
      </section>
    </>
  )
}
