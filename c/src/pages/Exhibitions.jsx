import { Lead, PageHead, Print } from '../components.jsx'
import { t, to } from '../i18n.js'
import { exhibition, photos, topicPrints, topics } from '../site.js'

export default function Exhibitions() {
  return (
    <>
      <PageHead title="Creating Spaces for Art. Bringing Artists Together." text={[
        'Exhibitions and creative gatherings are essential to the life of an artistic community. They allow artists to share their work, exchange ideas, discover new perspectives and connect with audiences.',
      ]} />
      <section className="dark" aria-labelledby="exhibition">
        <div className="wrap exhibition">
          <Print name="monsoon" alt={t('Engraving of a gallery hung with paintings, with a bronze sculpture on a plinth.')} width="1000" height="771" />
          <div>
            <h2 id="exhibition">{t('TSAA Annual Art Exhibition')}</h2>
            <Lead text={[
              'The TSAA Annual Art Exhibition and Sculptors Camp brings together artists and sculptors to celebrate creative practice, artistic diversity and the spirit of collaboration.',
            ]} />
            <dl className="facts">
              <div><dt>{t('Venue')}</dt><dd>{t(exhibition.venue)}, {t(exhibition.locality)}</dd></div>
              <div><dt>{t('Date')}</dt><dd>{t('To be announced')}</dd></div>
            </dl>
            <p className="actions">
              <a className="button button-light" href={to('/contact/#annual-art-show')}>{t('Enquire About Participation')}</a>
            </p>
          </div>
        </div>
      </section>
      <Feature id="curated" photo="museum-day-2024" title="Curated Exhibitions: Connecting Art, Artists and Audiences" link="Explore Heritage Horizons" href="/museum/" text={[
        'One of the featured initiatives is the TSAA Art Group Show at Salar Jung Museum, Hyderabad, presented as Heritage Horizons: A Celebration of Artistic Expressions. The exhibition brought together 33 works by 31 artists, reflecting a range of artistic approaches, themes and mediums.',
      ]}>
        <p className="quiet">{t('Curated by Ganesh Kumar Malthurkar.')}</p>
      </Feature>
      <Feature id="walks" photo="heritage-walk-2024" title="Discovering Heritage Through Art and Place" link="Explore Heritage Walks" href="/media/#photos" text={[
        'TSAA’s heritage initiatives connect art, architecture, history and cultural identity, bringing artists and the public closer to the stories, traditions and communities that shape a place. Through guided walks and public engagement, participants discover historic spaces from fresh perspectives.',
        'Past initiatives include heritage walks from Charminar to Chowmahalla Palace and along the Musi River heritage interface in Hyderabad.',
      ]} />
      <Feature id="talks" photo="art-design-2024" title="Conversations That Inspire Creative Thinking" link="View Talks & Discussions" href="/media/#conversations" text={[
        'TSAA brings artists, designers, historians, cultural practitioners, and innovators together to exchange ideas, explore contemporary art and heritage, and discuss emerging creative practices. These conversations foster critical thinking, knowledge sharing, and cross-disciplinary collaboration.',
      ]} />
      <section className="section wrap flush" aria-labelledby="programmes">
        <h2 id="programmes">{t('Opportunities to Participate and Collaborate')}</h2>
        <Lead text={['TSAA welcomes conversations and enquiries from artists, institutions, cultural organisations and creative communities interested in developing meaningful programmes.']} />
        <ul className="programmes">
          {topics.filter((p) => p.programme).map(({ id, programme: [name, text, link] }) => (
            <li key={id} id={id}>
              <Print name={topicPrints[id][0]} alt={t(topicPrints[id][1])} width="1000" height="495" />
              <h3>{t(name)}</h3>
              <p>{t(text)}</p>
              <a className="button button-small" href={to(`/contact/#${id}`)}>{t(link)}</a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

// A photo beside the words; every other one is mirrored
function Feature({ id, photo, title, text, link, href, children }) {
  const p = photos.find((x) => x.file === photo)
  return (
    <section className="section wrap feature" aria-labelledby={id}>
      <figure>
        <img
          src={`/hero/${p.file}.webp`} srcSet={`/hero/${p.file}-sm.webp 800w, /hero/${p.file}.webp ${p.w}w`}
          sizes="(max-width: 800px) 100vw, 42rem" alt={t(p.alt)} width={p.w} height={p.h} loading="lazy" decoding="async"
        />
        <figcaption className="quiet">{t(p.caption)}</figcaption>
      </figure>
      <div>
        <h2 id={id}>{t(title)}</h2>
        <Lead text={text} />
        {children}
        <a className="button" href={to(href)}>{t(link)}</a>
      </div>
    </section>
  )
}
