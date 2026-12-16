import { Out, PageHead, Social } from '../components.jsx'
import { t } from '../i18n.js'
import { partner, site, topics } from '../site.js'

export default function Contact() {
  return (
    <>
      <PageHead title={t('Contact and join us')}>
        {t('Write to us about exhibitions, events, partnerships or membership.')}
      </PageHead>
      <section className="section wrap split flush" aria-labelledby="form">
        <div>
          <h2 id="form">{t('Send us a message')}</h2>
          <p>{t('This opens your email app with your details filled in. Press send there to reach us.')}</p>
          <ul className="topics">
            {topics.map(([id, name, text]) => (
              <li key={id} id={id}>
                <h3><button type="button" data-topic={t(name)}>{t(name)}</button></h3>
                <p>{t(text)}</p>
              </li>
            ))}
          </ul>
        </div>
        {/* The script in index.html turns the answers into an email */}
        <form className="form" action={`mailto:${site.email}`} method="post" encType="text/plain" data-contact={t('Message from the TSAA website')}>
          <p className="quiet"><Star /> {t('Required')}</p>
          <Field id="name" label={t('Name')} autoComplete="name" required />
          <Field id="phone" label={t('Phone number')} type="tel" autoComplete="tel" required />
          <Field id="from" label={t('Email address')} type="email" autoComplete="email" required />
          <Field id="links" label={t('Portfolio or social links')} hint={t('Put each link on its own line.')} rows="3" />
          <div className="field">
            <label htmlFor="kind">{t('What is your query about?')}<Star /></label>
            <select id="kind" name={t('Query')} data-kind="" defaultValue="" required>
              <option value="" disabled>{t('Choose one')}</option>
              {topics.map(([id, name]) => <option key={id}>{t(name)}</option>)}
              <option>{t('Others')}</option>
            </select>
          </div>
          <Field id="message" label={t('Message')} rows="6" required />
          <button className="button" type="submit">{t('Write the email')}</button>
          <p role="status" data-sent={t('Your email app should now be open. If it isn’t, write to {email}.', site)}></p>
        </form>
      </section>
      <section className="accent" aria-labelledby="join">
        <div className="wrap split">
          <div>
            <h2 id="join">{t('Join the association')}</h2>
            <p className="lead">{t('TSAA welcomes sculptors, painters, printmakers, photographers, visual artists and designers working in Telangana.')}</p>
          </div>
          <div className="join-ways">
            <div>
              <h3>{t('Join our community on WhatsApp')}</h3>
              <p>{t('Meet other artists in the TSAA General group.')}</p>
              <Out className="button" href={site.whatsapp}>{t('Join the WhatsApp group')}</Out>
              <figure className="qr">
                <img src="/images/whatsapp-group.webp" alt={t('QR code for the TSAA WhatsApp group')} width="604" height="604" loading="lazy" decoding="async" />
                <figcaption>{t('On a computer? Scan this with your phone.')}</figcaption>
              </figure>
            </div>
            <div>
              <h3>{t('Put your work online')}</h3>
              <p>{t('Our partner, Art Community, hosts artist portfolios. Fill in its form to have your work listed in the directory.')}</p>
              <Out className="button" href={partner.onboarding}>{t('Open the Art Community form')}</Out>
            </div>
          </div>
        </div>
      </section>
      <section className="section wrap split" aria-labelledby="email">
        <h2 id="email">{t('Email')}</h2>
        <p className="lead contact-email"><a href={`mailto:${site.email}`}>{site.email}</a></p>
      </section>
      <section className="section wrap split flush" aria-labelledby="social">
        <h2 id="social">{t('Follow our work')}</h2>
        <ul className="contact-links">
          {site.socials.map((s) => <li key={s.url}><Social {...s} /></li>)}
        </ul>
      </section>
    </>
  )
}

function Field({ id, label, hint, rows, ...input }) {
  const Box = rows ? 'textarea' : 'input'
  return (
    <div className="field">
      <label htmlFor={id}>{label}{input.required ? <Star /> : <span className="quiet"> {t('(optional)')}</span>}</label>
      {hint && <p className="quiet" id={`${id}-hint`}>{hint}</p>}
      <Box id={id} name={label} rows={rows} aria-describedby={hint && `${id}-hint`} {...input} />
    </div>
  )
}

// Screen readers already announce a required field, so they skip the star
function Star() {
  return <span className="star" aria-hidden="true">*</span>
}
