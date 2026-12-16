import { PageHead, Rich } from '../components.jsx'
import { t } from '../i18n.js'
import { partner, site } from '../site.js'

export default function Join() {
  return (
    <>
      <PageHead title={t('Join the association')}>
        {t('TSAA welcomes sculptors, painters, printmakers, photographers, visual artists and designers working in Telangana.')}
      </PageHead>
      <section className="accent" aria-labelledby="portfolio">
        <div className="wrap split">
          <h2 id="portfolio">{t('Put your work online')}</h2>
          <div>
            <p className="lead">{t('Our partner, Art Community, hosts artist portfolios. Fill in its form to have your work listed in the directory.')}</p>
            <a className="button" href={partner.onboarding}>{t('Open the Art Community form')}</a>
          </div>
        </div>
      </section>
      {site.email && (
        <section className="section wrap split" aria-labelledby="contact">
          <h2 id="contact">{t('Ask about membership')}</h2>
          <p className="lead"><Rich text="Write to <a>{email}</a>." values={{ email: site.email }} links={[`mailto:${site.email}`]} /></p>
        </section>
      )}
    </>
  )
}
