import { Cuttings, Conversations, Interviews, Out, PageHead, Player, Press } from '../components.jsx'
import { t } from '../i18n.js'
import { conversations, interviews, musiWalk, partner, photos, press } from '../site.js'

// Each section below is marked with one of these; the rules in index.css hide the others
const kinds = [
  ['all', 'All', null],
  ['videos', 'Interviews', interviews.length + conversations.length],
  ['photos', 'Photos', photos.length],
  ['news', 'News', press.length + musiWalk.cuttings.length],
]

export default function Media() {
  return (
    <>
      <PageHead title="Watch, look, read" text="Interviews, photos and news from our community." />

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
        <p className="lead">{t('Artists from across India, in their own words. Filmed at India Art Festival 2026.')}</p>
        <Interviews items={interviews} />
        <Out className="more" href={partner.instagram}>{t('More on Instagram')}</Out>
      </section>

      <section className="section wrap flush" aria-labelledby="conversations" data-media="videos">
        <h2 id="conversations">{t('Canvas Conversations')}</h2>
        <p className="lead">{t('Longer talks about art, ecology, emotion and tradition.')}</p>
        <Conversations items={conversations} />
        <Player />
        <Out className="more" href="https://www.youtube.com/@DesignWithTejj">{t('More on YouTube')}</Out>
      </section>

      <section className="section wrap flush" aria-labelledby="photos" data-media="photos">
        <h2 id="photos">{t('Photos')}</h2>
        <p className="lead">{t('From our shows, walks and talks.')}</p>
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

      <section className="section wrap flush" aria-labelledby="press" data-media="news">
        <h2 id="press">{t('In the news')}</h2>
        <Press items={press} />
      </section>

      <section className="section wrap flush" aria-labelledby="musi" data-media="news">
        <h2 id="musi">{t(musiWalk.name)}</h2>
        <p className="lead">{t(musiWalk.text)}</p>
        <Cuttings items={musiWalk.cuttings} Heading="h3" />
      </section>
    </>
  )
}
