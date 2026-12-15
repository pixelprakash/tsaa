import { ArtistRow, Partners, Print } from '../components.jsx'
import { artistCount, show, works } from '../museum.js'
import { artists, disciplines, exhibition, isPast, partner } from '../site.js'

const strip = ['cultural-fusion', 'bull', 'beauty-of-traditional', 'temple'].map((id) => works.find((w) => w.id === id))

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-text">
          <h1 id="hero-title">Unveiling Creativity: A Celebration of Telangana’s Artistic Spirit</h1>
          <p className="lead">
            The Telangana Sculptors and Artists Association (TSAA) is a community of sculptors, painters, printmakers,
            photographers, visual artists and designers.
          </p>
          <p className="actions">
            <a className="button" href="/artists/">Artist directory</a>
            <a className="button button-outline" href="/join/">Join the association</a>
          </p>
        </div>
        <picture className="hero-print">
          <source media="(max-width: 800px)" srcSet="/images/sculptor-sm.webp" />
          <img
            src="/images/sculptor.webp"
            alt="Engraving of two sculptors carving stone figures in an open-air workshop."
            width="1200" height="1011" fetchPriority="high"
          />
        </picture>
      </section>

      <section className="section wrap statement">
        <p>
          Since 2017, TSAA has been a place for artists to meet, exchange ideas and carry Telangana’s cultural heritage
          forward.
        </p>
        <a className="link" href="/about/">About the association</a>
      </section>

      <section className="section wrap" aria-labelledby="disciplines">
        <h2 id="disciplines">What our artists make</h2>
        <ul className="disciplines">
          {disciplines.map((d) => (
            <li key={d.id}>
              <span>{d.name}</span>
              <span className="telugu" lang="te">{d.te}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="dark" aria-labelledby="exhibition">
        <div className="wrap exhibition">
          <Print name="monsoon" alt="Engraving of a gallery hung with paintings, with a bronze sculpture on a plinth." width="1000" height="771" />
          <div>
            <h2 id="exhibition">{isPast(exhibition) ? 'Our latest exhibition' : 'Our next exhibition'}</h2>
            <h3>{exhibition.name}</h3>
            <p>
              {isPast(exhibition) ? 'Opened' : 'Opens'} <time dateTime={exhibition.start}>{exhibition.startLabel}</time>
              <br />{exhibition.venue}, {exhibition.locality}
            </p>
            <a className="button button-light" href="/exhibitions/">See exhibitions and programmes</a>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="museum">
        <h2 id="museum">Walk through our online museum</h2>
        <div className="strip">
          {strip.map((w) => (
            <img key={w.id} src={`/museum/${w.id}-sm.webp`} alt={`${w.title} by ${w.artist}. ${w.alt}`} width={w.w} height={w.h} loading="lazy" decoding="async" />
          ))}
        </div>
        <p className="lead">
          {works.length} works by {artistCount} artists, from our {show.event} at {show.venue} in April 2024.
        </p>
        <a className="link" href="/museum/">Enter the museum</a>
      </section>

      <section className="section wrap flush" aria-labelledby="founders">
        <h2 id="founders">Founded by artists</h2>
        <ul className="artists">
          {artists.map((a) => <ArtistRow key={a.id} artist={a} />)}
        </ul>
      </section>

      <Partners />

      <section className="accent" aria-labelledby="mentorship">
        <div className="wrap split">
          <h2 id="mentorship">Emerging artists learn from senior ones</h2>
          <div>
            <p className="lead">
              Through peer mentorship, masterclasses and shared space, experienced artists help the next generation find
              their footing.
            </p>
            <p className="actions">
              <a className="button" href="/about/#mentorship">How mentorship works</a>
              <a className="button button-outline" href={partner.url}>Visit Art Community</a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
