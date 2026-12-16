import { plain, t, to } from './i18n.js'
import { Listen, Reader } from './Reader.jsx'
import { ecosystem, nav, partner, photos, reel, site, video, videoEmbed } from './site.js'

// Link to a social page or Art Community. Opens in a new tab, and tells screen readers so.
export function Out({ href, children, ...rest }) {
  return (
    <a {...rest} href={href} target="_blank" rel="noopener">
      {children}<span className="sr-only"> {t('(opens in a new tab)')}</span>
    </a>
  )
}

// The name of a social page with its icon; icons are in public/images/social.svg, named in lower case
export function Social({ name, url }) {
  return (
    <Out className="social" href={url}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><use href={`/images/social.svg#${name.toLowerCase()}`} /></svg>
      <span>{name}</span>
    </Out>
  )
}

// Text with links: each <a>…</a> in the phrase takes the next address in `links`
export function Rich({ text, links, values }) {
  return t(text, values).split(/<a>(.*?)<\/a>/).map((part, i) => {
    if (i % 2 === 0) return part
    const href = links[(i - 1) / 2]
    return href.startsWith('http') ? <Out key={i} href={href}>{part}</Out> : <a key={i} href={to(href)}>{part}</a>
  })
}

export function Layout({ path: address, children }) {
  const path = plain(address)
  const here = path === '/contact/' ? 'page' : undefined
  return (
    <>
      <a className="skip" href="#main">{t('Skip to main content')}</a>
      <header className="header">
        <div className="wrap">
          <a className="wordmark" href={to('/')} aria-label={t('TSAA, Telangana Sculptors and Artists Association, home')}>
            <img src="/images/logo.webp" alt="" width="360" height="144" />
          </a>
          <nav className="nav" aria-label={t('Main')}>
            <NavLinks path={path} />
          </nav>
          <Listen />
          <a className="button button-small" href={to('/contact/')} aria-current={here}>{t('Contact')}</a>
          <button className="menu-button" type="button" popoverTarget="menu">{t('Menu')}</button>
          <nav className="menu" id="menu" popover="auto" aria-label={t('Mobile')}>
            <button className="menu-button" type="button" popoverTarget="menu" popoverTargetAction="hide">{t('Close')}</button>
            <NavLinks path={path} />
            <a href={to('/contact/')} aria-current={here}>{t('Contact')}</a>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      {!here && (
        <section className="invite" aria-labelledby="invite">
          <div className="wrap">
            <h2 id="invite">{t('There’s a place for you here.')}</h2>
            <p className="lead">{t('Artists, institutions and art lovers are all welcome.')}</p>
            <p className="actions">
              <a className="button" href={to('/contact/#join')}>{t('Join TSAA')}</a>
              <a className="button button-outline" href={to('/contact/')}>{t('Write to us')}</a>
            </p>
          </div>
        </section>
      )}
      <footer className="footer">
        <div className="wrap">
          <p className="footer-name">{t(site.name)}</p>
          <nav aria-label={t('Footer')}>
            <NavLinks path={path} />
            <a href={to('/contact/')}>{t('Contact')}</a>
            <a href={to('/contact/#join')}>{t('Join TSAA')}</a>
          </nav>
          <div className="footer-social">
            {site.socials.map((s) => <Social key={s.url} {...s} />)}
          </div>
          <p className="footer-note">
            <Rich text="Founded in {year}. Artist portfolios are hosted by our partner, <a>Art Community</a>. Powered by <a>InnoMission</a>." values={{ year: site.founded }} links={[partner.url, 'https://www.innomission.in']} />
          </p>
        </div>
      </footer>
      <Reader />
    </>
  )
}

function NavLinks({ path }) {
  return nav.map(({ href, label }) => (
    <a key={href} href={to(href)} aria-current={href === path ? 'page' : undefined}>{t(label)}</a>
  ))
}

export function PageHead({ title, text }) {
  return (
    <div className="page-head wrap">
      <h1>{t(title)}</h1>
      {text && <p className="lead">{t(text)}</p>}
    </div>
  )
}

// A link with an arrow, for going further
export function More({ href, about, children }) {
  return <a className="more" href={to(href)}>{children}{about && <span className="sr-only">: {about}</span>}</a>
}

// A large photo that reaches the edge of the page, with a few words beside it. `photo` is a file from `photos`.
export function Panel({ id, photo, title, children }) {
  const p = photos.find((x) => x.file === photo)
  return (
    <section className="panel" aria-labelledby={id}>
      <figure>
        <img
          src={`/hero/${p.file}.webp`} srcSet={`/hero/${p.file}-sm.webp 800w, /hero/${p.file}.webp ${p.w}w`}
          sizes="(max-width: 800px) 100vw, 58vw" alt={t(p.alt)} width={p.w} height={p.h} loading="lazy" decoding="async"
          style={p.focus === undefined ? undefined : { '--focus': `${p.focus}%` }}
        />
        <figcaption>{t(p.caption)}</figcaption>
      </figure>
      <div>
        <h2 id={id}>{t(title)}</h2>
        {children}
      </div>
    </section>
  )
}

// Share of its cell a logo may span. Giving every logo about the same area, not the same
// width, keeps tall, square and wide ones looking equally big. Cells are 3 by 2.
function logoWidth({ w, h }) {
  const ratio = w / h
  return Math.min(0.46 * Math.sqrt(ratio), 0.84, 0.44 * ratio).toFixed(3)
}

export function Partners() {
  return (
    <section className="section wrap" aria-labelledby="partners">
      <h2 id="partners">{t('Our partners')}</h2>
      <ul className="partners">
        {ecosystem.map((p) => (
          <li key={p.name}>
            {p.logo
              ? <img src={`/partners/${p.logo}.webp`} alt={t(p.name)} width={p.w} height={p.h} style={{ '--w': logoWidth(p) }} loading="lazy" decoding="async" />
              : <span>{t(p.name)}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}

const Play = () => (
  <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><circle cx="24" cy="24" r="24" /><path d="M19 15v18l15-9z" /></svg>
)

// Interview covers. Each plays in the pop-up below, so a page with covers also needs one <Player />.
export function Interviews({ items }) {
  return (
    <ul className="interviews">
      {items.map((v) => (
        <li key={v.id}>
          <a href={reel(v.id)} data-embed={`${reel(v.id)}embed/`}>
            <span className="cover">
              <img src={`/interviews/${v.id}.webp`} alt="" width="540" height="960" loading="lazy" decoding="async" />
              <Play />
            </span>
            <span className="interview-name"><span className="sr-only">{t('Watch the interview')}: </span>{v.name}</span>
          </a>
          <p className="quiet">{t(v.medium)}, {t(v.place)}</p>
        </li>
      ))}
    </ul>
  )
}

export function Conversations({ items }) {
  return (
    <ul className="interviews conversations">
      {items.map((v) => (
        <li key={v.id}>
          <a href={video(v.id)} data-embed={`${videoEmbed(v.id)}?autoplay=1`} data-wide="">
            <span className="cover">
              <img src={`/interviews/${v.id}.webp`} alt="" width="800" height="450" loading="lazy" decoding="async" />
              <Play />
            </span>
            <span className="interview-name"><span className="sr-only">{t('Watch the interview')}: </span>{v.name}</span>
          </a>
          <p className="quiet">{t(v.topic)}. {t('{minutes} min', v)}</p>
        </li>
      ))}
    </ul>
  )
}

// The script in index.html fills this in and opens it
export function Player() {
  return (
    <dialog className="player" id="player" aria-label={t('Interview video')}>
      <div className="player-bar">
        <span className="on-instagram"><Out className="link" href={partner.instagram}>{t('Open on Instagram')}</Out></span>
        <span className="on-youtube"><Out className="link" href="https://www.youtube.com/@DesignWithTejj">{t('Open on YouTube')}</Out></span>
        <button className="menu-button" type="button" data-close-player="">{t('Close')}</button>
      </div>
    </dialog>
  )
}

// Newspaper cuttings, each opening the whole cutting. `Heading` depends on what the list sits under.
export function Cuttings({ items, Heading = 'h4' }) {
  return (
    <ul className="cuttings">
      {items.map((c) => (
        <li key={c.image}>
          <a href={c.image} target="_blank" rel="noopener">
            <img src={c.image} alt="" width={c.w} height={c.h} loading="lazy" decoding="async" />
            <Heading lang={c.meaning ? 'te' : 'en'}>{c.title}</Heading>
            <span className="sr-only"> {t('(opens in a new tab)')}</span>
          </a>
          {c.meaning && <p>{t(c.meaning)}</p>}
          <p className="quiet">{c.source}, <time dateTime={c.date}>{t(c.day)}</time>{c.page && <>, {t('page {page}', c)}</>}</p>
        </li>
      ))}
    </ul>
  )
}

// Articles about TSAA and its artists
export function Press({ items }) {
  return (
    <ul className="press">
      {items.map((a) => {
        const picture = a.photo ?? a.clipping
        return (
          <li key={a.url}>
            <Out href={a.url}>
              <img src={picture.src} alt="" width={picture.w} height={picture.h} loading="lazy" decoding="async" />
              <h3>{a.title}</h3>
            </Out>
            <p className="quiet">{a.source}, <time dateTime={a.date}>{t(a.day)}</time></p>
          </li>
        )
      })}
    </ul>
  )
}
