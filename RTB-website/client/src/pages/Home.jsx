import HomeAdvisorAward from "../images/HomeAdvisorWinner2018.png";

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>RTB HOME INSPECTIONS</h1>
          <p className="hero-subtitle">
            Professional Home Inspection Services in New York
          </p>
          <div className="hero-buttons">
            <a href="#inspection" className="btn btn-primary">
              Let us check!
            </a>
            <a href="/services#infrared" className="btn btn-secondary">
              Services
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="main-content-section">
        <div className="container">
          <h2>HOME</h2>
          <hr className="divider" />
          
          <div className="content-wrapper">
            <p className="lead">
              RTB HOME INSPECTIONS will provide all of the home inspection
              services that you will need. We simply give you the facts relating
              to the condition of the home you are about to purchase. With this
              knowledge you can buy your home with confidence, knowing that you
              have made the right decision.
            </p>

            <p>
              Please browse our website to find information about the complete
              home inspection process. You will find a full explanation of the
              constituent elements of a home inspection, which are required by
              the <strong>New York State Standard of Practice</strong>. Our
              inspection will include exterior, roof, plumbing, electrical,
              heating and cooling, interior, attics, fireplace and a complete
              thermal imaging with termite Inspections. Everything will be
              covered in a detailed and easy to read documented report.
            </p>
          </div>

          {/* Contact Section */}
          <div className="contact-section" id="inspection">
            <h3>TO SCHEDULE AN INSPECTION OR HAVE QUESTIONS</h3>
            <div className="contact-grid">
              <div className="contact-item">
                <h4>CALL OR TEXT:</h4>
                <p>
                  <a href="tel:5162203977">516.220.3977</a>
                </p>
              </div>
              <div className="contact-item">
                <h4>EMAIL:</h4>
                <p>
                  <a href="mailto:info@rtbhomeinspections.com">
                    info@rtbhomeinspections.com
                  </a>
                </p>
              </div>
              <div className="contact-item">
                <h4>ONLINE:</h4>
                <p>
                  <a href="http://www.rtbhomeinspections.com">
                    www.rtbhomeinspections.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Awards Section */}
          <div className="awards-section">
            <h3>RTB Home Inspections - Best of Award Winner</h3>
            <p>RTB Home Inspections is HomeAdvisor Screened & Approved</p>
            <p>Top Rated Business by HomeAdvisor</p>
            <p>RTB Home Inspections - Excellent Customer Service</p>
            <div className="homeadvisor-award">
              <a
                href="https://www.homeadvisor.com/rated.RTBHomeInspections.52848582.html"
                target="_blank"
                rel="noopener noreferrer"
                className="award-link"
              >
                <img
                  src={HomeAdvisorAward}
                  alt="HomeAdvisor 2018 Winner"
                  className="award-image"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;