import { PageHead, Print } from '../components.jsx'
import { exhibition, isPast, programmes } from '../site.js'

export default function Exhibitions() {
  const past = isPast(exhibition)
  return (
    <>
      <PageHead title="Exhibitions, workshops and programmes">
        An annual show in Hyderabad, and camps, walks and workshops for members.
      </PageHead>
      <section className="dark" aria-labelledby="exhibition">
        <div className="wrap exhibition">
          <Print name="monsoon" alt="Engraving of a gallery hung with paintings, with a bronze sculpture on a plinth." width="1000" height="771" />
          <div>
            <h2 id="exhibition">{exhibition.name}</h2>
            <dl className="facts">
              <div><dt>{past ? 'Opened' : 'Opens'}</dt><dd><time dateTime={exhibition.start}>{exhibition.startLabel}</time></dd></div>
              <div><dt>Venue</dt><dd>{exhibition.venue}, {exhibition.locality}</dd></div>
              <div><dt>Theme</dt><dd>{exhibition.theme}</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section className="section wrap" aria-labelledby="programmes">
        <h2 id="programmes">Programmes</h2>
        <p className="lead">Dates for the next season will be announced here.</p>
        <ul className="programmes">
          {programmes.map((p) => (
            <li key={p.id} id={p.id}>
              <Print name={p.image} alt={p.alt} width="1000" height="495" />
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
