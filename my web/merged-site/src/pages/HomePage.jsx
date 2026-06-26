export default function HomePage() {
  return (
    <div className="page-container">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Welcome to Stitch Merged Site</p>
          <h1>A flexible showcase of exported Stitch pages</h1>
          <p>Browse multiple design sections in one responsive React + Vite website.</p>
        </div>
        <div className="hero-actions">
          <a href="/collection" className="button button-primary">
            Explore Collections
          </a>
          <a href="/dashboard" className="button button-secondary">
            View Dashboards
          </a>
        </div>
      </section>

      <section className="grid-section">
        <article className="card">
          <h2>Film & Entertainment</h2>
          <p>Discover the cinematic discovery feed and experience-focused interfaces.</p>
        </article>
        <article className="card">
          <h2>Fashion & Editorial</h2>
          <p>Explore lookbook, collection, and product detail layouts built from published exports.</p>
        </article>
        <article className="card">
          <h2>Dashboard Tools</h2>
          <p>Open admin dashboards, settings, usage, and automations inside a unified app shell.</p>
        </article>
      </section>
    </div>
  );
}
