export default function UsageHistory() {
  return (
    <div className="page-container">
      <header className="page-header">
        <p className="eyebrow">Usage History</p>
        <h1>Past activity and insights</h1>
      </header>
      <section className="timeline-card">
        <div className="timeline-event">
          <span>Today</span>
          <p>Viewed analytics and updated dashboards.</p>
        </div>
        <div className="timeline-event">
          <span>Yesterday</span>
          <p>Saved favorites and reviewed editorial collections.</p>
        </div>
      </section>
    </div>
  );
}
