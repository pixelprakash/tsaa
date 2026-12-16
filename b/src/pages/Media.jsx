import { Conversations, Interviews, Lead, Out, PageHead, Player } from '../components.jsx'
import { lang, t } from '../i18n.js'
import { conversations, interviews, musiWalk, partner, photos, press } from '../site.js'

// Each section below is marked with one of these; the rules in index.css hide the others
const kinds = [
  ['all', 'All', null],
  ['videos', 'Video Interviews', interviews.length + conversations.length],
  ['photos', 'Photos & Events', photos.length],
  ['news', 'News & Publications', press.length + musiWalk.cuttings.length],
]

export default function Media() {
  return (
    <>
      <PageHead title="Stories of Art. Voices of Artists. Moments of Heritage." text={[
        'Art is experienced through the works we create, the conversations we share and the moments that bring creative communities together.',
        'The TSAA Media section documents the association’s exhibitions, events, heritage initiatives and interactions with artists. Through interviews, photographs, videos and media coverage, it offers a window into the people, ideas and activities shaping the artistic community.',
        'Explore the stories, revisit important moments and hear directly from artists and cultural practitioners.',
      ]} />

      <section className="wrap media-intro" aria-labelledby="explore">
        <h2 id="explore">{t('Explore Our Media')}</h2>
        <Lead text={['Discover TSAA’s creative journey through interviews, event photographs and published stories.']} />
      </section>

      <fieldset className="media-filter">
        <legend className="sr-only">{t('Show')}</legend>
        <div className="wrap chips">
          {kinds.map(([id, label, count]) => (
            <label key={id} className="chip">
              <input type="radio" name="media" value={id} defaultChecked={id === 'all'} />
              <span>{t(label)}{count && <small>{count}</small>}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <section className="section wrap flush" aria-labelledby="interviews" data-media="videos">
        <h2 id="interviews">{t('Voice of Indian Art')}</h2>
        <Lead text={[
          'Every artist has a unique journey, shaped by personal experiences, creative influences and a distinctive way of seeing the world.',
          'Voice of Indian Art is an interview series featuring artists from across India. Recorded at India Art Festival 2026, the series brings forward individual perspectives on artistic practice, creative journeys and the ideas that inspire their work.',
          'Through these conversations, audiences can discover the people behind the artworks and gain a deeper understanding of the diversity of Indian art.',
        ]} />
        <Interviews items={interviews} />
        <Out className="button" href={partner.instagram}>{t('Watch All Interviews')}</Out>
      </section>

      <section className="section wrap flush" aria-labelledby="conversations" data-media="videos">
        <h2 id="conversations">{t('Canvas Conversations')}</h2>
        <Lead text={[
          'Canvas Conversations brings artists and creative practitioners into thoughtful dialogue about art, ideas, experiences and contemporary concerns.',
          'From the emotional dimensions of art to ecology, social change, traditional practices and abstract expression, these conversations explore the many ways artists interpret and respond to the world around them.',
          'Each interview offers an opportunity to listen, learn and discover different perspectives on creative practice.',
        ]} />
        <Conversations items={conversations} />
        <Player />
        <Out className="button" href="https://www.youtube.com/@DesignWithTejj">{t('Watch Canvas Conversations')}</Out>
      </section>

      <section className="section wrap flush" aria-labelledby="photos" data-media="photos">
        <h2 id="photos">{t('Moments from the Artistic Community')}</h2>
        <Lead text={[
          'Photographs preserve the people, ideas and experiences that shape an artistic journey.',
          'Explore moments from TSAA exhibitions, art events, cultural programmes, heritage walks and interactions with artists. This visual archive celebrates the participation of artists, institutions, cultural practitioners and audiences.',
        ]} />
        <ul className="photos">
          {photos.map((p) => (
            <li key={p.file}>
              <figure>
                {p.clip ? (
                  <video
                    src={`/hero/${p.file}.mp4`} poster={`/hero/${p.file}.webp`} width={p.w} height={p.h} aria-label={t(p.alt)}
                    controls loop muted playsInline preload="none"
                  />
                ) : (
                  <img
                    src={`/hero/${p.file}.webp`} srcSet={`/hero/${p.file}-sm.webp 800w, /hero/${p.file}.webp ${p.w}w`}
                    sizes="(max-width: 800px) 100vw, 42rem" alt={t(p.alt)} width={p.w} height={p.h} decoding="async"
                    loading="lazy"
                  />
                )}
                <figcaption>{t(p.caption)}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap split flush" aria-labelledby="press" data-media="news">
        <div>
          <h2 id="press">{t('TSAA in the News')}</h2>
          <Lead text={[
            'Discover media coverage, articles and published stories featuring TSAA, its artists, exhibitions and cultural initiatives.',
            'This section brings together external media references and publications that document the association’s work and its engagement with the wider art and heritage community.',
          ]} />
        </div>
        <ul className="press">
          {press.map((a) => (
            <li key={a.url}>
              <h3>{a.title}</h3>
              <p className="quiet">{a.source}, <time dateTime={a.date}>{t(a.day)}</time></p>
              {a.text && <p>{t(a.text)}</p>}
              {a.photo && <img className="press-photo" src={a.photo.src} alt={t(a.photo.alt)} width={a.photo.w} height={a.photo.h} loading="lazy" decoding="async" />}
              {a.clipping && <img className="clipping" src={a.clipping.src} alt={t(a.clipping.alt)} width={a.clipping.w} height={a.clipping.h} loading="lazy" decoding="async" />}
              <Out className="link" href={a.url}>{t('Read the Article')}<span className="sr-only">: {a.title}</span></Out>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap flush" aria-labelledby="musi" data-media="news">
        <h2 id="musi">{t('Documenting Heritage. Connecting Communities.')}</h2>
        <Lead text={[
          'TSAA’s engagement with heritage extends beyond the exhibition space. Through walks, discussions and public initiatives, the association encourages a closer relationship between artistic practice, historic places and cultural memory.',
          'Explore documentation of heritage initiatives, including the Musi River and Heritage Interface Walk, and discover how artists and communities engage with the cultural landscape of Hyderabad.',
        ]} />
        <h3 className="cuttings-title">{t(musiWalk.name)}</h3>
        <p>{t(musiWalk.text)}</p>
        <ul className="cuttings">
          {musiWalk.cuttings.map((c) => (
            <li key={c.image}>
              <a href={c.image} target="_blank" rel="noopener">
                <img src={c.image} alt="" width={c.w} height={c.h} loading="lazy" decoding="async" />
                <h4 lang={c.meaning ? 'te' : 'en'}>{c.title}</h4>
                <span className="sr-only"> {t('(opens in a new tab)')}</span>
              </a>
              {c.meaning && lang !== 'te' && <p>{t(c.meaning)}</p>}
              <p className="quiet">{c.source}, <time dateTime={c.date}>{t(c.day)}</time>, {t('page {page}', c)}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
