import { PageHead } from '../components.jsx'
import { partner, site } from '../site.js'

export default function Join() {
  return (
    <>
      <PageHead title="Join the association">
        TSAA welcomes sculptors, painters, printmakers, photographers, visual artists and designers working in Telangana.
      </PageHead>
      <section className="accent" aria-labelledby="portfolio">
        <div className="wrap split">
          <h2 id="portfolio">Put your work online</h2>
          <div>
            <p className="lead">
              Our partner, Art Community, hosts artist portfolios. Fill in its form to have your work listed in the
              directory.
            </p>
            <a className="button" href={partner.onboarding}>Open the Art Community form</a>
          </div>
        </div>
      </section>
      {site.email && (
        <section className="section wrap split" aria-labelledby="contact">
          <h2 id="contact">Ask about membership</h2>
          <p className="lead">Write to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </section>
      )}
    </>
  )
}
