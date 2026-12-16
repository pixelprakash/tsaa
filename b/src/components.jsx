import { plain, t, to } from './i18n.js'
import { Bar, Reader } from './Reader.jsx'
import { ecosystem, nav, partner, site } from './site.js'

// Text with links: each <a>…</a> in the phrase takes the next address in `links`
export function Rich({ text, links, values }) {
  return t(text, values).split(/<a>(.*?)<\/a>/).map((part, i) => (
    i % 2 ? <a key={i} href={to(links[(i - 1) / 2])}>{part}</a> : part
  ))
}

export function Layout({ path: address, children }) {
  const path = plain(address)
  const [first, second] = t('Telangana Sculptors|and Artists Association').split('|')
  return (
    <>
      <a className="skip" href="#main">{t('Skip to main content')}</a>
      <Bar path={path} />
      <header className="header wrap">
        <a className="wordmark" href={to('/b/')} aria-label={t('TSAA, Telangana Sculptors and Artists Association, home')}>
          <img src="/images/logo.webp" alt="" width="360" height="144" />
          <span className="wordmark-full">{first}<br />{second}</span>
        </a>
        <nav className="nav" aria-label={t('Main')}>
          <NavLinks path={path} />
        </nav>
        <a className="button button-small" href={to('/b/contact/')} aria-current={path === '/b/contact/' ? 'page' : undefined}>{t('Contact')}</a>
        <button className="menu-button" type="button" popoverTarget="menu">{t('Menu')}</button>
        <nav className="menu" id="menu" popover="auto" aria-label={t('Mobile')}>
          <button className="menu-button" type="button" popoverTarget="menu" popoverTargetAction="hide">{t('Close')}</button>
          <NavLinks path={path} />
          <a href={to('/b/contact/')} aria-current={path === '/b/contact/' ? 'page' : undefined}>{t('Contact')}</a>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="footer">
        <div className="wrap footer-grid">
          <p className="footer-name">{t(site.name)}</p>
          <nav aria-label={t('Footer')}>
            <NavLinks path={path} />
            <a href={to('/b/contact/')}>{t('Contact')}</a>
            <a href={to('/b/join/')}>{t('Join TSAA')}</a>
            {site.socials.map((s) => <a key={s.url} href={s.url}>{s.name}</a>)}
          </nav>
          <p className="footer-note">
            <Rich text="Founded in {year}. Artist portfolios are hosted by our partner, <a>Art Community</a>." values={{ year: site.founded }} links={[partner.url]} />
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

export function PageHead({ title, children }) {
  return (
    <div className="page-head wrap">
      <h1>{title}</h1>
      <p className="lead">{children}</p>
    </div>
  )
}

export function ArtistRow({ artist, level: Heading = 'h3' }) {
  return (
    <li className="artist" id={artist.id}>
      <Heading className="artist-name">
        {artist.profile ? <a href={to(artist.profile)}>{artist.name}</a> : artist.name}
      </Heading>
      <div>
        <p>{t(artist.role)}</p>
        <p className="quiet">{t(artist.place)}</p>
      </div>
      <div>
        {artist.bio && <p>{t(artist.bio)}</p>}
        {artist.portfolio && (
          <a className="link" href={artist.portfolio}>
            {t('View portfolio on Art Community')}<span className="sr-only">: {artist.name}</span>
          </a>
        )}
      </div>
    </li>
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
    <section className="section wrap" aria-labelledby="ecosystem">
      <h2 id="ecosystem">{t('Ecosystem partners')}</h2>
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

export function Print({ name, alt, width, height }) {
  return <img src={`/images/${name}.webp`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
}
