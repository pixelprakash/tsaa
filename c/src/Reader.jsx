import { languages, lang, t, to } from './i18n.js'

// Strip above the header: listen to the page, and change language. While the page is being read, the
// script in index.html marks the button with data-on and it becomes Stop.
export function Bar({ path }) {
  return (
    <div className="bar">
      <div className="wrap">
        <button className="listen js-only" type="button" data-listen="">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path className="start" d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round" />
            <rect className="end" x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" />
          </svg>
          <span className="start">{t('Listen')}<span className="sr-only"> {t('to this page')}</span></span>
          <span className="end">{t('Stop')}</span>
        </button>
        <nav className="languages" aria-label={t('Language')}>
          {languages.map((l) => (
            <a key={l.code} href={to(path, l.code)} lang={l.html} hrefLang={l.html} aria-current={l.code === lang ? 'true' : undefined}>{l.name}</a>
          ))}
        </nav>
      </div>
    </div>
  )
}

// Player for reading aloud. The script in index.html runs it.
export function Reader() {
  return (
    <section
      className="reader" id="reader" aria-label={t('Read aloud')} hidden
      data-none={t('This device has no voice for this language. Try Microsoft Edge, or add the voice in your device’s speech settings.')}
      data-one={t('This device has only one voice for this language.')}
    >
      <button className="reader-play" type="button" data-reader="play" aria-label={t('Pause')} data-play={t('Play')} data-pause={t('Pause')}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path className="pause" d="M9 6v12M15 6v12" fill="none" stroke="currentColor" strokeWidth="2.25" />
          <path className="play" d="M8 5.5v13l10-6.5z" fill="currentColor" />
        </svg>
      </button>
      <fieldset>
        <legend className="sr-only">{t('Voice')}</legend>
        {[['female', 'Female voice'], ['male', 'Male voice']].map(([id, name]) => (
          <label key={id} className="chip">
            <input type="radio" name="voice" value={id} />
            <span>{t(name)}</span>
          </label>
        ))}
      </fieldset>
      <button className="menu-button" type="button" data-reader="stop">{t('Stop')}</button>
      <p className="reader-note" role="status" />
    </section>
  )
}
