import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
  const { user, logout, token } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState({
    show: false,
    type: null, // 'user', 'review', or 'contact'
    id: null,
    name: null,
  });

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, reviewsRes, contactsRes] = await Promise.all([
        fetch(`${API_URL}/api/admin/dashboard`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
        fetch(`${API_URL}/api/admin/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
        fetch(`${API_URL}/api/reviews/all`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
        fetch(`${API_URL}/api/contact`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
      ]);

      if (statsRes.ok && usersRes.ok && reviewsRes.ok && contactsRes.ok) {
        const statsData = await statsRes.json();
        const usersData = await usersRes.json();
        const reviewsData = await reviewsRes.json();
        const contactsData = await contactsRes.json();
        setStats(statsData.data);
        setUsers(usersData.data);
        setReviews(reviewsData.data);
        setContacts(contactsData.data);
      } else {
        setError("Failed to load dashboard data");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (type, id, name) => {
    setDeleteConfirm({
      show: true,
      type,
      id,
      name,
    });
  };

  const handleDeleteConfirm = async () => {
    try {
      let url;
      if (deleteConfirm.type === "user") {
        url = `${API_URL}/api/admin/users/${deleteConfirm.id}`;
      } else if (deleteConfirm.type === "review") {
        url = `${API_URL}/api/reviews/${deleteConfirm.id}`;
      } else if (deleteConfirm.type === "contact") {
        url = `${API_URL}/api/contact/${deleteConfirm.id}`;
      }

      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        // Refresh data
        await fetchDashboardData();
        setDeleteConfirm({ show: false, type: null, id: null, name: null });
      } else {
        const data = await response.json();
        setError(data.message || "Failed to delete");
        setDeleteConfirm({ show: false, type: null, id: null, name: null });
      }
    } catch (err) {
      setError("Network error. Please try again.");
      setDeleteConfirm({ show: false, type: null, id: null, name: null });
    }
  };

  const handleDeleteCancel = () => {
    setDeleteConfirm({ show: false, type: null, id: null, name: null });
  };

  const handleLogout = () => {
    logout();
    window.location.href = "/admin/login";
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome back, {user?.name}</p>
        </div>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </header>

      {error && (
        <div className="error-banner" onClick={() => setError("")}>
          {error} (click to dismiss)
        </div>
      )}

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p className="stat-number">{stats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Admins</h3>
            <p className="stat-number">{stats.totalAdmins}</p>
          </div>
          <div className="stat-card">
            <h3>Regular Users</h3>
            <p className="stat-number">{stats.totalRegularUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Total Reviews</h3>
            <p className="stat-number">{reviews.length}</p>
          </div>
          <div className="stat-card">
            <h3>Inspection Requests</h3>
            <p className="stat-number">{contacts.length}</p>
          </div>
        </div>
      )}

      <div className="users-section">
        <h2>All Users</h2>
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((u) => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`role-badge ${u.role}`}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <button
                        onClick={() => handleDeleteClick("user", u._id, u.name)}
                        className="delete-button"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="reviews-section" style={{ marginTop: "2rem" }}>
        <h2>All Reviews</h2>
        <div className="reviews-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Date</th>
                <th>Approved</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <tr key={review._id}>
                    <td>{review.name}</td>
                    <td>
                      <span style={{ color: "#ffc107", fontSize: "1.2rem" }}>
                        {"★".repeat(review.rating)}
                      </span>
                    </td>
                    <td style={{ maxWidth: "300px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {review.comment}
                    </td>
                    <td>
                      {new Date(review.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <span className={review.approved ? "status-approved" : "status-pending"}>
                        {review.approved ? "✓ Approved" : "Pending"}
                      </span>
                    </td>
                    <td>
                      <button
                        onClick={() =>
                          handleDeleteClick("review", review._id, review.name)
                        }
                        className="delete-button"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No reviews found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm.show && (
        <div className="modal-overlay" onClick={handleDeleteCancel}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Delete</h3>
            <p>
              Are you sure you want to delete this {deleteConfirm.type === "contact" ? "inspection request" : deleteConfirm.type}?
              <br />
              <strong>{deleteConfirm.name}</strong>
            </p>
            <p style={{ color: "#dc3545", fontSize: "0.9rem", marginTop: "10px" }}>
              This action cannot be undone.
            </p>
            <div className="modal-buttons">
              <button
                onClick={handleDeleteCancel}
                className="btn-cancel"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="btn-delete"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
