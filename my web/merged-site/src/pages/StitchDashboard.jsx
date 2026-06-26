export default function StitchDashboard() {
  return (
    <div className="page-container">
      <header className="page-header">
        <p className="eyebrow">Stitch Dashboard</p>
        <h1>Enterprise suites and community tools</h1>
      </header>
      <section className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Community</h2>
          <p>Connect with insights, trends, and shared projects.</p>
        </div>
        <div className="dashboard-card">
          <h2>Settings</h2>
          <p>Adjust appearance, notifications, and account details.</p>
        </div>
        <div className="dashboard-card">
          <h2>Reports</h2>
          <p>Review usage history and workflow analytics.</p>
        </div>
      </section>
    </div>
  );
}
