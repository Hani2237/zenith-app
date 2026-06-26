export default function Settings() {
  return (
    <div className="page-container">
      <header className="page-header">
        <p className="eyebrow">Settings</p>
        <h1>Personalize your experience</h1>
      </header>
      <section className="form-card">
        <div className="form-row">
          <label>Theme</label>
          <select>
            <option>Auto</option>
            <option>Light</option>
            <option>Dark</option>
          </select>
        </div>
        <div className="form-row">
          <label>Notifications</label>
          <button className="button button-secondary">Toggle</button>
        </div>
      </section>
    </div>
  );
}
