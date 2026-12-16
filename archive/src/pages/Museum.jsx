import { useCallback, useEffect, useRef, useState } from 'react'
import { createGallery } from '../gallery.js'
import { artistCount, show, titleOf, works } from '../museum.js'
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
    <div className="museum">
      <script dangerouslySetInnerHTML={{ __html: pickView }} />
      <fieldset className="view-switch js-only">
        <legend className="sr-only">View</legend>
        {['gallery', 'list'].map((v) => (
          <label key={v} className="chip">
            <input type="radio" name="view" value={v} checked={view === v} onChange={() => changeView(v)} />
            <span>{v === 'gallery' ? 'Gallery' : 'List'}</span>
          </label>
        ))}
      </fieldset>

      <div className="track" ref={track}>
        <div className="stage" onPointerDown={startDrag}>
          <div className="wall" ref={wall}>
            {BLANK.map((i) => <div className="slot blank" aria-hidden="true" key={i} style={{ '--i': i }} />)}
            <div className="slot intro" style={{ '--i': 0 }}>
              <h1>{show.name}</h1>
              <p className="lead">{show.subtitle}</p>
              <p>
                {works.length} works by {artistCount} artists from the TSAA {show.event} at {show.venue}, {show.city},{' '}
                <time dateTime={show.start}>{show.dates}</time>.
              </p>
            </div>
            <ol className="works">
              {works.map((work, i) => (
                <li className="slot work" key={work.id} id={work.id} style={{ '--i': i + 1 }} data-far={i > 2 ? '' : undefined}>
                  <a
                    className="work-image" href={`/museum/${work.id}.webp`} draggable="false" aria-haspopup="dialog"
                    aria-label={`Look closer at ${titleOf(work)} by ${work.artist}`}
                    onClick={(e) => look(e, i)}
                    onPointerEnter={() => { new Image().src = `/museum/${work.id}.webp` }}
                    onFocus={(e) => view === 'gallery' && open === null && e.target.matches(':focus-visible') && gallery.current?.glideTo(i + 1)}
                  >
                    <img
                      src={`/museum/${work.id}-sm.webp`} alt={work.alt} width={work.w} height={work.h}
                      loading="lazy" decoding="async" draggable="false"
                    />
                  </a>
                  <div className="label">
                    <h2>{titleOf(work)}</h2>
                    <p>{work.artist}</p>
                    <Facts work={work} />
                  </div>
                  <p className="work-bio">{work.bio}</p>
                  {work.note && <p className="work-bio quiet">{work.note}</p>}
                </li>
              ))}
            </ol>
          </div>
          <div className="guide">
            <p aria-hidden="true">
              <span className="guide-title" key={stop}>{here ? titleOf(here) : show.name}</span>
              <span>{here ? `${here.artist}, ${stop} of ${LAST}` : 'Scroll or drag to walk along the wall'}</span>
            </p>
            <div className="guide-buttons">
              <button type="button" aria-label="Previous work" aria-disabled={stop === 0} onClick={() => gallery.current.step(-1)}>
                <Arrow flip />
              </button>
              <button type="button" aria-label="Next work" aria-disabled={stop === LAST} onClick={() => gallery.current.step(1)}>
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </div>

      <p className="source wrap">
        Details are from the TSAA booklet “{show.name}: {show.subtitle}”. Works it lists without a title are shown as Untitled.
      </p>

      {open !== null && <Viewer start={open} thumbOf={thumbOf} onTurn={follow} onClosed={leave} />}
    </div>
  )
}

function Facts({ work }) {
  const facts = [work.medium, work.size].filter(Boolean).join(', ')
  return facts && <p className="quiet">{facts}</p>
}
