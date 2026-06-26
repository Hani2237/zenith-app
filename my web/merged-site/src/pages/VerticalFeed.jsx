export default function VerticalFeed() {
  return (
    <div className="page-container">
      <header className="page-header">
        <p className="eyebrow">Vertical Feed</p>
        <h1>CineSwipe</h1>
        <p className="page-copy">A scrollable film discovery feed with curated moods and highlights.</p>
      </header>
      <section className="feed-list">
        <div className="feed-item">
          <h2>Silent Night</h2>
          <p>Noir • 2024</p>
        </div>
        <div className="feed-item">
          <h2>Ghost Shell</h2>
          <p>Sci-Fi • 2024</p>
        </div>
      </section>
    </div>
  );
}
