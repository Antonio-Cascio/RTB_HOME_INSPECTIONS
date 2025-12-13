import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Contact() {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: user?.name?.split(" ")[0] || "",
    lastName: user?.name?.split(" ").slice(1).join(" ") || "",
    phoneAreaCode: "",
    phoneNumber: "",
    email: user?.email || "",
    addressStreet: "",
    addressStreet2: "",
    addressCity: "",
    addressState: "",
    addressZip: "",
    propertyAddressStreet: "",
    propertyAddressStreet2: "",
    propertyAddressCity: "",
    propertyAddressState: "",
    propertyAddressZip: "",
    inspectionType: "",
    propertyType: "",
    squareFootage: "",
    foundationType: "",
    mainFuelSource: "",
    preferredDateRange: "",
    timeOfDayPreference: "",
    comments: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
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
        // Reset form
        setFormData({
          firstName: user?.name?.split(" ")[0] || "",
          lastName: user?.name?.split(" ").slice(1).join(" ") || "",
          phoneAreaCode: "",
          phoneNumber: "",
          email: user?.email || "",
          addressStreet: "",
          addressStreet2: "",
          addressCity: "",
          addressState: "",
          addressZip: "",
          propertyAddressStreet: "",
          propertyAddressStreet2: "",
          propertyAddressCity: "",
          propertyAddressState: "",
          propertyAddressZip: "",
          inspectionType: "",
          propertyType: "",
          squareFootage: "",
          foundationType: "",
          mainFuelSource: "",
          preferredDateRange: "",
          timeOfDayPreference: "",
          comments: "",
        });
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
                href="https://www.facebook.com/people/RTB-Home-inspections/100070015843947/?ref=embed_page"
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
                
                <h3 style={{ marginTop: "20px", marginBottom: "15px", color: "#2c3e50" }}>Inspection Request Contact Form</h3>
                
                <div className="form-group">
                  <label htmlFor="firstName">First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "15px" }}>
                  <div className="form-group">
                    <label htmlFor="phoneAreaCode">Area Code</label>
                    <input
                      type="text"
                      id="phoneAreaCode"
                      name="phoneAreaCode"
                      value={formData.phoneAreaCode}
                      onChange={handleChange}
                      placeholder="516"
                      maxLength={3}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phoneNumber">Phone Number *</label>
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      required
                      placeholder="220-3977"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">E-mail *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <h3 style={{ marginTop: "30px", marginBottom: "15px", color: "#2c3e50" }}>Address</h3>
                
                <div className="form-group">
                  <label htmlFor="addressStreet">Street Address</label>
                  <input
                    type="text"
                    id="addressStreet"
                    name="addressStreet"
                    value={formData.addressStreet}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="addressStreet2">Street Address Line 2</label>
                  <input
                    type="text"
                    id="addressStreet2"
                    name="addressStreet2"
                    value={formData.addressStreet2}
                    onChange={handleChange}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "15px" }}>
                  <div className="form-group">
                    <label htmlFor="addressCity">City</label>
                    <input
                      type="text"
                      id="addressCity"
                      name="addressCity"
                      value={formData.addressCity}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="addressState">State / Province</label>
                    <input
                      type="text"
                      id="addressState"
                      name="addressState"
                      value={formData.addressState}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="addressZip">Postal / Zip Code</label>
                    <input
                      type="text"
                      id="addressZip"
                      name="addressZip"
                      value={formData.addressZip}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <h3 style={{ marginTop: "30px", marginBottom: "15px", color: "#2c3e50" }}>Property Address</h3>
                
                <div className="form-group">
                  <label htmlFor="propertyAddressStreet">Address *</label>
                  <input
                    type="text"
                    id="propertyAddressStreet"
                    name="propertyAddressStreet"
                    value={formData.propertyAddressStreet}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="propertyAddressStreet2">Street Address Line 2</label>
                  <input
                    type="text"
                    id="propertyAddressStreet2"
                    name="propertyAddressStreet2"
                    value={formData.propertyAddressStreet2}
                    onChange={handleChange}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "15px" }}>
                  <div className="form-group">
                    <label htmlFor="propertyAddressCity">City *</label>
                    <input
                      type="text"
                      id="propertyAddressCity"
                      name="propertyAddressCity"
                      value={formData.propertyAddressCity}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="propertyAddressState">State / Province *</label>
                    <input
                      type="text"
                      id="propertyAddressState"
                      name="propertyAddressState"
                      value={formData.propertyAddressState}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="propertyAddressZip">Postal / Zip Code *</label>
                    <input
                      type="text"
                      id="propertyAddressZip"
                      name="propertyAddressZip"
                      value={formData.propertyAddressZip}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <h3 style={{ marginTop: "30px", marginBottom: "15px", color: "#2c3e50" }}>Property Details</h3>
                
                <div className="form-group">
                  <label htmlFor="inspectionType">Type of inspection *</label>
                  <select
                    id="inspectionType"
                    name="inspectionType"
                    value={formData.inspectionType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Please Select</option>
                    <option value="Buyer Inspection">Buyer Inspection</option>
                    <option value="Pre-listing inspection">Pre-listing inspection</option>
                    <option value="Commercial">Commercial</option>
                    <option value="New Construction">New Construction</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="propertyType">Property type *</label>
                  <select
                    id="propertyType"
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Please Select</option>
                    <option value="Single Family">Single Family</option>
                    <option value="Multi Family">Multi Family</option>
                    <option value="Condo/Apartment">Condo/Apartment</option>
                    <option value="Townhouse">Townhouse</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="squareFootage">Square footage *</label>
                  <select
                    id="squareFootage"
                    name="squareFootage"
                    value={formData.squareFootage}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Please Select</option>
                    <option value="0-1200">0-1200</option>
                    <option value="1201-2400">1201-2400</option>
                    <option value="2401-5000">2401-5000</option>
                    <option value="5000 and above">5000 and above</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="foundationType">Foundation Type *</label>
                  <select
                    id="foundationType"
                    name="foundationType"
                    value={formData.foundationType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Please Select</option>
                    <option value="Basement">Basement</option>
                    <option value="Crawl space">Crawl space</option>
                    <option value="Slab">Slab</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="mainFuelSource">Main fuel source *</label>
                  <select
                    id="mainFuelSource"
                    name="mainFuelSource"
                    value={formData.mainFuelSource}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Please Select</option>
                    <option value="Oil">Oil</option>
                    <option value="Gas">Gas</option>
                    <option value="Propane">Propane</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <h3 style={{ marginTop: "30px", marginBottom: "15px", color: "#2c3e50" }}>Date / Time Preferences</h3>
                
                <div className="form-group">
                  <label htmlFor="preferredDateRange">Preferred inspection Date Range *</label>
                  <select
                    id="preferredDateRange"
                    name="preferredDateRange"
                    value={formData.preferredDateRange}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Please Select</option>
                    <option value="Rush (3-5 days)">Rush (3-5 days)</option>
                    <option value="One week">One week</option>
                    <option value="Two weeks">Two weeks</option>
                    <option value="One month">One month</option>
                    <option value="No preference">No preference</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="timeOfDayPreference">Inspection Time of Day Preference *</label>
                  <select
                    id="timeOfDayPreference"
                    name="timeOfDayPreference"
                    value={formData.timeOfDayPreference}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Please Select</option>
                    <option value="Early morning">Early morning</option>
                    <option value="Mid-morning">Mid-morning</option>
                    <option value="Early afternoon">Early afternoon</option>
                    <option value="Late afternoon">Late afternoon</option>
                    <option value="No preference">No preference</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="comments">Comments</label>
                  <textarea
                    id="comments"
                    name="comments"
                    rows="5"
                    value={formData.comments}
                    onChange={handleChange}
                    placeholder="Any additional information..."
                  ></textarea>
                </div>

                <button type="submit" className="submit-button" disabled={loading}>
                  {loading ? "Submitting..." : "Submit"}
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
