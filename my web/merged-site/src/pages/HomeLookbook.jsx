export default function HomeLookbook() {
  return (
    <div className="page-container">
      <header className="page-header">
        <p className="eyebrow">Lookbook</p>
        <h1>The Winter Anthology</h1>
      </header>
      <section className="hero-card hero-card-alt">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhsDE-a4ChHKniOaaSNcJGPUiAdooTqSGn6fs5OmpH-pIThHIJWCHdhMMsW3NDq6O1MsCGlsibX93KZfnQmsKII5u1P6V1rGrn0cbJWU3bzLFDYaEkDTzK61-AtJhX0daktTP2p3VEEGsNsGI1jL0GTXj_Oo6g_Ic5V7Z8dPfTtmn8mbTQ60ezZUmB5bWeNAhKioDnbb2BOvxuHdMPIbymFzKG1Ll1gUbRL1p5QS03fyMngE3KuDmTpGXK9wbwSXQ9ieLQzbKN4vg"
          alt="Winter anthology editorial"
        />
        <div className="hero-copy">
          <h2>Shop The Look</h2>
          <p>Seasonal editorial inspiration with dramatic imagery and minimalist typography.</p>
        </div>
      </section>
      <section className="grid-section">
        <div className="card">
          <h2>Collections</h2>
          <p>Curated sets and seasonal capsules for modern living.</p>
        </div>
        <div className="card">
          <h2>Editorial</h2>
          <p>Visual storytelling with layered photography and tone.</p>
        </div>
      </section>
    </div>
  );
}
