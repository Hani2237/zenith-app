export default function MyWishlist() {
  return (
    <div className="page-container">
      <header className="page-header">
        <p className="eyebrow">Wishlist</p>
        <h1>Your saved favorites</h1>
      </header>
      <section className="product-grid">
        <article className="product-card">
          <h3>The Archival Trench</h3>
          <p>Virgin wool, editorial layering, and timeless form.</p>
        </article>
        <article className="product-card">
          <h3>Neon Dreams</h3>
          <p>High-impact cinematic visuals for a bold watch experience.</p>
        </article>
      </section>
    </div>
  );
}
