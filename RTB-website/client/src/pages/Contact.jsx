import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Contact() {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      setError("Please log in to submit a request");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
        setFormData({ name: user.name, email: user.email, phone: "", message: "" });
        setTimeout(() => {
          setSubmitted(false);
        }, 5000);
      } else {
        setError(data.message || "Failed to submit request. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="container">
        <h1>Contact Us</h1>
        <hr className="divider" />

        <div className="contact-wrapper">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p>
              Ready to schedule an inspection or have questions? We're here to
              help!
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <h3>Call or Text</h3>
                <p>
                  <a href="tel:5162203977">516.220.3977</a>
                </p>
              </div>

              <div className="contact-item">
                <h3>Email</h3>
                <p>
                  <a href="mailto:info@rtbhomeinspections.com">
                    info@rtbhomeinspections.com
                  </a>
                </p>
              </div>

              <div className="contact-item">
                <h3>Website</h3>
                <p>
                  <a href="http://www.rtbhomeinspections.com">
                    www.rtbhomeinspections.com
                  </a>
                </p>
              </div>
            </div>

            <div className="social-section">
              <h3>Follow Us</h3>
              <a
                href="https://www.facebook.com/rtbhomeinspections"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                Facebook
              </a>
            </div>
          </div>

          <div className="contact-form-section">
            <h2>Request an Inspection</h2>
            {!user ? (
              <div className="login-prompt" style={{ padding: "20px", background: "#f8f9fa", borderRadius: "8px", textAlign: "center" }}>
                <p>Please log in to submit an inspection request.</p>
                <Link to="/login" className="btn btn-primary" style={{ marginTop: "15px", display: "inline-block" }}>
                  Login
                </Link>
              </div>
            ) : submitted ? (
              <div className="success-message">
                Thank you! We'll be in touch soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                {error && <div className="error-message" style={{ marginBottom: "15px" }}>{error}</div>}
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-button" disabled={loading}>
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
