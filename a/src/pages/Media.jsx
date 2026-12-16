import { Conversations, Interviews, Out, PageHead, Player, Rich } from '../components.jsx'
import { lang, t } from '../i18n.js'
import { conversations, interviews, musiWalk, partner, photos, press, site } from '../site.js'

const youtube = site.socials.find((s) => s.name === 'YouTube')

// Each section below is marked with one of these; the rules in index.css hide the others
const kinds = [
  ['all', 'All', null],
  ['videos', 'Video interviews', interviews.length + conversations.length],
  ['photos', 'Photos and events', photos.length],
  ['news', 'News', press.length + musiWalk.cuttings.length],
]

export default function Media() {
  return (
    <>
      <PageHead title={t('Media')}>
        {t('Photos from TSAA exhibitions, heritage walks and events, interviews with artists, and news coverage.')}
      </PageHead>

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
        <p className="lead interviews-intro">
          <Rich text="Interviews with artists from across India, filmed at India Art Festival 2026 by our partner, <a>Art Community</a>." links={[partner.instagram]} />
        </p>
        <Interviews items={interviews} />
      </section>

      <section className="section wrap flush" aria-labelledby="conversations" data-media="videos">
        <h2 id="conversations">{t('Canvas Conversations')}</h2>
        <Conversations items={conversations} />
        <Player />
      </section>

      <section className="section wrap flush" aria-labelledby="photos" data-media="photos">
        <h2 id="photos">{t('Photos')}</h2>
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
        <h2 id="press">{t('In the news')}</h2>
        <ul className="press">
          {press.map((a) => (
            <li key={a.url}>
              <h3><a href={a.url}>{a.title}</a></h3>
              <p className="quiet">{a.source}, <time dateTime={a.date}>{t(a.day)}</time></p>
              {a.text && <p>{t(a.text)}</p>}
              {a.photo && <img className="press-photo" src={a.photo.src} alt={t(a.photo.alt)} width={a.photo.w} height={a.photo.h} loading="lazy" decoding="async" />}
              {a.clipping && (
                <a className="clipping" href={a.url}>
                  <img src={a.clipping.src} alt={t(a.clipping.alt)} width={a.clipping.w} height={a.clipping.h} loading="lazy" decoding="async" />
                  <span>{t('Read the full page')}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap flush" aria-labelledby="musi" data-media="news">
        <h2 id="musi">{t(musiWalk.name)}</h2>
        <p className="lead interviews-intro">{t(musiWalk.text)}</p>
        <ul className="cuttings">
          {musiWalk.cuttings.map((c) => (
            <li key={c.image}>
              <a href={c.image} target="_blank" rel="noopener">
                <img src={c.image} alt="" width={c.w} height={c.h} loading="lazy" decoding="async" />
                <h3 lang={c.meaning ? 'te' : 'en'}>{c.title}</h3>
                <span className="sr-only"> {t('(opens in a new tab)')}</span>
              </a>
              {c.meaning && lang !== 'te' && <p>{t(c.meaning)}</p>}
              <p className="quiet">{c.source}, <time dateTime={c.date}>{t(c.day)}</time>, {t('page {page}', c)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="accent" aria-labelledby="video" data-media="videos">
        <div className="wrap split">
          <h2 id="video">{t('More videos')}</h2>
          <div>
            <p className="lead">{t('See more from TSAA on our YouTube channel.')}</p>
            <p className="actions"><Out className="button" href={youtube.url}>{t('Open YouTube')}</Out></p>
          </div>
        </div>
      </section>
    </>
  )
}
