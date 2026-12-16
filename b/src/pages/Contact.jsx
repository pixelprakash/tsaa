import { Out, PageHead } from '../components.jsx'
import { t, to } from '../i18n.js'
import { site } from '../site.js'

// Boxes beside the form. Each is also a choice in its dropdown, and picks it when pressed.
const topics = [
  ['Artist residency at Hampi', 'Ask about dates, who can apply and what the residency offers.'],
  ['TSAA annual art show', 'Ask about showing your work, visiting or supporting the show.'],
  ['Art camps', 'Ask about taking part in a camp, or hosting one with us.'],
  ['Volunteer with TSAA', 'Offer your time at our exhibitions, walks and workshops.'],
  ['Collaborative programmes', 'Plan an exhibition, workshop or walk with us, as an institution or a group.'],
]

export default function Contact() {
  return (
    <>
      <PageHead title={t('Contact us')}>
        {t('Write to us about exhibitions, events, partnerships or membership.')}
      </PageHead>
      <section className="section wrap split flush" aria-labelledby="form">
        <div>
          <h2 id="form">{t('Send us a message')}</h2>
          <p>{t('This opens your email app with your details filled in. Press send there to reach us.')}</p>
          <ul className="topics">
            {topics.map(([name, text]) => (
              <li key={name}>
                <h3><button type="button" data-topic={t(name)}>{t(name)}</button></h3>
                <p>{t(text)}</p>
              </li>
            ))}
          </ul>
        </div>
        {/* The script in index.html turns the answers into an email */}
        <form className="form" action={`mailto:${site.email}`} method="post" encType="text/plain" data-contact={t('Message from the TSAA website')}>
          <Field id="name" label={t('Name')} autoComplete="name" required />
          <Field id="phone" label={t('Phone number')} type="tel" autoComplete="tel" />
          <Field id="from" label={t('Email address')} type="email" autoComplete="email" required />
          <Field id="links" label={t('Portfolio or social links')} hint={t('Put each link on its own line.')} rows="3" />
          <div className="field">
            <label htmlFor="kind">{t('What is your query about?')}</label>
            <select id="kind" name={t('Query')} data-kind="" defaultValue="" required>
              <option value="" disabled>{t('Choose one')}</option>
              {topics.map(([name]) => <option key={name}>{t(name)}</option>)}
              <option>{t('Others')}</option>
            </select>
          </div>
          <Field id="message" label={t('Message')} rows="6" required />
          <button className="button" type="submit">{t('Write the email')}</button>
          <p role="status" data-sent={t('Your email app should now be open. If it isn’t, write to {email}.', site)}></p>
        </form>
      </section>
      <section className="accent" aria-labelledby="email">
        <div className="wrap split">
          <h2 id="email">{t('Email')}</h2>
          <p className="lead contact-email"><a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </section>
      <section className="section wrap split" aria-labelledby="social">
        <h2 id="social">{t('Follow our work')}</h2>
        <ul className="contact-links">
          {site.socials.map((s) => <li key={s.url}><Out href={s.url}>{s.name}</Out></li>)}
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

function Field({ id, label, hint, rows, ...input }) {
  const Box = rows ? 'textarea' : 'input'
  return (
    <div className="field">
      <label htmlFor={id}>{label}{!input.required && <span className="quiet"> {t('(optional)')}</span>}</label>
      {hint && <p className="quiet" id={`${id}-hint`}>{hint}</p>}
      <Box id={id} name={label} rows={rows} aria-describedby={hint && `${id}-hint`} {...input} />
    </div>
  )
}
