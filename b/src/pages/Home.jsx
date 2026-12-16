import { Interviews, Out, Partners, Player, Print, Rich } from '../components.jsx'
import { profilePath } from '../founders.js'
import { t, to } from '../i18n.js'
import { works } from '../museum.js'
import { calendar, interviews, partner, photos, topics, voices } from '../site.js'

const strip = ['cultural-fusion', 'bull', 'beauty-of-traditional', 'temple'].map((id) => works.find((w) => w.id === id))

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-text">
          <h1 id="hero-title"><Words>{t('Unveiling Creativity: A Celebration of Telangana’s Artistic Spirit')}</Words></h1>
          <p className="lead">{t('The Telangana Sculptors and Artists Association (TSAA) is a community of sculptors, painters, printmakers, photographers, visual artists and designers.')}</p>
          <p className="actions">
            <Out className="button button-light" href={partner.url}>{t('Artist directory')}</Out>
            <a className="button button-outline" href={to('/b/contact/#join')}>{t('Join the association')}</a>
          </p>
        </div>
        <Carousel photos={photos.filter((p) => !p.mediaOnly)} />
      </section>

      <section className="section wrap statement" aria-labelledby="vision">
        <h2 id="vision"><Phrases>{t('Celebrating Art. Empowering Artists. Inspiring Generations.')}</Phrases></h2>
        <p className="lead">{t('Established in 2017, the Telangana Sculptors and Artists Association (TSAA) envisions a thriving artistic community where creativity flourishes, artists are recognised and empowered, and art becomes a meaningful part of society. Rooted in Telangana’s rich cultural identity, we strive to nurture creative voices, celebrate artistic diversity, and inspire future generations through the enduring power of art.')}</p>
        <a className="link" href={to('/b/about/')}>{t('About the association')}</a>
      </section>

      <section className="calendar" aria-labelledby="calendar">
        <div className="wrap">
          <h2 id="calendar">{t('A vibrant calendar of art and public engagement')}</h2>
          <p className="lead">{t('Annual events, curated exhibitions, walks and panel discussions that bring people into the creative life of Telangana.')}</p>
          <ul className="calendar-cards">
            {calendar.map((c) => (
              <li key={c.name}>
                <img src={c.image} alt={t(c.alt)} width={c.w} height={c.h} loading="lazy" decoding="async" />
                <h3>{t(c.name)}</h3>
                <p>{t(c.text)}</p>
                <a className="button button-small button-light" href={to(c.href)}>{t(c.link)}</a>
              </li>
            ))}
            <li className="calendar-wide">
              <img src="/calendar/sketching.webp" alt={t('Two people standing side by side, drawing in sketchbooks.')} width="294" height="236" loading="lazy" decoding="async" />
              <h3>{t('Public participation and creative communities')}</h3>
              <p>{t('Workshops, art camps and interactive art, such as the interactive canvas at Art + Design 2024.')}</p>
              <a className="button button-small button-light" href={to('/b/contact/')}>{t('Get involved')}</a>
            </li>
          </ul>
        </div>
      </section>

      {/* Hidden for now: What our artists make, and Nurturing emerging talents. To bring them back, remove this
          comment and add disciplines and site to the site.js import, and lang to the i18n.js import.
      <section className="section wrap" aria-labelledby="disciplines">
        <h2 id="disciplines">{t('What our artists make')}</h2>
        <ul className="disciplines">
          {disciplines.map((d) => (
            <li key={d.id}>
              <span>{t(d.name)}</span>
              {lang === 'te' ? <span className="telugu" lang="en">{d.name}</span> : <span className="telugu" lang="te">{d.te}</span>}
            </li>
          ))}
        </ul>
      </section>

      <section className="accent nurture" aria-labelledby="mentorship">
        <div className="wrap nurture-text">
          <h2 id="mentorship">{t('Nurturing emerging talents')}</h2>
          <p className="lead">{t('Guidance and mentorship from senior artists. Through peer mentorship, masterclasses and shared space, they help the next generation find their footing.')}</p>
          <p className="actions">
            <Out className="button" href={site.whatsapp}>{t('Join the WhatsApp group')}</Out>
          </p>
        </div>
        <Print name="symposium" alt={t('Engraving of two sculptors working on either side of a carved stone bust.')} width="1000" height="492" />
      </section>
      */}

      <section className="dark" aria-labelledby="involved">
        <div className="wrap exhibition">
          <Print name="monsoon" alt={t('Engraving of a gallery hung with paintings, with a bronze sculpture on a plinth.')} width="1000" height="771" />
          <div>
            <h2 id="involved">{t('Get involved')}</h2>
            <ul className="topics">
              {topics.map(([id, name, text]) => (
                <li key={id}>
                  <h3><a href={to(`/b/contact/#${id}`)}>{t(name)}</a></h3>
                  <p>{t(text)}</p>
                </li>
              ))}
            </ul>
            <a className="button button-light" href={to('/b/contact/')}>{t('Contact us')}</a>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="museum">
        <h2 id="museum">{t('Walk through the TSAA Gallery')}</h2>
        <div className="strip">
          {strip.map((w) => (
            <img key={w.id} src={`/museum/${w.id}-sm.webp`} alt={`${t('{title} by {artist}', w)}. ${t(w.alt)}`} width={w.w} height={w.h} loading="lazy" decoding="async" />
          ))}
        </div>
        <p className="lead">
          {t('300+ artists benefited through TSAA art exhibitions and curated shows')}
        </p>
        <a className="link" href={to('/b/museum/')}>{t('Enter the TSAA Gallery')}</a>
      </section>

      <section className="section wrap flush" aria-labelledby="interviews">
        <h2 id="interviews">{t('Voice of Indian Art')}</h2>
        <p className="lead interviews-intro">
          <Rich text="Interviews with artists from across India, filmed at India Art Festival 2026 by our partner, <a>Art Community</a>." links={[partner.instagram]} />
        </p>
        <Interviews items={interviews.slice(0, 4)} />
        <Player />
        <a className="link" href={to('/b/media/#interviews')}>{t('Watch all the interviews')}</a>
      </section>

      <section className="voices" aria-labelledby="voices">
        <div className="wrap">
          <h2 id="voices">{t('Voices of TSAA: community and leadership')}</h2>
          <ul>
            {voices.map((v) => (
              <li key={v.id}>
                <figure>
                  <h3>{t(v.kind)}</h3>
                  {v.about ? <p className="voice-about">{t(v.about)}</p> : <blockquote><p>“{t(v.quote)}”</p></blockquote>}
                  <figcaption><strong><VoiceName {...v} /></strong><br />{t(v.role)}{v.tsaa && ', TSAA'}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Partners />
    </>
  )
}

// Each word rises in turn when the page opens
function Words({ children }) {
  return children.split(' ').flatMap((word, i) => [i ? ' ' : '', <span key={i} style={{ '--i': i }}>{word}</span>])
}

// Co-founders lead to their profile here, others to their own site if they have one
function VoiceName({ id, name, tsaa, url }) {
  if (tsaa) return <a href={to(profilePath(id))}>{name}</a>
  return url ? <Out href={url}>{name}</Out> : name
}

// Keeps each short sentence of a heading on one line where it fits
function Phrases({ children }) {
  return children.match(/[^.।]+[.।]/g).flatMap((phrase, i) => [i ? ' ' : '', <span key={i}>{phrase.trim()}</span>])
}

// Scrolls by itself. The script in index.html moves it along and runs the buttons.
function Carousel({ photos }) {
  return (
    <div className="carousel" role="group" aria-roledescription={t('carousel')} aria-label={t('Photos from TSAA events')}>
      <ul tabIndex="0" aria-label={t('Photos')}>
        {photos.map((p, i) => (
          <li key={p.file} data-photo={i} data-clip={p.clip && p.file} className={i === 0 ? 'now' : undefined}>
            <figure>
              <span className="frame">
                <img
                  src={`/hero/${p.file}.webp`} srcSet={`/hero/${p.file}-sm.webp 800w, /hero/${p.file}.webp ${p.w}w`} sizes="100vw"
                  alt={t(p.alt)} width={p.w} height={p.h} decoding="async"
                  style={p.focus === undefined ? undefined : { '--focus': `${p.focus}%` }}
                  fetchPriority={i === 0 ? 'high' : undefined} loading={i === 0 ? undefined : 'lazy'}
                />
              </span>
              <figcaption>{t(p.caption)}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="carousel-progress js-only" aria-hidden="true">
        {photos.map((p, i) => <span key={p.file} className={i === 0 ? 'now' : undefined} style={p.clip && { '--hold': `${p.clip}s` }} />)}
      </div>
      <div className="carousel-buttons js-only">
        <button type="button" data-slide="-1" aria-label={t('Previous photo')}><Icon d="M15 5l-7 7 7 7" /></button>
        <button type="button" data-slide="0" aria-label={t('Pause slideshow')} data-play={t('Play slideshow')} data-pause={t('Pause slideshow')}>
          <Icon className="pause" d="M9 6v12M15 6v12" />
          <Icon className="play" d="M8 5.5v13l10-6.5z" />
        </button>
        <button type="button" data-slide="1" aria-label={t('Next photo')}><Icon d="M9 5l7 7-7 7" /></button>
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
