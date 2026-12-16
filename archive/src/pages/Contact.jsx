import { PageHead } from '../components.jsx'
import { site } from '../site.js'

export default function Contact() {
  return (
    <>
      <PageHead title="Contact us">
        Write to us about exhibitions, events, partnerships or membership.
      </PageHead>
      <section className="accent" aria-labelledby="email">
        <div className="wrap split">
          <h2 id="email">Email</h2>
          <p className="lead contact-email"><a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </section>
      <section className="section wrap split" aria-labelledby="social">
        <h2 id="social">Follow our work</h2>
        <ul className="contact-links">
          {site.socials.map((s) => <li key={s.url}><a href={s.url}>{s.name}</a></li>)}
        </ul>
      </section>
      <section className="section wrap split flush" aria-labelledby="join">
        <h2 id="join">Become a member</h2>
        <div>
          <p className="lead">We welcome artists and designers working in Telangana.</p>
          <a className="button" href="/join/">Join the association</a>
        </div>
      </section>
    </>
  )
}
