export default function FleetAdminDashboard() {
  return (
    <div className="page-container">
      <header className="page-header">
        <div>
          <p className="eyebrow">Fleet Admin Dashboard</p>
          <h1>Manage the fleet at a glance</h1>
        </div>
      </header>
      <section className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Overview</h2>
          <p>Key fleet metrics, status indicators, and live insights.</p>
        </div>
        <div className="dashboard-card">
          <h2>Routes</h2>
          <p>Track active deployments and overall system health.</p>
        </div>
        <div className="dashboard-card">
          <h2>Tasks</h2>
          <p>Review scheduled actions and priority items for the fleet.</p>
        </div>
      </section>
    </div>
  );
}
