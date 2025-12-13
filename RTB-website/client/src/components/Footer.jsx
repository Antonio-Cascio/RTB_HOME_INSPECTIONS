const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>RTB Home Inspections</h3>
            <p>Professional home inspection services in New York</p>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Call or Text: <a href="tel:5162203977">516.220.3977</a></p>
            <p>
              Email: <a href="mailto:info@rtbhomeinspections.com">info@rtbhomeinspections.com</a>
            </p>
          </div>
          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a
                href="https://www.facebook.com/people/RTB-Home-inspections/100070015843947/?ref=embed_page"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Copyright {new Date().getFullYear()} RTB Home Inspections</p>
          <p>Website designed by <a href="https://antoniocascio.netlify.app" target="_blank" rel="noopener noreferrer">Antonio Cascio</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

