import Navigation from '@/components/Navigation'

export default function Home() {
  return (
    <>
      <Navigation />

      <section className="hero">
        <div className="hero-content">
          <img src="vpr-logo.png" alt="VPR Detail LLC Logo" style={{height: '80px', marginBottom: '20px'}} />
          <h1>Premium Car Detailing With Pride & Precision</h1>
          <p>Professional mobile and local auto detailing services designed to make your vehicle look clean, sharp, and protected.</p>
          <a className="btn" href="#contact">Book Your Detail</a>
        </div>
      </section>

      <section id="services">
        <div className="section-title">
          <h2>Our Services</h2>
          <p>From quick cleanups to full interior and exterior details, we treat every vehicle like it belongs to us.</p>
        </div>

        <div className="cards">
          <div className="card">
            <h3>Exterior Wash</h3>
            <p>Hand wash, wheel cleaning, tire shine, bug removal, and streak-free windows.</p>
          </div>
          <div className="card">
            <h3>Interior Detail</h3>
            <p>Vacuuming, wipe-down, cup holders, dashboard, door panels, mats, and interior windows.</p>
          </div>
          <div className="card">
            <h3>Full Detail</h3>
            <p>A complete interior and exterior refresh for a deep clean and polished presentation.</p>
          </div>
          <div className="card">
            <h3>Add-On Services</h3>
            <p>Pet Hair Removal: +$75</p>
            <p>Seats Deep Clean / Floor Shampoo / Salt Removal Shampoo: +$65</p>
            <p>Excessive Soiling: +$50</p>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div>
          <h2>About VPR Detail LLC</h2>
          <p>VPR Detail LLC was built with discipline, pride, and attention to detail. Our goal is simple: deliver a clean vehicle and a professional experience every time. We are proudly a <strong>veteran-owned business</strong>, bringing military-level precision, reliability, and commitment to every job.</p>
          <p>We believe your vehicle should look good, feel fresh, and represent you the right way.</p>
        </div>
        <div className="badge-box">
          <h3>Why Choose Us?</h3>
          <p><strong>Reliable:</strong> We show up ready to work.</p>
          <p><strong>Detailed:</strong> We focus on the small things others miss.</p>
          <p><strong>Professional:</strong> Clean work, respectful service, honest communication.</p>
        </div>
      </section>

      <section id="pricing" className="pricing">
        <div className="section-title">
          <h2>Detail Packages</h2>
          <p>Final pricing may vary based on vehicle size and condition.</p>
        </div>

        <div className="cards">
          <div className="card">
            <h3>Exterior Wash + Ceramic Wax</h3>
            <div className="price">$90</div>
            <p>Full exterior wash with ceramic wax protection for long-lasting shine.</p>
          </div>

          <div className="card">
            <h3>Interior Detail</h3>
            <div className="price">$125 - $175</div>
            <p>Deep interior cleaning including vacuum, wipe-down, mats, dashboard, and door panels.</p>
          </div>

          <div className="card">
            <h3>Full Detail (Interior + Exterior)</h3>
            <div className="price">$175 - $250</div>
            <p>Complete inside and outside detail for a full vehicle refresh.</p>
          </div>

          <div className="card">
            <h3>Add-On Services</h3>
            <p>Pet Hair Removal: +$75</p>
            <p>Seats Deep Clean / Floor Shampoo / Salt Removal Shampoo: +$65</p>
            <p>Excessive Soiling: +$50</p>
          </div>
        </div>
      </section>

      <section id="spanish">
        <div className="section-title">
          <h2>Servicios en Español</h2>
          <p>Precios finales pueden variar dependiendo del tamaño y condición del vehículo.</p>
        </div>

        <div className="cards">
          <div className="card">
            <h3>Lavado Exterior + Cera Cerámica</h3>
            <div className="price">$90</div>
            <p>Lavado exterior completo con protección de cera cerámica para brillo duradero.</p>
          </div>

          <div className="card">
            <h3>Detalle Interior</h3>
            <div className="price">$125 - $175</div>
            <p>Limpieza profunda del interior, incluyendo aspirado, tablero, paneles de puertas, alfombras y superficies.</p>
          </div>

          <div className="card">
            <h3>Detalle Completo Interior + Exterior</h3>
            <div className="price">$175 - $250</div>
            <p>Detalle completo por dentro y por fuera para dejar tu vehículo limpio, fresco y presentable.</p>
          </div>

          <div className="card">
            <h3>Servicios Adicionales</h3>
            <p>Remoción de pelo de mascota: +$75</p>
            <p>Limpieza profunda de asientos / shampoo de alfombras / remoción de sal: +$65</p>
            <p>Suciedad excesiva: +$50</p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div style={{marginBottom: '30px'}}>
          <img src="instagram-qr.png" alt="VPR Detail LLC Instagram QR" style={{width: '200px', maxWidth: '100%', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}} />
          <p style={{marginTop: '10px', color: '#d8d8d8'}}>Scan to follow us on Instagram</p>
        </div>
        <h2>Ready to Book?</h2>
        <p>Contact us today for availability, pricing, and appointments.</p>
        <a className="btn" href="tel:7162472089">Call Now</a>
        <br /><br />
        <p>Phone: (716) 247-2089 | Email: vprdetailco@gmail.com</p>
      </section>

      <footer>
        <p>© 2026 VPR Detail LLC. All rights reserved.</p>
      </footer>
    </>
  )
}
