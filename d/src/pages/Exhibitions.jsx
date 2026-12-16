import { More, PageHead, Panel } from '../components.jsx'
import { t, to } from '../i18n.js'
import { exhibition, topics } from '../site.js'

export default function Exhibitions() {
  return (
    <>
      <PageHead title="Exhibitions and events" text="Come to see art, or come to show yours." />
      <div className="panels">
        <Panel id="exhibition" photo="telangana-art-show" title="Annual Art Exhibition">
          <p className="lead">{t('One show, many mediums. Artists and sculptors present their work side by side.')}</p>
          <dl className="facts">
            <div><dt>{t('Where')}</dt><dd>{t(exhibition.venue)}, {t(exhibition.locality)}</dd></div>
            <div><dt>{t('When')}</dt><dd>{t('To be announced')}</dd></div>
          </dl>
          <a className="button" href={to('/contact/#annual-art-show')}>{t('Take part')}</a>
        </Panel>
        <Panel id="curated" photo="museum-day-2024" title="Curated shows">
          <p className="lead">{t('Heritage Horizons brought 33 works by 31 artists to Salar Jung Museum in April 2024.')}</p>
          <p className="quiet">{t('Curated by Ganesh Kumar Malthurkar and Dr. Hothi Baswaraj.')}</p>
          <More href="/museum/">{t('Walk through the show')}</More>
        </Panel>
        <Panel id="walks" photo="charminar-group" title="Heritage walks">
          <p className="lead">{t('See the old city with artists, from Charminar to Chowmahalla Palace.')}</p>
          <More href="/media/#photos">{t('See photos')}</More>
        </Panel>
        <Panel id="talks" photo="world-heritage-day-2024" title="Talks and panels">
          <p className="lead">{t('Artists, designers and historians share how they work. Art + Design also had AR and VR art demonstrations.')}</p>
          <More href="/media/#conversations">{t('Watch conversations')}</More>
        </Panel>
      </div>
      <section className="section wrap" aria-labelledby="part">
        <h2 id="part">{t('Take part')}</h2>
        <ul className="rows">
          {topics.filter((p) => p.name).map(({ id, name, text }) => (
            <li key={id} id={id}>
              <h3><a href={to(`/contact/#${id}`)}>{t(name)}</a></h3>
              <p>{t(text)}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
