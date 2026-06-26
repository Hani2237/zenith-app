export default function Insights() {
  return (
    <div className="page-container">
      <header className="page-header">
        <p className="eyebrow">Insights</p>
        <h1>Data and trend summaries</h1>
      </header>
      <section className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Growth</h2>
          <p>See the latest performance data in an easy dashboard layout.</p>
        </div>
        <div className="dashboard-card">
          <h2>Engagement</h2>
          <p>Track how users interact across collections and pages.</p>
        </div>
      </section>
    </div>
  );
}
