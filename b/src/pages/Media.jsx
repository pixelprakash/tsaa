import { PageHead, Rich } from '../components.jsx'
import { t } from '../i18n.js'
import { interviews, partner, photos, press, reel, site } from '../site.js'

const youtube = site.socials.find((s) => s.name === 'YouTube')

export default function Media() {
  return (
    <>
      <PageHead title={t('Media')}>
        {t('Photos from TSAA exhibitions, heritage walks and events, interviews with artists, and news coverage.')}
      </PageHead>

      <section className="section wrap flush" aria-labelledby="photos">
        <h2 id="photos">{t('Photos')}</h2>
        <ul className="photos">
          {photos.map((p, i) => (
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
                    loading={i < 2 ? undefined : 'lazy'}
                  />
                )}
                <figcaption>{t(p.caption)}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap flush" aria-labelledby="interviews">
        <h2 id="interviews">{t('Voice of Indian Art')}</h2>
        <p className="lead interviews-intro">
          <Rich text="Interviews with artists from across India, filmed at India Art Festival 2026 by our partner, <a>Art Community</a>." links={[partner.instagram]} />
        </p>
        <ul className="interviews">
          {interviews.map((v) => (
            <li key={v.id}>
              <a href={reel(v.id)} data-reel={v.id}>
                <span className="cover">
                  <img src={`/interviews/${v.id}.webp`} alt="" width="540" height="960" loading="lazy" decoding="async" />
                  <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><circle cx="24" cy="24" r="24" /><path d="M19 15v18l15-9z" /></svg>
                </span>
                <span className="interview-name"><span className="sr-only">{t('Watch the interview')}: </span>{v.name}</span>
              </a>
              <p className="quiet">{t(v.medium)}, {t(v.place)}</p>
            </li>
          ))}
        </ul>
        <dialog className="player" id="player" aria-label={t('Interview video')}>
          <div className="player-bar">
            <a className="link" href={partner.instagram}>{t('Open on Instagram')}</a>
            <button className="menu-button" type="button" data-close-player="">{t('Close')}</button>
          </div>
        </dialog>
      </section>

      <section className="section wrap split flush" aria-labelledby="press">
        <h2 id="press">{t('In the news')}</h2>
        <ul className="press">
          {press.map((a) => (
            <li key={a.url}>
              <h3><a href={a.url}>{a.title}</a></h3>
              <p className="quiet">{a.source}, <time dateTime={a.date}>{t(a.day)}</time></p>
              {a.text && <p>{t(a.text)}</p>}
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

      <section className="accent" aria-labelledby="video">
        <div className="wrap split">
          <h2 id="video">{t('More videos')}</h2>
          <div>
            <p className="lead">{t('See more from TSAA on our YouTube channel.')}</p>
            <p className="actions"><a className="button" href={youtube.url}>{t('Open YouTube')}</a></p>
          </div>
        </div>
      </section>
    </>
  )
}
