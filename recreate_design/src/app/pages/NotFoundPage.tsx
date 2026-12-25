import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <section className="n-section">
      <div className="n-wrap" style={{ maxWidth: '40rem', paddingTop: '4rem', paddingBottom: '4rem' }}>
        <h1 className="n-h1">Page not found</h1>
        <p className="n-lead" style={{ marginTop: '1rem' }}>
          We couldn&rsquo;t find that page. Try the homepage, a buyer page, or our case study.
        </p>
        <ul className="n-copy" style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/for/design-and-purchasing">Notch for design and purchasing</Link>
          </li>
          <li>
            <Link to="/for/homebuilders">Notch for homebuilders</Link>
          </li>
          <li>
            <Link to="/for/construction">Notch for construction</Link>
          </li>
          <li>
            <Link to="/for/higher-ed">Notch for higher ed and public institutions</Link>
          </li>
          <li>
            <Link to="/customers/statewide-university">Statewide university case study</Link>
          </li>
        </ul>
      </div>
    </section>
  );
}