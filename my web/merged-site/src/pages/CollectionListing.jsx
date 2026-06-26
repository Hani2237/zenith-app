export default function CollectionListing() {
  return (
    <div className="page-container">
      <header className="page-header">
        <p className="eyebrow">Collection Listing</p>
        <h1>Quiet Elegance in Monochrome</h1>
      </header>
      <section className="product-grid">
        <article className="feature-card">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjT8Yi2sesfMugzSPwC2ObE0tGGPcdSRc-qH5uSTeIwN9n7fN-C9Kww-kbi0cAEK0Swc2vufkOyFs800ecT0kAQcD5_r_7W-076YQZ-Cp6fMb9So3fOpUkq_Sc1445QxNR6oCn6V6yf5ZOorFaQjDvXeCIiQxuzWFVYilA-ge7QA2b1-M7eARcfDTGnngddVpTQPuG-STk8NvmpQi57GNLAgNAnZkFrgX8UOzS9ljZOKlOFbI264Jf7yf-jXE2fTDNjN5Hpi4t98k"
            alt="Editorial product image"
          />
          <div className="feature-copy">
            <span>Issue No. 04</span>
            <h2>The Monolith Coat</h2>
            <p>Structural integrity meets raw silk in a study of architectural volume.</p>
          </div>
        </article>
        <article className="product-card">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuApYsvpdRsRuz-CYxlD8bddEP4LDufTAE72JrWLoyMcwX9qz0pmIGHJKxjb4zOio8USQ_HAfaU8tBrxAqI1rdXVhLN1Ac6zZSoyyjTx_ScDvX1IuiGKpKEPewHuDPPi63JxY4U1RgoUEDloXbH9iv6IpdmFUoKruL1--M6NUud8DydhJ15Y8SOwDAaV0BFZZT_tQFxMJIVfil-2ege9S1BUC2pamtu06b7PhYYP4gOTVTIk_f_hQFkRJTxWHNOjNWTnMl6f9Usc8Gk"
            alt="Editorial product image"
          />
          <div>
            <h3>Structure Top</h3>
            <p>Sculpted canvas for a modern minimal wardrobe.</p>
          </div>
        </article>
      </section>
    </div>
  );
}
