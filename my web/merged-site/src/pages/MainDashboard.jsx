export default function MainDashboard() {
  return (
    <div className="page-container">
      <header className="page-header">
        <p className="eyebrow">Main Dashboard</p>
        <h1>Operational command center</h1>
      </header>
      <section className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Status</h2>
          <p>Uptime, system health, and active sessions.</p>
        </div>
        <div className="dashboard-card">
          <h2>Alerts</h2>
          <p>Critical actions and recent notifications.</p>
        </div>
      </section>
    </div>
  );
}
