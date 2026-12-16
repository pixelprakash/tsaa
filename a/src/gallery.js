// Motion for the museum wall. Page scroll says where you stand, and a critically
// damped spring gets you there, so scrolling, dragging, buttons and keys all share
// one speed and can interrupt each other without a jolt.

// Scrolling slows down in front of each work instead of passing at one speed.
const dwell = (x) => {
  const whole = Math.floor(x)
  const f = x - whole
  const eased = f < 0.5 ? 4 * f ** 3 : 1 - 4 * (1 - f) ** 3
  return whole + 0.45 * f + 0.55 * eased
}

const undwell = (pos) => {
  let low = Math.floor(pos)
  let high = low + 1
  for (let i = 0; i < 20; i++) {
    const mid = (low + high) / 2
    if (dwell(mid) < pos) low = mid
    else high = mid
  }
  return (low + high) / 2
}

const FOLLOW = 15 // spring speed while scrolling
const GLIDE = 7.5 // spring speed when walking to a work
const REACH = 3.6 // slots further away than this are out of sight

export function createGallery({ track, wall, last, onStop }) {
  const stage = wall.parentElement
  const slots = [...wall.querySelectorAll('.slot')].map((el) => ({
    el,
    i: Number(el.style.getPropertyValue('--i')),
    img: el.querySelector('img'),
    near: null,
  }))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const clamp = (n) => Math.max(0, Math.min(last, n))

  let top, stepHeight, slotWidth, radius
  let mode = 'scroll' // scroll | glide | drag
  let pos = 0
  let speed = 0
  let target = 0
  let written = null // the scroll position we set ourselves
  let frame = 0
  let before = 0
  let idle = 0
  let touching = false

  const measure = () => {
    top = track.getBoundingClientRect().top + window.scrollY
    stepHeight = (track.offsetHeight - stage.offsetHeight) / last
    slotWidth = wall.querySelector('.slot').offsetWidth - 2
    radius = slotWidth * 5.715
  }
  const scrolled = () => (window.scrollY - top) / stepHeight

  const draw = () => {
    for (const slot of slots) {
      const away = slot.i - pos
      const near = Math.abs(away) <= REACH
      if (near !== slot.near) {
        slot.near = near
        slot.el.toggleAttribute('data-far', !near)
        if (!near) slot.el.style.transform = ''
      }
      if (near) {
        slot.el.style.transform = `translateZ(${radius}px) rotateY(${-away * 10}deg) translateZ(${-radius}px)`
      }
      // Fetch the next few works before they come round the corner.
      if (slot.img?.loading === 'lazy' && Math.abs(away) <= 5) slot.img.loading = 'eager'
    }
    onStop(Math.round(pos))
  }

  const syncScroll = () => {
    window.scrollTo({ top: top + undwell(pos) * stepHeight, behavior: 'instant' })
    written = window.scrollY
  }

  const tick = (now) => {
    frame = 0
    const dt = Math.min(0.05, before ? (now - before) / 1000 : 1 / 60)
    before = now
    if (mode === 'drag') return
    if (mode === 'scroll') target = dwell(clamp(scrolled()))
    const w = mode === 'glide' ? GLIDE : FOLLOW
    const gap = pos - target
    const push = (speed + w * gap) * dt
    const fade = Math.exp(-w * dt)
    pos = clamp(target + (gap + push) * fade)
    speed = (speed - w * push) * fade
    const arrived = Math.abs(pos - target) < 0.0008 && Math.abs(speed) < 0.005
    if (arrived) {
      pos = target
      speed = 0
    }
    draw()
    if (mode === 'glide') syncScroll()
    if (arrived) {
      mode = 'scroll'
      before = 0
    } else run()
  }
  const run = () => { frame ||= requestAnimationFrame(tick) }

  const jumpTo = (index) => {
    pos = target = clamp(index)
    speed = 0
    mode = 'scroll'
    draw()
    syncScroll()
  }

  const glideTo = (index) => {
    if (reduced.matches) return jumpTo(index)
    target = clamp(index)
    mode = 'glide'
    run()
  }

  // Quick repeated presses count from where the last one was heading.
  const step = (move) => glideTo((mode === 'glide' ? target : Math.round(pos)) + move)

  // Left between two works, drift to the nearer one.
  const settle = () => {
    const x = scrolled()
    if (mode !== 'scroll' || touching || x <= 0 || x >= last) return
    if (Math.abs(dwell(x) - Math.round(x)) > 0.01) glideTo(Math.round(x))
  }

  const onScroll = () => {
    if (mode === 'drag') return
    if (written !== null && Math.abs(window.scrollY - written) < 2) return
    written = null
    mode = 'scroll'
    run()
    clearTimeout(idle)
    idle = setTimeout(settle, 220)
  }
  const onTouch = (e) => {
    touching = e.touches.length > 0
    clearTimeout(idle)
    if (!touching) idle = setTimeout(settle, 220)
  }
  const onResize = () => {
    const stand = mode === 'glide' ? target : pos
    const inside = scrolled() > 0 && scrolled() < last
    measure()
    if (inside) jumpTo(stand)
    else draw()
  }
  // Focusing a link can make the browser scroll the stage itself.
  const onStageScroll = () => { stage.scrollTop = stage.scrollLeft = 0 }

  // The wall stays under the pointer, then carries on at the speed you let go.
  const drag = (e, onDrag) => {
    const from = e.clientX
    let x = from
    let at = e.timeStamp
    let moving = false
    const move = (m) => {
      if (m.pointerId !== e.pointerId) return
      if (!moving) {
        if (Math.abs(m.clientX - from) < 6) return
        moving = true
        mode = 'drag'
        speed = 0
        x = m.clientX
        at = m.timeStamp
        stage.setPointerCapture(e.pointerId)
        onDrag(true)
        return
      }
      const moved = (x - m.clientX) / slotWidth
      const dt = Math.max(1, m.timeStamp - at) / 1000
      speed = 0.6 * speed + 0.4 * (moved / dt)
      x = m.clientX
      at = m.timeStamp
      pos = clamp(pos + moved)
      draw()
      syncScroll()
    }
    const end = (u) => {
      if (u.pointerId !== e.pointerId) return
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
      if (!moving) return
      onDrag(false)
      if (u.timeStamp - at > 80) speed = 0
      speed = Math.max(-12, Math.min(12, speed))
      before = 0
      glideTo(Math.round(pos + speed * 0.18))
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
  }

  measure()
  pos = target = dwell(clamp(scrolled()))
  draw()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  window.addEventListener('touchstart', onTouch, { passive: true })
  window.addEventListener('touchend', onTouch, { passive: true })
  window.addEventListener('touchcancel', onTouch, { passive: true })
  stage.addEventListener('scroll', onStageScroll)

  return {
    glideTo,
    jumpTo,
    step,
    drag,
    destroy() {
      cancelAnimationFrame(frame)
      clearTimeout(idle)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('touchend', onTouch)
      window.removeEventListener('touchcancel', onTouch)
      stage.removeEventListener('scroll', onStageScroll)
      for (const { el } of slots) el.style.transform = ''
    },
  }
}
