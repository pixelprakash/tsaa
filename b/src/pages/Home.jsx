import { Interviews, Lead, Out, Partners, Player, Print } from '../components.jsx'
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
          <h1 id="hero-title"><Words>{t('Uniting Artists. Celebrating Creativity. Preserving Heritage.')}</Words></h1>
          <p className="lead">{t('The Telangana Sculptors and Artists Association (TSAA) is a collective platform bringing together sculptors, painters, printmakers, photographers, visual artists and designers. Founded in 2017, TSAA works to strengthen the artistic community, create opportunities for creative exchange, and bring greater recognition to the art and cultural heritage of Telangana.')}</p>
          <p className="actions">
            <a className="button button-light" href={to('/about/')}>{t('Explore TSAA')}</a>
            <a className="button button-outline" href={to('/contact/#join')}>{t('Join the Association')}</a>
            <Out className="hero-link" href={partner.url}>{t('Discover Our Artists')}</Out>
          </p>
        </div>
        <Carousel photos={photos.filter((p) => !p.mediaOnly)} />
      </section>

      <section className="section wrap statement" aria-labelledby="vision">
        <h2 id="vision"><Phrases>{t('Celebrating Art. Empowering Artists. Inspiring Generations.')}</Phrases></h2>
        <Lead text={[
          'Art is more than individual expression—it is a reflection of our society, culture, history and shared imagination.',
          'Established in 2017, the Telangana Sculptors and Artists Association (TSAA) brings artists together through a shared commitment to creative expression, artistic recognition and cultural engagement. Rooted in Telangana’s rich artistic traditions and open to contemporary ideas, TSAA seeks to create a supportive environment where artists can connect, exchange knowledge, showcase their work and contribute to the wider cultural landscape.',
          'From exhibitions and sculptors’ camps to heritage initiatives and conversations around art, TSAA works to make art more visible, accessible and meaningful to society.',
        ]} />
        <a className="button" href={to('/about/')}>{t('Discover TSAA')}</a>
      </section>

      <section className="calendar" aria-labelledby="calendar">
        <div className="wrap">
          <h2 id="calendar">{t('Where Artists Meet, Create and Inspire')}</h2>
          <Lead text={['TSAA creates platforms for artists to present their work, share ideas and engage with the public. Through exhibitions, creative gatherings, heritage initiatives and conversations, the association brings artistic practice into dialogue with the cultural life of Telangana.']} />
          <ul className="calendar-cards">
            {calendar.map((c) => (
              <li key={c.name} className={c.wide && 'calendar-wide'}>
                <img src={c.image} alt={t(c.alt)} width={c.w} height={c.h} loading="lazy" decoding="async" />
                <h3>{t(c.name)}</h3>
                <p>{t(c.text)}</p>
                <a className="button button-small button-light" href={to(c.href)}>{t(c.link)}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="dark" aria-labelledby="involved">
        <div className="wrap exhibition">
          <Print name="monsoon" alt={t('Engraving of a gallery hung with paintings, with a bronze sculpture on a plinth.')} width="1000" height="771" />
          <div>
            <h2 id="involved">{t('Be Part of the Artistic Community')}</h2>
            <Lead text={['Art grows stronger when artists connect, collaborate and share their experiences. Whether you are an artist looking for opportunities, an institution interested in collaboration, or an art enthusiast who wants to engage with the creative community, TSAA welcomes your participation.']} />
            <ul className="topics">
              {topics.filter((p) => p.name).map(({ id, name, text }) => (
                <li key={id}>
                  <h3><a href={to(`/contact/#${id}`)}>{t(name)}</a></h3>
                  <p>{t(text)}</p>
                </li>
              ))}
            </ul>
            <a className="button button-light" href={to('/contact/')}>{t('Connect with TSAA')}</a>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="museum">
        <h2 id="museum">{t('A Celebration of Artistic Expressions')}</h2>
        <Lead text={['Discover the diverse creative voices represented through TSAA’s exhibitions and curated collections. The TSAA Gallery brings together paintings, sculptures, prints, photographs and other artistic expressions, offering audiences an opportunity to explore the ideas, materials, stories and cultural perspectives behind each work.']} />
        <div className="strip">
          {strip.map((w) => (
            <img key={w.id} src={`/museum/${w.id}-sm.webp`} alt={`${t('{title} by {artist}', w)}. ${t(w.alt)}`} width={w.w} height={w.h} loading="lazy" decoding="async" />
          ))}
        </div>
        <p>{t('Explore Heritage Horizons: A Celebration of Artistic Expressions, featuring 33 works by 31 artists from the TSAA Art Group Show at Salar Jung Museum, Hyderabad.')}</p>
        <a className="button" href={to('/museum/')}>{t('Explore the TSAA Gallery')}</a>
      </section>

      <section className="section wrap flush" aria-labelledby="interviews">
        <h2 id="interviews">{t('Voice of Indian Art')}</h2>
        <Lead text={[
          'Every artist has a story. Every creative practice carries a unique perspective.',
          'Voice of Indian Art brings these stories into the public domain through conversations with artists from different regions and artistic backgrounds. Recorded at India Art Festival 2026, this interview series offers glimpses into artists’ journeys, inspirations, creative processes and approaches to art.',
        ]} />
        <Interviews items={interviews.slice(0, 4)} />
        <Player />
        <a className="button" href={to('/media/#interviews')}>{t('Watch Artist Interviews')}</a>
      </section>

      <section className="voices" aria-labelledby="voices">
        <div className="wrap">
          <div className="voices-intro">
            <h2 id="voices">{t('Voices That Inspire the Artistic Community')}</h2>
            <p>{t('The growth of an artistic community is shaped by the experience, vision and commitment of its artists and cultural leaders. TSAA brings together respected voices from the art world and its founding leadership to encourage creative exchange, recognise artistic contributions and strengthen the future of the arts.')}</p>
          </div>
          <ul>
            {voices.map((v) => (
              <li key={v.id}>
                <div className="voice-person">
                  <img src={v.face} alt="" width="256" height="256" loading="lazy" decoding="async" />
                  <div><h3><VoiceName {...v} /></h3><p>{t(v.role)}{v.tsaa && ', TSAA'}</p></div>
                </div>
                <p className="voice-text">{t(v.about)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Partners title="Connecting with the Wider Cultural Ecosystem" text={['Art flourishes through collaboration and exchange. TSAA values connections with cultural institutions, museums, galleries, educational organisations, heritage bodies, creative communities and industry partners. These relationships create opportunities to bring artists, ideas and audiences together.']} />
    </>
  )
}

// Each word rises in turn when the page opens
function Words({ children }) {
  return children.split(' ').flatMap((word, i) => [i ? ' ' : '', <span key={i} style={{ '--i': i }}>{word}</span>])
}

// Co-founders lead to their profile here, others to their own page if they have one.
// The hint shows above the name on hover and keyboard focus.
function VoiceName({ id, name, tsaa, url }) {
  if (tsaa) return <a href={to(profilePath(id))} data-hint={t('View profile')}>{name}</a>
  if (!url) return name
  return <Out href={url} data-hint={t(url.includes('linkedin.com') ? 'Visit LinkedIn' : 'Visit portfolio')}>{name}</Out>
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
