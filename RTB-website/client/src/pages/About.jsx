function About() {
  return (
    <div className="about-page">
      <div className="container">
        <h1>About Us</h1>
        <hr className="divider" />
        
        <div className="about-content">
          <p>
            RTB Home Inspections is a professional home inspection company
            serving New York State. We are committed to providing thorough,
            accurate, and detailed home inspections that help our clients make
            informed decisions about their property purchases.
          </p>

          <h2>Our Mission</h2>
          <p>
            Our mission is to provide comprehensive home inspection services
            that meet and exceed the New York State Standard of Practice. We
            believe in transparency, professionalism, and giving our clients the
            facts they need to make confident decisions.
          </p>

          <h2>Why Choose RTB Home Inspections?</h2>
          <ul className="features-list">
            <li>
              <strong>Certified Inspectors:</strong> Our team is fully certified
              and experienced in home inspections
            </li>
            <li>
              <strong>Comprehensive Reports:</strong> Detailed, easy-to-read
              reports covering all aspects of your inspection
            </li>
            <li>
              <strong>Thermal Imaging:</strong> Advanced infrared technology for
              detecting hidden issues
            </li>
            <li>
              <strong>Termite Inspections:</strong> Complete termite and pest
              inspections included
            </li>
            <li>
              <strong>HomeAdvisor Approved:</strong> Top-rated business with
              excellent customer service
            </li>
            <li>
              <strong>New York State Compliant:</strong> All inspections follow
              NYS Standard of Practice
            </li>
          </ul>

          <h2>What We Inspect</h2>
          <div className="inspection-items">
            <div className="inspection-item">Exterior</div>
            <div className="inspection-item">Roof</div>
            <div className="inspection-item">Plumbing</div>
            <div className="inspection-item">Electrical</div>
            <div className="inspection-item">Heating & Cooling</div>
            <div className="inspection-item">Interior</div>
            <div className="inspection-item">Attics</div>
            <div className="inspection-item">Fireplace</div>
            <div className="inspection-item">Thermal Imaging</div>
            <div className="inspection-item">Termite Inspection</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;