import { useCallback, useEffect, useRef, useState } from 'react'
import { Lead, Out, PageHead } from '../components.jsx'
import { createGallery } from '../gallery.js'
import { t } from '../i18n.js'
import { factsOf, show, titleOf, works } from '../museum.js'
import { partner } from '../site.js'
import Viewer, { Arrow } from '../Viewer.jsx'

const LAST = works.length // stop 0 is the introduction, then one stop per work
const BLANK = [-3, -2, -1, LAST + 1, LAST + 2, LAST + 3] // bare wall at either end

// Runs before first paint so the page doesn't flash from list to gallery.
const pickView = `document.documentElement.dataset.view=matchMedia('(prefers-reduced-motion: reduce)').matches?'list':'gallery'`

export default function Museum() {
  const [view, setView] = useState('list')
  const [stop, setStop] = useState(0)
  const [open, setOpen] = useState(null)
  const track = useRef(null)
  const wall = useRef(null)
  const gallery = useRef(null)
  const dragged = useRef(false)

  const changeView = useCallback((next) => {
    document.documentElement.dataset.view = next
    setView(next)
  }, [])

  useEffect(() => {
    if (!document.documentElement.dataset.view) {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
      document.documentElement.dataset.view = reduce ? 'list' : 'gallery'
    }
    setView(document.documentElement.dataset.view)
  }, [])

  useEffect(() => {
    if (view !== 'gallery') return
    gallery.current = createGallery({ track: track.current, wall: wall.current, last: LAST, onStop: setStop })
    return () => {
      gallery.current.destroy()
      gallery.current = null
    }
  }, [view])

  useEffect(() => {
    if (view !== 'gallery' || open !== null) return
    const onKey = (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey || e.target.type === 'radio') return
      const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
      if (!move) return
      e.preventDefault()
      gallery.current.step(move)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [view, open])

  const startDrag = (e) => {
    dragged.current = false
    if (e.button !== 0 || e.target.closest('button')) return
    gallery.current?.drag(e, (active) => {
      // Cleared just after release, so the click that ends a drag opens nothing.
      if (active) dragged.current = true
      else setTimeout(() => { dragged.current = false })
    })
  }

  const look = (e, index) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    if (!dragged.current) setOpen(index)
  }

  const thumbOf = useCallback((index) => wall.current.querySelector(`#${works[index].id} img`), [])

  // Keep the page behind in step, so closing returns to the work last seen.
  const follow = useCallback((index) => {
    if (gallery.current) gallery.current.jumpTo(index + 1)
    else thumbOf(index).scrollIntoView({ block: 'center', behavior: 'instant' })
  }, [thumbOf])

  const leave = useCallback((index) => {
    setOpen(null)
    thumbOf(index).closest('a').focus({ preventScroll: true })
  }, [thumbOf])

  const here = works[stop - 1]

  return (
    <>
      <PageHead title="TSAA Gallery" subtitle={`${show.name}: ${show.subtitle}`} text={[
        'Art is a powerful expression of identity, memory, imagination and cultural experience.',
        'Heritage Horizons: A Celebration of Artistic Expressions brings together 33 artworks by 31 artists from the TSAA Art Group Show at Salar Jung Museum, Hyderabad.',
        'The collection presents a diverse range of artistic practices, including painting, sculpture, photography, printmaking and mixed-media expressions. Each work offers a distinctive perspective on culture, heritage, society, tradition and contemporary life.',
        'Explore the collection, discover the artists and experience the many ways in which art gives form to ideas and stories.',
      ]} />
      <div className="museum">
        <script dangerouslySetInnerHTML={{ __html: pickView }} />
        <fieldset className="view-switch js-only">
          <legend className="sr-only">{t('View')}</legend>
          {['gallery', 'list'].map((v) => (
            <label key={v} className="chip">
              <input type="radio" name="view" value={v} checked={view === v} onChange={() => changeView(v)} />
              <span>{t(v === 'gallery' ? 'Gallery' : 'List')}</span>
            </label>
          ))}
        </fieldset>

        <div className="track" ref={track}>
          <div className="stage" onPointerDown={startDrag}>
            <div className="wall" ref={wall}>
              {BLANK.map((i) => <div className="slot blank" aria-hidden="true" key={i} style={{ '--i': i }} />)}
              <div className="slot intro" style={{ '--i': 0 }}>
                <h2>{t('Explore the Collection')}</h2>
                <p className="lead">{t('Move through the collection to discover artworks, artistic approaches, materials and stories from participating artists.')}</p>
              </div>
              <ol className="works">
                {works.map((work, i) => (
                  <li className="slot work" key={work.id} id={work.id} style={{ '--i': i + 1 }} data-far={i > 2 ? '' : undefined}>
                    <a
                      className="work-image" href={`/museum/${work.id}.webp`} draggable="false" aria-haspopup="dialog"
                      aria-label={t('Look closer at {title} by {artist}', { title: titleOf(work), artist: work.artist })}
                      onClick={(e) => look(e, i)}
                      onPointerEnter={() => { new Image().src = `/museum/${work.id}.webp` }}
                      onFocus={(e) => view === 'gallery' && open === null && e.target.matches(':focus-visible') && gallery.current?.glideTo(i + 1)}
                    >
                      <img
                        src={`/museum/${work.id}-sm.webp`} alt={t(work.alt)} width={work.w} height={work.h}
                        loading="lazy" decoding="async" draggable="false"
                      />
                    </a>
                    <div className="label">
                      <h3>{titleOf(work)}</h3>
                      <p>{work.artist}</p>
                      <Facts work={work} />
                    </div>
                    <p className="work-bio">{t(work.bio)}</p>
                    {work.note && <p className="work-bio quiet">{t(work.note)}</p>}
                  </li>
                ))}
              </ol>
            </div>
            <div className="guide">
              <p aria-hidden="true">
                <span className="guide-title" key={stop}>{here ? titleOf(here) : t('Explore the Collection')}</span>
                <span>{here ? `${here.artist}, ${t('{n} of {total}', { n: stop, total: LAST })}` : t('Scroll or drag to walk along the wall')}</span>
              </p>
              <div className="guide-buttons">
                <button type="button" aria-label={t('Previous work')} aria-disabled={stop === 0} onClick={() => gallery.current.step(-1)}>
                  <Arrow flip />
                </button>
                <button type="button" aria-label={t('Next work')} aria-disabled={stop === LAST} onClick={() => gallery.current.step(1)}>
                  <Arrow />
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="source wrap">
          {t('Details are from the TSAA booklet “Heritage Horizons: A Celebration of Artistic Expressions”. Works it lists without a title are shown as Untitled.')}
        </p>

        {open !== null && <Viewer start={open} thumbOf={thumbOf} onTurn={follow} onClosed={leave} />}
      </div>
      <section className="section wrap split" aria-labelledby="collection">
        <h2 id="collection">{t('About Heritage Horizons')}</h2>
        <div>
          <Lead text={[
            'Heritage Horizons reflects TSAA’s commitment to presenting diverse artistic voices and creating meaningful connections between contemporary artistic practice and cultural heritage.',
            'Presented through the TSAA Art Group Show at Salar Jung Museum, Hyderabad, the collection brings together artists working across different mediums, generations and creative approaches. Together, these works offer a window into the richness and diversity of artistic expression.',
          ]} />
          <ul className="collection-facts">
            {['33 artworks', '31 participating artists', 'TSAA Art Group Show', 'Salar Jung Museum, Hyderabad'].map((f) => <li key={f}>{t(f)}</li>)}
          </ul>
        </div>
      </section>
      <section className="accent" aria-labelledby="artists">
        <div className="wrap split">
          <h2 id="artists">{t('Meet the Artists Behind the Works')}</h2>
          <div>
            <Lead text={[
              'Behind every artwork is an individual journey shaped by experience, observation, experimentation and imagination.',
              'Discover the artists featured in Heritage Horizons, their creative backgrounds, artistic interests and approaches to different materials and mediums.',
            ]} />
            <Out className="button" href={partner.url}>{t('Explore Artist Portfolios')}</Out>
          </div>
        </div>
      </section>
      <p className="closing section wrap">{t('Every artwork holds a perspective. Every artist brings a story. Together, they create a shared horizon of artistic expression.')}</p>
    </>
  )
}

function Facts({ work }) {
  const facts = factsOf(work)
  return facts && <p className="quiet">{facts}</p>
}
