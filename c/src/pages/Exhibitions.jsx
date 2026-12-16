import { Lead, PageHead, Print } from '../components.jsx'
import { t, to } from '../i18n.js'
import { exhibition, photos, topicPrints, topics } from '../site.js'

export default function Exhibitions() {
  return (
    <>
      <PageHead title="Creating Spaces for Art. Bringing Artists Together." text={[
        'Exhibitions and creative gatherings are essential to the life of an artistic community. They allow artists to share their work, exchange ideas, discover new perspectives and connect with audiences.',
        'Since its establishment in 2017, TSAA has been creating platforms for artistic presentation, creative interaction and cultural engagement through exhibitions, sculptors’ camps, curated shows, heritage walks and discussions.',
        'Explore the association’s activities and discover opportunities to participate, collaborate and experience art.',
      ]} />
      <section className="dark" aria-labelledby="exhibition">
        <div className="wrap exhibition">
          <Print name="monsoon" alt={t('Engraving of a gallery hung with paintings, with a bronze sculpture on a plinth.')} width="1000" height="771" />
          <div>
            <h2 id="exhibition">{t('TSAA Annual Art Exhibition')}</h2>
            <Lead text={[
              'The TSAA Annual Art Exhibition and Sculptors Camp brings together artists and sculptors to celebrate creative practice, artistic diversity and the spirit of collaboration.',
              'The exhibition offers a platform for artists to present their work across different mediums and disciplines, while the sculptors camp encourages hands-on creative engagement, experimentation and exchange of ideas.',
              'Together, these initiatives create opportunities for artistic visibility, interaction and community building.',
            ]} />
            <dl className="facts">
              <div><dt>{t('Venue')}</dt><dd>{t(exhibition.venue)}, {t(exhibition.locality)}</dd></div>
              <div><dt>{t('Date')}</dt><dd>{t('To be announced')}</dd></div>
            </dl>
            <p className="actions">
              <a className="button button-light" href={to('/contact/#annual-art-show')}>{t('Enquire About Participation')}</a>
              <a className="button button-outline" href={to('/media/#photos')}>{t('View Exhibition Archive')}</a>
            </p>
          </div>
        </div>
      </section>
      <Feature id="curated" photo="museum-day-2024" title="Curated Exhibitions: Connecting Art, Artists and Audiences" link="Explore Heritage Horizons" href="/museum/" text={[
        'TSAA’s curated exhibitions bring together artists and creative expressions within thoughtfully developed exhibition contexts. By creating opportunities to present diverse artistic practices in cultural spaces, these exhibitions encourage dialogue between artists, artworks, institutions and audiences.',
        'One of the featured initiatives is the TSAA Art Group Show at Salar Jung Museum, Hyderabad, presented as Heritage Horizons: A Celebration of Artistic Expressions. The exhibition brought together 33 works by 31 artists, reflecting a range of artistic approaches, themes and mediums.',
      ]}>
        <p className="quiet">{t('Curated by Ganesh Kumar Malthurkar and Dr. Hothi Baswaraj.')}</p>
      </Feature>
      <Feature id="walks" photo="heritage-walk-2024" title="Discovering Heritage Through Art and Place" link="Explore Heritage Walks" href="/media/#photos" text={[
        'Heritage is not limited to monuments and buildings; it lives in the stories, communities, artistic traditions and everyday experiences connected to a place.',
        'TSAA’s heritage initiatives encourage artists and the public to explore the relationship between art, architecture, history and cultural identity. Through guided walks and public engagement, participants experience historic places from fresh perspectives and develop a deeper appreciation of their cultural significance.',
        'Past initiatives have included heritage walks through Hyderabad’s historic areas, including the route from Charminar to Chowmahalla Palace and the Musi River heritage interface walk.',
      ]} />
      <Feature id="talks" photo="art-design-2024" title="Conversations That Expand Creative Thinking" link="View Talks & Discussions" href="/media/#conversations" text={[
        'Art grows through dialogue. Conversations between artists, designers, historians, educators and cultural practitioners open up new ways of understanding creative practice and its role in society.',
        'TSAA’s discussions and art talks provide opportunities to explore artistic processes, cultural heritage, contemporary challenges and emerging creative technologies such as augmented reality (AR) and virtual reality (VR). Art + Design, held at Salar Jung Museum for World Heritage Day, included demonstrations of AR and VR art.',
        'These platforms encourage critical thinking, knowledge sharing and meaningful connections across disciplines.',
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
