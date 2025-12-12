function Services() {
  return (
    <div className="services-page">
      <div className="container">
        <h1>Our Services</h1>
        <hr className="divider" />

        <div className="services-content">
          <p className="intro">
            RTB Home Inspections provides comprehensive home inspection services
            that meet the New York State Standard of Practice. Our detailed
            inspections cover all major systems and components of your home.
          </p>

          <div className="service-section" id="infrared">
            <h2>Thermal Imaging / Infrared Inspection</h2>
            <p>
              We use advanced infrared technology to detect hidden issues that
              may not be visible to the naked eye. Thermal imaging can reveal:
            </p>
              <ul>
                <li>Moisture intrusion and water leaks</li>
                <li>Insulation deficiencies</li>
                <li>Electrical hot spots</li>
                <li>HVAC system issues</li>
                <li>Structural problems</li>
              </ul>
          </div>

          <div className="service-section">
            <h2>Complete Home Inspection</h2>
            <p>
              Our comprehensive inspection includes evaluation of:
            </p>
            <div className="service-grid">
              <div className="service-card">
                <h3>Exterior</h3>
                <p>Siding, windows, doors, foundation, grading, and drainage</p>
              </div>
              <div className="service-card">
                <h3>Roof</h3>
                <p>Roof covering, gutters, flashing, and ventilation</p>
              </div>
              <div className="service-card">
                <h3>Plumbing</h3>
                <p>Water supply, fixtures, drains, water heater, and sewage systems</p>
              </div>
              <div className="service-card">
                <h3>Electrical</h3>
                <p>Service panel, wiring, outlets, switches, and GFCI protection</p>
              </div>
              <div className="service-card">
                <h3>HVAC</h3>
                <p>Heating and cooling systems, ductwork, and ventilation</p>
              </div>
              <div className="service-card">
                <h3>Interior</h3>
                <p>Walls, ceilings, floors, doors, windows, and stairs</p>
              </div>
              <div className="service-card">
                <h3>Attic</h3>
                <p>Insulation, ventilation, framing, and evidence of leaks</p>
              </div>
              <div className="service-card">
                <h3>Fireplace</h3>
                <p>Chimney, flue, damper, and firebox condition</p>
              </div>
            </div>
          </div>

          <div className="service-section">
            <h2>Termite & Pest Inspection</h2>
            <p>
              We conduct thorough termite and pest inspections to identify any
              signs of infestation or damage. This includes checking for:
            </p>
            <ul>
              <li>Termite activity and damage</li>
              <li>Other wood-destroying insects</li>
              <li>Rodent activity</li>
              <li>Moisture conditions that attract pests</li>
            </ul>
          </div>

          <div className="service-section">
            <h2>Detailed Inspection Report</h2>
            <p>
              After your inspection, you'll receive a comprehensive, easy-to-read
              report that includes:
            </p>
            <ul>
              <li>Detailed findings for each system and component</li>
              <li>Photographs documenting issues</li>
              <li>Thermal imaging photos (when applicable)</li>
              <li>Recommendations for repairs and maintenance</li>
              <li>Summary of major concerns</li>
            </ul>
          </div>

          <div className="cta-section">
            <h2>Ready to Schedule Your Inspection?</h2>
            <p>Contact us today to book your home inspection</p>
            <div className="cta-buttons">
              <a href="tel:5162203977" className="btn btn-primary">
                Call: 516.220.3977
              </a>
              <a href="/contact" className="btn btn-secondary">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
