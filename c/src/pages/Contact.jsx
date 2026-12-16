import { Lead, Out, PageHead, Social } from '../components.jsx'
import { t } from '../i18n.js'
import { partner, site, topics } from '../site.js'

export default function Contact() {
  return (
    <>
      <PageHead title="Connect with TSAA" subtitle="Let’s Build a Stronger Artistic Community Together." text={[
        'Whether you are an artist looking to connect, an institution exploring collaboration, or an art enthusiast interested in our initiatives, we would be glad to hear from you.',
        'Reach out to TSAA for enquiries about exhibitions, events, art camps, artist residencies, membership and collaborative programmes. We welcome conversations that help strengthen the artistic community and create new opportunities for creative exchange.',
      ]} />
      <section className="section wrap split flush" aria-labelledby="form">
        <div>
          <h2 id="form">{t('How Can We Connect?')}</h2>
          <p>{t('Tell us a little about yourself and your area of interest. Share your enquiry, proposal or idea, and the TSAA team can connect with you regarding the appropriate next steps.')}</p>
          <ul className="topics">
            {topics.map(({ id, enquiry, text }) => (
              <li key={id} id={id}>
                <h3><button type="button" data-topic={t(enquiry)}>{t(enquiry)}</button></h3>
                <p>{t(text)}</p>
              </li>
            ))}
          </ul>
        </div>
        {/* The script in index.html turns the answers into an email */}
        <form className="form" action={`mailto:${site.email}`} method="post" encType="text/plain" data-contact={t('Message from the TSAA website')}>
          <p className="quiet"><Star /> {t('Required')}</p>
          <Field id="name" label={t('Full Name')} autoComplete="name" required />
          <Field id="phone" label={t('Phone Number')} type="tel" autoComplete="tel" required />
          <Field id="from" label={t('Email Address')} type="email" autoComplete="email" required />
          <Field id="links" label={t('Portfolio or Social Media Links')} hint={t('Put each link on its own line.')} rows="3" />
          <div className="field">
            <label htmlFor="kind">{t('What Is Your Enquiry About?')}<Star /></label>
            <select id="kind" name={t('Enquiry')} data-kind="" defaultValue="" required>
              <option value="" disabled>{t('Choose one')}</option>
              {topics.map(({ id, enquiry }) => <option key={id}>{t(enquiry)}</option>)}
              <option>{t('General Enquiry')}</option>
            </select>
          </div>
          <Field id="message" label={t('Message')} rows="6" required />
          <button className="button" type="submit">{t('Submit Your Enquiry')}</button>
          <p className="quiet">{t('This opens your email app with your details filled in. Press send there to reach us.')}</p>
          <p role="status" data-sent={t('Your email app should now be open. If it isn’t, write to {email}.', site)}></p>
        </form>
      </section>
      <section className="accent" aria-labelledby="join">
        <div className="wrap split">
          <div>
            <h2 id="join">{t('Become Part of TSAA')}</h2>
            <Lead text={[
              'TSAA welcomes artists and creative practitioners who believe in the power of art to connect people, celebrate culture and inspire society.',
              'If you are a sculptor, painter, printmaker, photographer, visual artist or designer working in Telangana, we invite you to connect with the association and become part of a growing artistic community.',
              'Join us in sharing ideas, discovering opportunities, participating in creative initiatives and contributing to the cultural life of the state.',
            ]} />
            <button className="button" type="button" data-topic={t('Artist Membership')}>{t('Enquire About Membership')}</button>
          </div>
          <div className="join-ways">
            <div>
              <h3>{t('Stay Connected. Stay Inspired.')}</h3>
              <p>{t('Connect with fellow artists through the TSAA WhatsApp community. Stay informed about association updates, exhibitions, events, creative opportunities and conversations within the artistic community.')}</p>
              <Out className="button" href={site.whatsapp}>{t('Join the TSAA WhatsApp Group')}</Out>
              <figure className="qr">
                <img src="/images/whatsapp-group.webp" alt={t('QR code for the TSAA WhatsApp group')} width="604" height="604" loading="lazy" decoding="async" />
                <figcaption>{t('On a computer? Scan this with your phone.')}</figcaption>
              </figure>
            </div>
            <div>
              <h3>{t('Give Your Art a Digital Presence')}</h3>
              <p>{t('Your artistic journey deserves to be seen and discovered.')}</p>
              <p>{t('Through our partner, Art Community, artists can create digital portfolios to showcase their artworks, creative practice and professional journey. Build your online presence and connect with audiences beyond physical exhibitions.')}</p>
              <Out className="button" href={partner.onboarding}>{t('Create Your Artist Portfolio')}</Out>
            </div>
          </div>
        </div>
      </section>
      <section className="section wrap split" aria-labelledby="together">
        <h2 id="together">{t('Let’s Create Something Meaningful Together.')}</h2>
        <div>
          <Lead text={[
            'TSAA welcomes collaboration with museums, galleries, educational institutions, cultural organisations, heritage bodies, creative communities and industry partners.',
            'If you have an idea for an exhibition, workshop, artist interaction, heritage initiative or creative programme, we invite you to start a conversation with us.',
            'Together, we can create opportunities that support artists, encourage cultural exchange and bring art closer to society.',
          ]} />
          <button className="button" type="button" data-topic={t('Collaborative Programmes')}>{t('Propose a Collaboration')}</button>
        </div>
      </section>
      <section className="section wrap split flush" aria-labelledby="email">
        <h2 id="email">{t('Write to Us')}</h2>
        <div>
          <p className="lead contact-email"><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p>{t(site.name)}<br />{t('Founded in 2017.')}</p>
        </div>
      </section>
      <section className="section wrap split flush" aria-labelledby="social">
        <h2 id="social">{t('Follow us')}</h2>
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
