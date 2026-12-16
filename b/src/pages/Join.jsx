import { Out, PageHead, Rich } from '../components.jsx'
import { t } from '../i18n.js'
import { partner, site } from '../site.js'

export default function Join() {
  return (
    <>
      <PageHead title={t('Join the association')}>
        {t('TSAA welcomes sculptors, painters, printmakers, photographers, visual artists and designers working in Telangana.')}
      </PageHead>
      <section className="section wrap split" aria-labelledby="community">
        <h2 id="community">{t('Join our community on WhatsApp')}</h2>
        <div>
          <p className="lead">{t('Meet other artists in the TSAA General group.')}</p>
          <Out className="button button-light" href={site.whatsapp}>{t('Join the WhatsApp group')}</Out>
          <figure className="qr">
            <img src="/images/whatsapp-group.webp" alt={t('QR code for the TSAA WhatsApp group')} width="604" height="604" loading="lazy" decoding="async" />
            <figcaption>{t('On a computer? Scan this with your phone.')}</figcaption>
          </figure>
        </div>
      </section>
      <section className="accent" aria-labelledby="portfolio">
        <div className="wrap split">
          <h2 id="portfolio">{t('Put your work online')}</h2>
          <div>
            <p className="lead">{t('Our partner, Art Community, hosts artist portfolios. Fill in its form to have your work listed in the directory.')}</p>
            <Out className="button" href={partner.onboarding}>{t('Open the Art Community form')}</Out>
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
