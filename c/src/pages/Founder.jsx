import { Cuttings, Out } from '../components.jsx'
import { founders, profilePath } from '../founders.js'
import { lang, t, to } from '../i18n.js'
import { titleOf, works } from '../museum.js'
import { founderCuttings, press } from '../site.js'
import { Enlarge, Slideshow } from '../Slideshow.jsx'

// Whole pictures in even rows. Each takes a share of its row to suit its shape, so a row's pictures end level.
function Sculptures({ rows, folder }) {
  const picture = (w) => w.museum ? `/museum/${w.id}` : `/founders/${folder}/${w.id}`
  return (
    <ul className={rows.length < 4 ? 'sculptures few' : 'sculptures'}>
      {rows.flatMap((row) => {
        const total = row.reduce((sum, w) => sum + w.w / w.h, 0)
        return row.map((w) => (
          <li key={w.id} style={{ '--ratio': w.w / w.h, '--share': w.w / w.h / total, '--gaps': row.length - 1 }}>
            <Enlarge href={`${picture(w)}.webp`}>
              <img src={`${picture(w)}.webp`} alt={t(w.alt)} width={w.w} height={w.h} loading="lazy" decoding="async" />
            </Enlarge>
            {w.title && <p>{w.title}</p>}
          </li>
        ))
      })}
    </ul>
  )
}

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
          <h1>{founder.name}{founder.signature && <> <span className="signature">{founder.signature}</span></>}</h1>
          <p className="lead">{!founder.tagline?.includes('TSAA') && <>{t(founder.office)}, TSAA<br /></>}{t(founder.tagline ?? founder.craft)}</p>
          {founder.website && <p><Out className="button" href={founder.website}>{t('Professional website')}</Out></p>}
          {founder.phone && (
            <dl className="profile-contact">
              <div><dt>{t('Phone')}</dt><dd><a href={`tel:${founder.phone.replaceAll(' ', '')}`}>{founder.phone}</a></dd></div>
              <div><dt>{t('Email')}</dt><dd><a href={`mailto:${founder.email}`}>{founder.email}</a></dd></div>
            </dl>
          )}
        </div>
        <img src={`/founders/${founder.id}.webp`} alt={t(portrait.alt)} width={portrait.w} height={portrait.h} fetchPriority="high" />
      </header>

      <div className="section wrap split profile-about">
        <h2>{lang === 'en' ? 'About' : t('Profile')}</h2>
        <div>{founder.about.map((p, i) => <p className={i === 0 || founder.about.length < 5 ? 'lead' : undefined} key={p}>{t(p)}</p>)}</div>
      </div>

      {founder.quote && (
        <div className="accent">
          <figure className="wrap quote">
            <blockquote><p>“{t(founder.quote)}”</p></blockquote>
            <figcaption>{founder.name}</figcaption>
          </figure>
        </div>
      )}

      <section className="section wrap" aria-labelledby="works">
        <h2 id="works">{t(founder.works ? 'Sculptures' : 'In the TSAA Gallery')}</h2>
        {founder.works ? <Sculptures rows={founder.works} folder={founder.folder} /> : (
          <ul className="profile-works">
            {shown.map((w) => (
              <li key={w.id}>
                <Enlarge href={`/museum/${w.id}.webp`}>
                  <img src={`/museum/${w.id}-sm.webp`} alt={t(w.alt)} width={w.w} height={w.h} loading="lazy" decoding="async" />
                </Enlarge>
                <p>{titleOf(w)}{w.medium && `, ${t(w.medium).toLowerCase()}`}</p>
              </li>
            ))}
          </ul>
        )}
        <Slideshow label={founder.name} />
        <a className="link" href={to('/museum/')}>{t('Enter the TSAA Gallery')}</a>
      </section>

      <div className="wrap records">
        {news.length > 0 && (
          <section className="split" aria-labelledby="news">
            <h2 id="news">{t('In the news')}</h2>
            <div>
              <ul className="press">
                {news.map((a) => (
                  <li key={a.url}>
                    <h3>{a.title}</h3>
                    <p className="quiet">{a.source}, <time dateTime={a.date}>{t(a.day)}</time></p>
                    {a.photo && <img className="press-photo" src={a.photo.src} alt={t(a.photo.alt)} width={a.photo.w} height={a.photo.h} loading="lazy" decoding="async" />}
                    <Out className="link" href={a.url}>{t('Read the Article')}<span className="sr-only">: {a.title}</span></Out>
                  </li>
                ))}
              </ul>
              {cuttings && <Cuttings items={cuttings} Heading="h3" />}
            </div>
          </section>
        )}
        {founder.sections.map((s) => (
          <section key={s.title} className="split" aria-label={t(s.title)}>
            <h2>{t(s.title)}</h2>
            <div>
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
            </div>
          </section>
        ))}
      </div>

      {founder.sameAs.length > 0 && (
        <p className="wrap"><Out className="link" href={founder.sameAs[0]}>{t('View portfolio on Art Community')}</Out></p>
      )}

      <nav className="section wrap" aria-labelledby="others">
        <h2 id="others">{t(founder.office.startsWith('Founder') ? 'Co-founders' : 'Other founders')}</h2>
        <ul className="others">
          {others.map((f) => (
            <li key={f.id}>
              <a href={to(profilePath(f.id))}>
                <img src={`/founders/${f.id}.webp`} alt="" width={f.portrait.w} height={f.portrait.h} loading="lazy" decoding="async" />
                <span>{f.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  )
}
