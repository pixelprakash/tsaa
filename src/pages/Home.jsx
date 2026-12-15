import { Partners, Print } from '../components.jsx'
import { artistCount, show, works } from '../museum.js'
import { disciplines, exhibition, isPast, partner, photos } from '../site.js'

const strip = ['cultural-fusion', 'bull', 'beauty-of-traditional', 'temple'].map((id) => works.find((w) => w.id === id))

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-text">
          <h1 id="hero-title"><Words>Unveiling Creativity: A Celebration of Telangana’s Artistic Spirit</Words></h1>
          <p className="lead">
            The Telangana Sculptors and Artists Association (TSAA) is a community of sculptors, painters, printmakers,
            photographers, visual artists and designers.
          </p>
          <p className="actions">
            <a className="button button-light" href={partner.url}>Artist directory</a>
            <a className="button button-outline" href="/join/">Join the association</a>
          </p>
        </div>
        <Carousel photos={photos.filter((p) => !p.mediaOnly)} />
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

      <section className="accent nurture" aria-labelledby="mentorship">
        <div className="wrap nurture-text">
          <h2 id="mentorship">Nurturing emerging talents</h2>
          <p className="lead">
            Guidance and mentorship from senior artists. Through peer mentorship, masterclasses and shared space, they
            help the next generation find their footing.
          </p>
          <p className="actions">
            <a className="button" href="/about/#mentorship">How mentorship works</a>
            <a className="button button-outline" href={partner.url}>Visit Art Community</a>
          </p>
        </div>
        <Print name="symposium" alt="Engraving of two sculptors working on either side of a carved stone bust." width="1000" height="492" />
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

      <Partners />
    </>
  )
}

// Each word rises in turn when the page opens
function Words({ children }) {
  return children.split(' ').flatMap((word, i) => [i ? ' ' : '', <span key={i} style={{ '--i': i }}>{word}</span>])
}

// Scrolls by itself. The script in index.html moves it along and runs the buttons.
function Carousel({ photos }) {
  return (
    <div className="carousel" role="group" aria-roledescription="carousel" aria-label="Photos from TSAA events">
      <ul tabIndex="0" aria-label="Photos">
        {photos.map((p, i) => (
          <li key={p.file} data-photo={i} data-clip={p.clip && p.file} className={i === 0 ? 'now' : undefined}>
            <figure>
              <span className="frame">
                <img
                  src={`/hero/${p.file}.webp`} srcSet={`/hero/${p.file}-sm.webp 800w, /hero/${p.file}.webp ${p.w}w`} sizes="100vw"
                  alt={p.alt} width={p.w} height={p.h} decoding="async"
                  style={p.focus === undefined ? undefined : { '--focus': `${p.focus}%` }}
                  fetchPriority={i === 0 ? 'high' : undefined} loading={i === 0 ? undefined : 'lazy'}
                />
              </span>
              <figcaption>{p.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="carousel-progress js-only" aria-hidden="true">
        {photos.map((p, i) => <span key={p.file} className={i === 0 ? 'now' : undefined} style={p.clip && { '--hold': `${p.clip}s` }} />)}
      </div>
      <div className="carousel-buttons js-only">
        <button type="button" data-slide="-1" aria-label="Previous photo"><Icon d="M15 5l-7 7 7 7" /></button>
        <button type="button" data-slide="0" aria-label="Pause slideshow">
          <Icon className="pause" d="M9 6v12M15 6v12" />
          <Icon className="play" d="M8 5.5v13l10-6.5z" />
        </button>
        <button type="button" data-slide="1" aria-label="Next photo"><Icon d="M9 5l7 7-7 7" /></button>
      </div>
    </div>
  )
}

function Icon({ d, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  )
}
