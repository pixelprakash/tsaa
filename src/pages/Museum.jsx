import { useCallback, useEffect, useRef, useState } from 'react'
import { artistCount, show, titleOf, works } from '../museum.js'

const LAST = works.length // stop 0 is the introduction, then one stop per work
const BLANK = [-3, -2, -1, LAST + 1, LAST + 2, LAST + 3] // bare wall at either end

// Runs before first paint so the page doesn't flash from list to gallery.
const pickView = `document.documentElement.dataset.view=matchMedia('(prefers-reduced-motion: reduce)').matches?'list':'gallery'`

// Lingers on each work instead of sliding past at a constant speed.
const dwell = (x) => {
  const whole = Math.floor(x)
  const f = x - whole
  return whole + (f < 0.5 ? 4 * f ** 3 : 1 - 4 * (1 - f) ** 3)
}

export default function Museum() {
  const [view, setView] = useState('list')
  const [stop, setStop] = useState(0)
  const [open, setOpen] = useState(null)
  const track = useRef(null)
  const wall = useRef(null)
  const dialog = useRef(null)
  const dragged = useRef(false)
  const goal = useRef({ stop: 0, at: 0 })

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

  const stepHeight = () => (track.current.offsetHeight - window.innerHeight) / LAST
  const trackTop = () => track.current.getBoundingClientRect().top + window.scrollY

  const walkTo = useCallback((index, behavior = 'smooth') => {
    const i = Math.max(0, Math.min(LAST, index))
    goal.current = { stop: i, at: performance.now() }
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: trackTop() + i * stepHeight(), behavior: reduce ? 'instant' : behavior })
  }, [])

  // Quick repeated presses count from where the last one was heading.
  const step = useCallback((move) => {
    const { stop: heading, at } = goal.current
    walkTo((performance.now() - at < 900 ? heading : stop) + move)
  }, [stop, walkTo])

  // Page scroll position decides where you stand along the wall.
  useEffect(() => {
    if (view !== 'gallery') return
    const slots = [...wall.current.querySelectorAll('.slot')]
    let current = null
    let frame = 0
    const tick = () => {
      frame = 0
      const x = Math.max(0, Math.min(LAST, (window.scrollY - trackTop()) / stepHeight()))
      const target = dwell(x)
      current = current === null ? target : current + (target - current) * 0.16
      if (Math.abs(target - current) < 0.001) current = target
      wall.current.style.setProperty('--pos', current)
      slots.forEach((slot) => {
        slot.toggleAttribute('data-far', Math.abs(slot.style.getPropertyValue('--i') - current) > 3.6)
      })
      setStop(Math.round(current))
      if (current !== target) frame = requestAnimationFrame(tick)
    }
    const request = () => { frame ||= requestAnimationFrame(tick) }
    tick()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [view])

  useEffect(() => {
    if (view !== 'gallery') return
    const onKey = (e) => {
      if (dialog.current.open || e.altKey || e.metaKey || e.ctrlKey || e.target.type === 'radio') return
      const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
      if (!move) return
      e.preventDefault()
      step(move)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [view, step])

  const startDrag = (e) => {
    dragged.current = false
    if (view !== 'gallery' || e.button !== 0) return
    let x = e.clientX
    const slotWidth = wall.current.querySelector('.slot').offsetWidth
    const move = (m) => {
      if (Math.abs(m.clientX - e.clientX) > 6) dragged.current = true
      if (!dragged.current) return
      window.scrollBy({ top: ((x - m.clientX) / slotWidth) * stepHeight(), behavior: 'instant' })
      x = m.clientX
    }
    const end = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
      if (dragged.current) {
        walkTo(Math.round((window.scrollY - trackTop()) / stepHeight()))
      }
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
  }

  const look = (e, index) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    if (dragged.current) return
    setOpen(index)
    dialog.current.showModal()
  }

  const turnTo = (index) => {
    setOpen(index)
    dialog.current.scrollTop = 0
    if (view === 'gallery') walkTo(index + 1, 'instant')
  }

  const here = works[stop - 1]
  const shown = open === null ? null : works[open]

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
                    aria-label={`Look closer at ${work.title ?? 'the work'} by ${work.artist}`}
                    onClick={(e) => look(e, i)}
                    onFocus={(e) => view === 'gallery' && e.target.matches(':focus-visible') && !dialog.current.open && walkTo(i + 1)}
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
              <span className="guide-title">{here ? titleOf(here) : show.name}</span>
              <span>{here ? `${here.artist}, ${stop} of ${LAST}` : 'Scroll or drag to walk along the wall'}</span>
            </p>
            <div className="guide-buttons">
              <button type="button" aria-label="Previous work" disabled={stop === 0} onClick={() => step(-1)}>
                <Arrow flip />
              </button>
              <button type="button" aria-label="Next work" disabled={stop === LAST} onClick={() => step(1)}>
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </div>

      <p className="source wrap">
        Details are from the TSAA booklet “{show.name}: {show.subtitle}”. Where it gives no title, we say so.
      </p>

      <dialog
        className="closer" ref={dialog} aria-labelledby="closer-title" onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        {shown && (
          <div className="closer-grid">
            <div className="closer-image">
              <img key={shown.id} src={`/museum/${shown.id}.webp`} alt={shown.alt} width={shown.w} height={shown.h} />
            </div>
            <div className="closer-text">
              <button className="menu-button" type="button" onClick={() => dialog.current.close()}>Close</button>
              <h2 id="closer-title" aria-live="polite">{titleOf(shown)}</h2>
              <p className="lead">{shown.artist}<br /><span className="quiet">{shown.role}</span></p>
              <Facts work={shown} />
              <p>{shown.bio}</p>
              {shown.note && <p className="quiet">{shown.note}</p>}
              <p className="quiet">Booklet page {shown.page}</p>
              <p className="actions">
                <button className="button button-outline" type="button" disabled={open === 0} onClick={() => turnTo(open - 1)}>Previous</button>
                <button className="button button-outline" type="button" disabled={open === works.length - 1} onClick={() => turnTo(open + 1)}>Next</button>
              </p>
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}

function Facts({ work }) {
  const facts = [work.medium, work.size].filter(Boolean).join(', ')
  return facts && <p className="quiet">{facts}</p>
}

function Arrow({ flip }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={flip && { transform: 'scaleX(-1)' }}>
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  )
}
