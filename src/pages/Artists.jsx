import { useState } from 'react'
import { ArtistRow, PageHead } from '../components.jsx'
import { artists, disciplines, partner } from '../site.js'

const nameOf = (id) => disciplines.find((d) => d.id === id).name

export default function Artists() {
  const [query, setQuery] = useState('')
  const [discipline, setDiscipline] = useState('all')

  const words = query.trim().toLowerCase()
  const shown = artists.filter((a) => {
    const text = [a.name, a.role, a.place, a.bio, ...a.disciplines.map(nameOf)].join(' ').toLowerCase()
    return (discipline === 'all' || a.disciplines.includes(discipline)) && text.includes(words)
  })

  return (
    <>
      <PageHead title="Artists and portfolios">
        Meet the artists of TSAA. Portfolios are hosted by our partner, <a href={partner.url}>Art Community</a>.
      </PageHead>
      <section className="wrap directory" aria-label="Artist directory">
        <form className="filters js-only" role="search" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="search">Search by name, medium or place</label>
          <input id="search" type="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
          <fieldset>
            <legend>Discipline</legend>
            <div className="chips">
              {[{ id: 'all', name: 'All' }, ...disciplines].map((d) => (
                <label key={d.id} className="chip">
                  <input
                    type="radio" name="discipline" value={d.id}
                    checked={discipline === d.id} onChange={() => setDiscipline(d.id)}
                  />
                  <span>{d.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </form>
        <p className="quiet" role="status">
          {shown.length === 1 ? '1 artist' : `${shown.length} artists`}
        </p>
        <ul className="artists">
          {shown.map((a) => <ArtistRow key={a.id} artist={a} level="h2" />)}
        </ul>
        {shown.length === 0 && (
          <div className="empty">
            <p>No artists here match that yet.</p>
            <button
              className="button button-outline" type="button"
              onClick={() => { setQuery(''); setDiscipline('all'); document.getElementById('search').focus() }}
            >
              Show all artists
            </button>
          </div>
        )}
      </section>
    </>
  )
}
