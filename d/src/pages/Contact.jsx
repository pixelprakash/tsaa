import { Out, PageHead, Social } from '../components.jsx'
import { t } from '../i18n.js'
import { partner, site, topics } from '../site.js'

export default function Contact() {
  return (
    <>
      <PageHead title="Say hello" text="Tell us who you are and what you have in mind. We’d love to hear from you." />
      <section className="section wrap flush contact" aria-label={t('Write to us')}>
        {/* The script in index.html turns the answers into an email */}
        <form className="form" action={`mailto:${site.email}`} method="post" encType="text/plain" data-contact={t('Message from the TSAA website')}>
          <p className="quiet"><Star /> {t('Required')}</p>
          <Field id="name" label={t('Full name')} autoComplete="name" required />
          <Field id="phone" label={t('Phone number')} type="tel" autoComplete="tel" required />
          <Field id="from" label={t('Email')} type="email" autoComplete="email" required />
          <div className="field">
            <label htmlFor="kind">{t('What is it about?')}<Star /></label>
            <select id="kind" name={t('About')} data-kind="" defaultValue="" required>
              <option value="" disabled>{t('Choose one')}</option>
              {topics.map(({ id, enquiry }) => <option key={id} data-id={id}>{t(enquiry)}</option>)}
              <option>{t('Something else')}</option>
            </select>
          </div>
          <Field id="message" label={t('Message')} rows="5" required />
          <Field id="links" label={t('Links to your work')} rows="2" />
          <button className="button" type="submit">{t('Continue in email')}</button>
          <p className="quiet">{t('Your email app opens with this message ready. Press send there.')}</p>
          <p role="status" data-sent={t('Your email app should now be open. If it isn’t, write to {email}.', site)}></p>
        </form>
        <div className="contact-ways">
          <div>
            <h2>{t('Email')}</h2>
            <p className="contact-email"><a href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
          <div>
            <h2>{t('Follow')}</h2>
            <ul className="contact-links">
              {site.socials.map((s) => <li key={s.url}><Social {...s} /></li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="invite" aria-labelledby="join">
        <div className="wrap join">
          <div>
            <h2 id="join">{t('Join TSAA')}</h2>
            <p className="lead">{t('Are you a sculptor, painter, printmaker, photographer, visual artist or designer in Telangana? Come and join us.')}</p>
            <button className="button" type="button" data-topic={t('Membership')}>{t('Ask about membership')}</button>
          </div>
          <ul>
            <li>
              <div>
                <h3>{t('Meet us on WhatsApp')}</h3>
                <p>{t('Hear about shows, events and opportunities.')}</p>
                <Out className="more" href={site.whatsapp}>{t('Join the group')}</Out>
              </div>
              <img className="qr" src="/images/whatsapp-group.webp" alt={t('QR code for the TSAA WhatsApp group. Scan it with your phone.')} width="604" height="604" loading="lazy" decoding="async" />
            </li>
            <li>
              <div>
                <h3>{t('Put your work online')}</h3>
                <p>{t('Create a portfolio with our partner, Art Community.')}</p>
                <Out className="more" href={partner.onboarding}>{t('Create your portfolio')}</Out>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}

function Field({ id, label, rows, ...input }) {
  const Box = rows ? 'textarea' : 'input'
  return (
    <div className="field">
      <label htmlFor={id}>{label}{input.required ? <Star /> : <span className="quiet"> {t('(optional)')}</span>}</label>
      <Box id={id} name={label} rows={rows} {...input} />
    </div>
  )
}

// Screen readers already announce a required field, so they skip the star
function Star() {
  return <span className="star" aria-hidden="true">*</span>
}
