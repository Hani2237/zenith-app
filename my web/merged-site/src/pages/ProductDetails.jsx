export default function ProductDetails() {
  return (
    <div className="page-container">
      <header className="page-header">
        <p className="eyebrow">Product Details</p>
        <h1>NEON DREAMS</h1>
        <p className="page-copy">In a city that never sleeps, memories are the only currency left.</p>
      </header>
      <section className="content-grid">
        <div className="product-media">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJo5kFl-F9sshg3j98peSjCuXus1ODOk32llARHSb4ZbV3WDDAlRO4zJ9opsMUWuagdzrcBhGlAsv2ep7sPqvM4N5IjxeSWIEDiTA3ri7vWDc-fZS90E2R67bydx7eO7r412LUneQHJSvifJH-7taVYvScB80Jozl-eOBsUCmQ2m81XkY9NvJuo383R5loOOdz2YH__f9MGWTVVsoNda1lxfHkIXccEeWA9_CuKMnN0PYSud1wDDSFHw5h_2lzaiaFIehJ4g39Lkk"
            alt="Neon Dreams poster"
          />
        </div>
        <div className="product-details">
          <div className="info-pill">Sci-Fi Thriller</div>
          <p className="page-copy">Genre, year, runtime, and mood.
            This product page pulls the premium hero visual directly from the exported design.</p>
          <div className="stats-grid">
            <div>
              <strong>Rating</strong>
              <p>4.9 / 5</p>
            </div>
            <div>
              <strong>Runtime</strong>
              <p>132 min</p>
            </div>
          </div>
          <button className="button button-primary">Watch Now</button>
          <button className="button button-secondary">More Info</button>
        </div>
      </section>
    </div>
  );
}
