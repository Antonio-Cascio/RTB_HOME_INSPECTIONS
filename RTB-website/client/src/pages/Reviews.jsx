import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Reviews() {
  const { user, token } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    rating: 5,
    comment: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch(`${API_URL}/api/reviews`);
      const data = await response.json();
      if (data.success) {
        setReviews(data.data);
      }
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!user) {
      setError("Please login to submit a review");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          name: user.name, // Use logged-in user's name
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(
          "Review submitted successfully! It will be visible immediately."
        );
        setFormData({ rating: 5, comment: "" });
        setShowForm(false);
        // Refresh reviews
        fetchReviews();
      } else if (response.status === 401) {
        setError("Your session has expired. Please log in again.");
        // Don't redirect - let user stay on page and see the error
      } else {
        setError(data.message || "Failed to submit review");
      }
    } catch (error) {
      console.error("Error submitting review:", error);
      setError("Network error. Please try again.");
    }
  };

  const calculateAverageRating = () => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  if (loading) {
    return (
      <div className="reviews-page">
        <div className="container">
          <div style={{ textAlign: "center", padding: "2rem" }}>Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="reviews-page">
      <div className="container">
        <h1>Customer Reviews</h1>
        <hr className="divider" />

        <div className="reviews-header">
          <p className="reviews-intro">
            See what our customers are saying about RTB Home Inspections
          </p>
          <div className="rating-summary">
            <div className="average-rating">
              <span className="rating-number">
                {calculateAverageRating()}
              </span>
              <div className="stars">
                {"★".repeat(5)}
              </div>
              <p>Based on {reviews.length} customer reviews</p>
            </div>
          </div>
        </div>

        {user && !showForm && (
          <div className="reviews-cta" style={{ marginBottom: "2rem" }}>
            <button
              onClick={() => setShowForm(true)}
              className="btn btn-primary"
            >
              Write a Review
            </button>
          </div>
        )}

        {user && showForm && (
          <div className="review-form-container" style={{ marginBottom: "2rem" }}>
            <h2>Write a Review</h2>
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Reviewing as: <strong>{user.name}</strong></label>
              </div>
              <div className="form-group">
                <label htmlFor="rating">Rating</label>
                <select
                  id="rating"
                  value={formData.rating}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      rating: parseInt(e.target.value),
                    })
                  }
                  required
                >
                  <option value={1}>1 Star</option>
                  <option value={2}>2 Stars</option>
                  <option value={3}>3 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={5}>5 Stars</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="comment">Your Review</label>
                <textarea
                  id="comment"
                  value={formData.comment}
                  onChange={(e) =>
                    setFormData({ ...formData, comment: e.target.value })
                  }
                  required
                  placeholder="Share your experience..."
                  rows={5}
                />
              </div>
              <div style={{ display: "flex", gap: "1rem" }}>
                <button type="submit" className="btn btn-primary">
                  Submit Review
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setError("");
                    setSuccess("");
                  }}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {!user && (
          <div className="reviews-cta" style={{ marginBottom: "2rem" }}>
            <h2>Share Your Experience</h2>
            <p>Had a great experience with RTB Home Inspections?</p>
            <Link to="/login" className="btn btn-primary">
              Login to Leave a Review
            </Link>
          </div>
        )}

        <div className="reviews-grid">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <div key={review._id} className="review-card">
                <div className="review-header">
                  <div className="reviewer-name">{review.name}</div>
                  <div className="review-date">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="review-rating">
                  {"★".repeat(review.rating)}
                </div>
                <p className="review-comment">{review.comment}</p>
              </div>
            ))
          ) : (
            <div style={{ textAlign: "center", padding: "2rem" }}>
              <p>No reviews yet. Be the first to leave a review!</p>
            </div>
          )}
        </div>

        <div className="certifications">
          <h2>Certifications & Awards</h2>
          <div className="cert-grid">
            <a
              href="https://www.homeadvisor.com/rated.RTBHomeInspections.52848582.html"
              target="_blank"
              rel="noopener noreferrer"
              className="cert-item cert-link"
            >
              <h3>HomeAdvisor</h3>
              <p>Screened & Approved</p>
            </a>
            <a
              href="https://www.homeadvisor.com/rated.RTBHomeInspections.52848582.html"
              target="_blank"
              rel="noopener noreferrer"
              className="cert-item cert-link"
            >
              <h3>Best of Award</h3>
              <p>Award Winner</p>
            </a>
            <a
              href="https://www.homeadvisor.com/rated.RTBHomeInspections.52848582.html"
              target="_blank"
              rel="noopener noreferrer"
              className="cert-item cert-link"
            >
              <h3>Top Rated</h3>
              <p>Business by HomeAdvisor</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reviews;
