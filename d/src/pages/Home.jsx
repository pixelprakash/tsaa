import { Interviews, More, Out, Panel, Partners, Player } from '../components.jsx'
import { profilePath } from '../founders.js'
import { t, to } from '../i18n.js'
import { works } from '../museum.js'
import { activities, interviews, photos, voices } from '../site.js'

const welcome = photos.find((p) => p.file === 'gallery-group')
const picks = ['beauty-of-traditional', 'cultural-fusion', 'bull'].map((id) => works.find((w) => w.id === id))

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <h1 id="hero-title">{t('A home for Telangana’s artists')}</h1>
          <div>
            <p className="lead">{t('TSAA brings sculptors, painters, printmakers, photographers and designers together to show work, share ideas and grow.')}</p>
            <p className="actions">
              <a className="button" href={to('/contact/#join')}>{t('Join TSAA')}</a>
              <a className="button button-outline" href={to('/museum/')}>{t('Visit the gallery')}</a>
            </p>
          </div>
        </div>
        <img
          src={`/hero/${welcome.file}.webp`} srcSet={`/hero/${welcome.file}-sm.webp 800w, /hero/${welcome.file}.webp ${welcome.w}w`} sizes="100vw"
          alt={t(welcome.alt)} width={welcome.w} height={welcome.h} fetchPriority="high"
        />
      </section>

      <p className="claim section wrap">{t('300+ artists have benefited from TSAA exhibitions and curated shows.')}</p>

      <div className="panels">
        {activities.map((a) => (
          <Panel key={a.id} id={a.id} photo={a.photo} title={a.name}>
            <p className="lead">{t(a.text)}</p>
            <More href={a.href}>{t(a.link)}</More>
          </Panel>
        ))}
      </div>

      <section className="section wrap" aria-labelledby="gallery">
        <div className="intro-row">
          <h2 id="gallery">{t('33 works. 31 artists. One walk.')}</h2>
          <div>
            <p className="lead">{t('Step inside Heritage Horizons, our show at Salar Jung Museum.')}</p>
            <More href="/museum/">{t('Enter the gallery')}</More>
          </div>
        </div>
        <ul className="picks">
          {picks.map((w) => (
            <li key={w.id}>
              <img src={`/museum/${w.id}-sm.webp`} alt={t(w.alt)} width={w.w} height={w.h} loading="lazy" decoding="async" />
              <p>{w.title}<br /><span className="quiet">{w.artist}</span></p>
            </li>
          ))}
        </ul>
      </section>

      <section className="soft" aria-labelledby="interviews">
        <div className="wrap">
          <div className="intro-row">
            <h2 id="interviews">{t('Meet the artists')}</h2>
            <div>
              <p className="lead">{t('Short interviews from India Art Festival 2026.')}</p>
              <More href="/media/#interviews">{t('Watch them all')}</More>
            </div>
          </div>
          <Interviews items={interviews.slice(0, 4)} />
          <Player />
        </div>
      </section>

      <section className="section wrap voices" aria-labelledby="voices">
        <h2 id="voices">{t('Voices of TSAA')}</h2>
        <ul>
          {voices.map((v) => (
            <li key={v.id}>
              <figure>
                {v.about ? <p className="voice-text">{t(v.about)}</p> : <blockquote><p className="voice-text">“{t(v.quote)}”</p></blockquote>}
                <figcaption>
                  <img src={v.face} alt="" width="256" height="256" loading="lazy" decoding="async" />
                  <span><strong><VoiceName {...v} /></strong><br />{t(v.role)}{v.tsaa && ', TSAA'}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <Partners />
    </>
  )
}

// Co-founders lead to their profile here, others to their own page if they have one
function VoiceName({ id, name, tsaa, url }) {
  if (tsaa) return <a href={to(profilePath(id))}>{name}</a>
  return url ? <Out href={url}>{name}</Out> : name
}
