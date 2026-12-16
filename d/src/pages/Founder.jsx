import { Cuttings, Out, Press } from '../components.jsx'
import { founders, profilePath } from '../founders.js'
import { t, to } from '../i18n.js'
import { titleOf, works } from '../museum.js'
import { founderCuttings, press } from '../site.js'

export default function Founder({ founder }) {
  const shown = works.filter((w) => w.artist === founder.museumName)
  const others = founders.filter((f) => f !== founder)
  const news = press.filter((a) => a.about === founder.id)
  const cuttings = founderCuttings[founder.id]
  const { portrait } = founder

  return (
    <article>
      <header className="profile-head wrap">
        <div>
          <nav className="crumbs" aria-label={t('Breadcrumb')}>
            <a href={to('/about/')}>{t('About')}</a>
          </nav>
          <h1>{founder.name}</h1>
          <p className="lead">{t(founder.office)}, TSAA<br />{t(founder.craft)}</p>
          {(founder.website || founder.sameAs.length > 0) && (
            <p className="actions">
              {founder.website && <Out className="button" href={founder.website}>{t('Visit website')}</Out>}
              {founder.sameAs[0] && <Out className="button button-outline" href={founder.sameAs[0]}>{t('See portfolio')}</Out>}
            </p>
          )}
        </div>
        <img src={`/founders/${founder.id}.webp`} alt={t(portrait.alt)} width={portrait.w} height={portrait.h} fetchPriority="high" />
      </header>

      <div className="section wrap profile-about">
        {founder.about.map((p, i) => <p className={i ? undefined : 'lead'} key={p}>{t(p)}</p>)}
      </div>

      {founder.quote && (
        <figure className="soft quote">
          <blockquote className="wrap"><p>“{t(founder.quote)}”</p></blockquote>
        </figure>
      )}

      <section className="section wrap" aria-labelledby="works">
        <h2 id="works">{t('In the TSAA Gallery')}</h2>
        <ul className="picks">
          {shown.map((w) => (
            <li key={w.id}>
              <img src={`/museum/${w.id}-sm.webp`} alt={t(w.alt)} width={w.w} height={w.h} loading="lazy" decoding="async" />
              <p>{titleOf(w)}{w.medium && `, ${t(w.medium).toLowerCase()}`}</p>
            </li>
          ))}
        </ul>
        {shown.some((w) => w.id.startsWith('gannu')) && <p className="quiet">{t(shown[0].note)}</p>}
      </section>

      {news.length > 0 && (
        <section className="section wrap flush" aria-labelledby="news">
          <h2 id="news">{t('In the news')}</h2>
          <div className="news-all">
            <Press items={news} />
            {cuttings && <Cuttings items={cuttings} Heading="h3" />}
          </div>
        </section>
      )}

      <section className="section wrap flush" aria-labelledby="record">
        <h2 id="record">{t('Career')}</h2>
        <div className="records">
          {founder.sections.map((s, i) => (
            <details key={s.title} open={i === 0}>
              <summary><h3>{t(s.title)}</h3><span className="quiet">{s.records.length}</span></summary>
              <ul>
                {s.records.map(([year, text]) => (
                  <li key={year + text} className={s.records.some(([y]) => y) ? 'dated' : undefined}>
                    {year ? <span className="year">{year} </span> : null}
                    <span className="entry">{t(text)}</span>
                  </li>
                ))}
              </ul>
              {s.photo && (
                <figure className="record-photo">
                  <img src={s.photo.src} alt={t(s.photo.alt)} width={s.photo.w} height={s.photo.h} loading="lazy" decoding="async" />
                  <figcaption className="quiet">{t(s.photo.caption)}</figcaption>
                </figure>
              )}
            </details>
          ))}
        </div>
      </section>

      <nav className="section wrap flush" aria-labelledby="others">
        <h2 id="others">{t('Other co-founders')}</h2>
        <ul className="people">
          {others.map((f) => (
            <li key={f.id}>
              <a href={to(profilePath(f.id))}>
                <img src={`/founders/${f.id}.webp`} alt="" width={f.portrait.w} height={f.portrait.h} loading="lazy" decoding="async" />
                <h3>{f.name}</h3>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  )
}
