import { founders, profilePath } from '../founders.js'
import { titleOf, works } from '../museum.js'

export default function Founder({ founder }) {
  const shown = works.filter((w) => w.artist === founder.museumName)
  const others = founders.filter((f) => f !== founder)
  const { portrait } = founder

  return (
    <article>
      <header className="profile-head wrap">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/artists/">Artists</a>
          </nav>
          <h1>{founder.name}</h1>
          <p className="lead">{founder.office}, TSAA<br />{founder.craft}</p>
        </div>
        <img src={`/founders/${founder.id}.webp`} alt={portrait.alt} width={portrait.w} height={portrait.h} fetchPriority="high" />
      </header>

      <div className="section wrap split profile-about">
        <h2>About</h2>
        <div>{founder.about.map((p) => <p className="lead" key={p}>{p}</p>)}</div>
      </div>

      {founder.quote && (
        <div className="accent">
          <figure className="wrap quote">
            <blockquote><p>“{founder.quote}”</p></blockquote>
            <figcaption>{founder.name}</figcaption>
          </figure>
        </div>
      )}

      <section className="section wrap" aria-labelledby="works">
        <h2 id="works">In our online museum</h2>
        <ul className="profile-works">
          {shown.map((w) => (
            <li key={w.id}>
              <img src={`/museum/${w.id}-sm.webp`} alt={w.alt} width={w.w} height={w.h} loading="lazy" decoding="async" />
              <p>{titleOf(w)}{w.medium && `, ${w.medium.toLowerCase()}`}</p>
            </li>
          ))}
        </ul>
        {shown.some((w) => w.id.startsWith('gannu')) && <p className="quiet">{shown[0].note}</p>}
        <a className="link" href="/museum/">Enter the museum</a>
      </section>

      <div className="wrap records">
        {founder.sections.map((s) => (
          <section key={s.title} className="split" aria-label={s.title}>
            <h2>{s.title}</h2>
            <ul>
              {s.records.map(([year, text]) => (
                <li key={year + text} className={s.records.some(([y]) => y) ? 'dated' : undefined}>
                  {year ? <span className="year">{year} </span> : null}
                  <span className="entry">{text}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {founder.sameAs.length > 0 && (
        <p className="wrap"><a className="link" href={founder.sameAs[0]}>View portfolio on Art Community</a></p>
      )}

      <nav className="section wrap" aria-labelledby="others">
        <h2 id="others">Other co-founders</h2>
        <ul className="others">
          {others.map((f) => (
            <li key={f.id}>
              <a href={profilePath(f.id)}>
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
