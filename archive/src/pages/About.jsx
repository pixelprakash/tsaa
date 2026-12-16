import { ArtistRow, PageHead, Partners } from '../components.jsx'
import { artists, mentorship, objectives, partner } from '../site.js'

export default function About() {
  return (
    <>
      <PageHead title="Our vision, mentorship and leadership">
        TSAA was founded in 2017 as a shared platform for Telangana’s artists: a place to meet, exchange ideas and raise
        the profile of the state’s cultural heritage.
      </PageHead>
      <section className="section wrap" aria-labelledby="vision">
        <h2 id="vision">What we work towards</h2>
        <Terms items={objectives} />
      </section>
      <section className="accent" id="mentorship" aria-labelledby="mentorship-title">
        <div className="wrap">
          <h2 id="mentorship-title">Mentorship</h2>
          <Terms items={mentorship} />
        </div>
      </section>
      <section className="section wrap" aria-labelledby="founders">
        <h2 id="founders">Co-founders</h2>
        <ul className="artists">
          {artists.map((a) => <ArtistRow key={a.id} artist={a} />)}
        </ul>
      </section>
      <section className="section wrap split" aria-labelledby="partners">
        <h2 id="partners">Our partner, Art Community</h2>
        <div>
          <p className="lead">
            Art Community is a directory of artists from across India. It hosts the portfolios of TSAA artists.
          </p>
          <a className="link" href={partner.url}>Visit artcommunity.in</a>
        </div>
      </section>
      <Partners />
    </>
  )
}

function Terms({ items }) {
  return (
    <ul className="terms">
      {items.map((i) => (
        <li key={i.name}>
          <h3>{i.name}</h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  )
}
