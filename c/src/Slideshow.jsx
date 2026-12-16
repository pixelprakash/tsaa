import { t } from './i18n.js'
import { Arrow } from './Viewer.jsx'

// A picture on the page that opens the slideshow. Without JavaScript the link shows the picture alone.
export function Enlarge({ href, children }) {
  return (
    <a className="enlarge" href={href}>
      {children}
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      <span className="sr-only"> {t('Enlarge the picture')}</span>
    </a>
  )
}

// Shows the page's <Enlarge> pictures one at a time over the whole screen. The script in index.html runs it.
export function Slideshow({ label }) {
  return (
    <dialog className="slides" id="slides" aria-label={label}>
      <button className="slides-close" type="button" data-turn="close">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" strokeWidth="2.25" /></svg>
        {t('Close')}
      </button>
      <div className="slides-stage" />
      <div className="slides-bar">
        <p aria-live="polite" data-count={t('{n} of {total}')} />
        <div>
          <button type="button" data-turn="-1" aria-label={t('Previous work')}><Arrow flip /></button>
          <button type="button" data-turn="play" aria-label={t('Play slideshow')} data-play={t('Play slideshow')} data-pause={t('Pause slideshow')}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path className="pause" d="M9 6v12M15 6v12" fill="none" stroke="currentColor" strokeWidth="2.25" />
              <path className="play" d="M8 5.5v13l10-6.5z" fill="currentColor" />
            </svg>
          </button>
          <button type="button" data-turn="1" aria-label={t('Next work')}><Arrow /></button>
        </div>
      </div>
    </dialog>
  )
}
