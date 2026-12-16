import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { t } from './i18n.js'
import { factsOf, titleOf, works } from './museum.js'

const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const full = (i) => `/museum/${works[i].id}.webp`
const preload = (i) => { if (works[i]) new Image().src = full(i) }

// Moves an element from where `from` is on screen to its own place.
const flight = (el, from) => {
  el.getAnimations().forEach((a) => a.cancel())
  const to = el.getBoundingClientRect()
  const x = from.left + from.width / 2 - (to.left + to.width / 2)
  const y = from.top + from.height / 2 - (to.top + to.height / 2)
  return `translate(${x}px, ${y}px) scale(${from.width / to.width}, ${from.height / to.height})`
}

// The close look. The picture lifts off the wall, and goes back to it on close.
// `start` is the work to open; `thumbOf` finds a work's picture on the page.
export default function Viewer({ start, thumbOf, onTurn, onClosed }) {
  const [index, setIndex] = useState(start)
  const [zoom, setZoom] = useState(false)
  const dialog = useRef(null)
  const image = useRef(null)
  const hidden = useRef(null)
  const direction = useRef(0)
  const closing = useRef(false)
  const work = works[index]

  const hide = (el) => {
    if (hidden.current) hidden.current.style.visibility = ''
    hidden.current = el
    if (el) el.style.visibility = 'hidden'
  }

  useLayoutEffect(() => {
    const el = dialog.current
    const thumb = thumbOf(start)
    const from = thumb.getBoundingClientRect()
    if (!el.open) el.showModal()
    el.querySelector('.closer-close').focus()
    if (!calm()) {
      hide(thumb)
      image.current.animate([{ transform: flight(image.current, from) }, { transform: 'none' }], { duration: 520, easing: ease })
      el.querySelectorAll('[data-fade]').forEach((part) =>
        part.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out', delay: Number(part.dataset.fade), fill: 'backwards' }))
    }
    return () => hide(null)
  }, [start, thumbOf])

  useLayoutEffect(() => {
    preload(index + 1)
    preload(index - 1)
    if (!direction.current || calm()) return
    const shift = direction.current * 56
    image.current.animate(
      [{ transform: `translateX(${shift}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: 380, easing: ease },
    )
  }, [index])

  // With the picture enlarged, the arrow keys move around it instead of changing work.
  const pan = useCallback((x, y) => {
    const at = image.current.style.transformOrigin.split(' ').map((n) => parseFloat(n))
    const keep = (n) => Math.max(0, Math.min(100, n))
    image.current.style.transformOrigin = `${keep((at[0] || 0) + x)}% ${keep((at[1] || 0) + y)}%`
  }, [])

  const turn = useCallback((move) => {
    const next = index + move
    if (!works[next] || closing.current) return
    direction.current = move
    setZoom(false)
    setIndex(next)
    dialog.current.scrollTop = 0
    hide(null)
    onTurn(next)
    if (!calm()) hide(thumbOf(next))
  }, [index, onTurn, thumbOf])

  const close = useCallback(async () => {
    if (closing.current) return
    closing.current = true
    dialog.current.dataset.closing = ''
    if (!calm()) {
      const options = { duration: 380, easing: ease, fill: 'forwards' }
      dialog.current.querySelectorAll('[data-fade]').forEach((part) => part.animate([{ opacity: 0 }], { ...options, duration: 260 }))
      const el = image.current
      const zoomed = getComputedStyle(el).transform
      el.style.transition = 'none'
      el.style.transform = 'none'
      const home = flight(el, thumbOf(index).getBoundingClientRect())
      await el.animate([{ transform: zoomed }, { transform: home }], options).finished.catch(() => {})
    }
    hide(null)
    dialog.current?.close()
  }, [index, thumbOf])

  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey) return
      const look = zoom && { ArrowRight: [12, 0], ArrowLeft: [-12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]
      if (look) {
        e.preventDefault()
        pan(...look)
        return
      }
      const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
      if (!move) return
      e.preventDefault()
      turn(move)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [turn, pan, zoom])

  // Swipe between works on touch screens.
  const swipe = useRef(null)
  const onTouchStart = (e) => {
    const t = e.touches[0]
    swipe.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null
  }
  const onTouchEnd = (e) => {
    if (!swipe.current || (window.visualViewport?.scale ?? 1) > 1.05) return
    const x = e.changedTouches[0].clientX - swipe.current.x
    const y = e.changedTouches[0].clientY - swipe.current.y
    swipe.current = null
    if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 1.5) turn(x < 0 ? 1 : -1)
  }

  // The enlarged picture follows the pointer.
  const aim = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const at = e.detail === 0 && e.type === 'click' ? [50, 50]
      : [((e.clientX - box.left) / box.width) * 100, ((e.clientY - box.top) / box.height) * 100]
    image.current.style.transformOrigin = `${at[0]}% ${at[1]}%`
  }

  // With a mouse, clicking beside the picture closes it. A tap does not, as it may end a swipe or a pinch.
  const clickOutside = (e) => {
    if (e.target === e.currentTarget && matchMedia('(hover: hover)').matches) close()
  }

  const facts = factsOf(work)

  return (
    <dialog
      className="closer" ref={dialog} aria-labelledby="closer-title"
      onCancel={(e) => { e.preventDefault(); close() }}
      onClose={() => onClosed(index)}
    >
      <div className="closer-shade" data-fade="0" />
      <button className="closer-close" type="button" data-fade="0" onClick={close}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" strokeWidth="2.25" /></svg>
        {t('Close')}
      </button>
      <div className="closer-image" onClick={clickOutside} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <button
          key={work.id} className="closer-zoom" type="button" aria-pressed={zoom} aria-label={t('Enlarge the picture')}
          style={{ '--ratio': work.w / work.h }}
          onClick={(e) => { aim(e); setZoom(!zoom) }}
          onMouseMove={(e) => zoom && aim(e)}
        >
          <img
            ref={image} src={full(index)} alt={t(work.alt)} width={work.w} height={work.h} draggable="false"
            style={{ backgroundImage: `url(/museum/${work.id}-sm.webp)` }}
          />
        </button>
      </div>
      <div className="closer-text" data-fade="120">
        <div className="closer-words" key={work.id}>
          <h2 id="closer-title">{titleOf(work)}</h2>
          <p className="lead">{work.artist}<br /><span className="quiet">{t(work.role)}</span></p>
          {facts && <p className="quiet">{facts}</p>}
          <p className="sr-only">{t(work.alt)}</p>
          <p>{t(work.bio)}</p>
          {work.note && <p className="quiet">{t(work.note)}</p>}
        </div>
      </div>
      <div className="closer-bar" data-fade="120">
        <p aria-live="polite"><span className="sr-only">{t('{title} by {artist}', { title: titleOf(work), artist: work.artist })}, </span>{t('{n} of {total}', { n: index + 1, total: works.length })}</p>
        <button type="button" aria-label={t('Previous work')} aria-disabled={index === 0} onClick={() => turn(-1)}><Arrow flip /> {t('Previous')}</button>
        <button type="button" aria-label={t('Next work')} aria-disabled={index === works.length - 1} onClick={() => turn(1)}>{t('Next')} <Arrow /></button>
      </div>
    </dialog>
  )
}

export function Arrow({ flip }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={flip && { transform: 'scaleX(-1)' }}>
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  )
}
