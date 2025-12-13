import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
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
  const [selectedContact, setSelectedContact] = useState(null);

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

  const handleCompleteRequest = async (contactId) => {
    try {
      const response = await fetch(`${API_URL}/api/contact/${contactId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: "completed" }),
      });

      if (response.ok) {
        // Refresh data
        await fetchDashboardData();
      } else {
        const data = await response.json();
        setError(data.message || "Failed to update request");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    }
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
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <Link to="/admin/gallery" className="btn btn-primary" style={{ textDecoration: "none", padding: "10px 20px" }}>
            Manage Gallery
          </Link>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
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

      <div className="contacts-section" style={{ marginTop: "2rem" }}>
        <h2>Inspection Requests</h2>
        <div className="contacts-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Property Address</th>
                <th>Inspection Type</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.length > 0 ? (
                contacts.map((contact) => {
                  const fullName = contact.firstName && contact.lastName 
                    ? `${contact.firstName} ${contact.lastName}` 
                    : contact.name || "N/A";
                  const phone = contact.phoneAreaCode && contact.phoneNumber
                    ? `${contact.phoneAreaCode}-${contact.phoneNumber}`
                    : contact.phoneNumber || contact.phone || "N/A";
                  const propertyAddress = contact.propertyAddressStreet
                    ? `${contact.propertyAddressStreet}, ${contact.propertyAddressCity || ""}, ${contact.propertyAddressState || ""}`
                    : "N/A";
                  
                  return (
                    <tr key={contact._id}>
                      <td>{fullName}</td>
                      <td>
                        <a href={`mailto:${contact.email}`}>{contact.email}</a>
                      </td>
                      <td>
                        {phone !== "N/A" ? (
                          <a href={`tel:${phone.replace(/-/g, "")}`}>{phone}</a>
                        ) : (
                          "N/A"
                        )}
                      </td>
                      <td style={{ maxWidth: "250px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {propertyAddress}
                      </td>
                      <td>{contact.inspectionType || "N/A"}</td>
                      <td>
                        <span className={`status-${contact.status}`}>
                          {contact.status}
                        </span>
                      </td>
                      <td>
                        {new Date(contact.createdAt).toLocaleDateString()}
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <button
                            onClick={() => setSelectedContact(contact)}
                            className="view-button"
                            style={{ background: "#3498db", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}
                          >
                            View
                          </button>
                          {contact.status !== "completed" && (
                            <button
                              onClick={() => handleCompleteRequest(contact._id)}
                              className="complete-button"
                              title="Mark as completed"
                            >
                              Complete
                            </button>
                          )}
                          <button
                            onClick={() =>
                              handleDeleteClick("contact", contact._id, fullName)
                            }
                            className="delete-button"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center" }}>
                    No inspection requests found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Contact Details Modal */}
      {selectedContact && (
        <div className="modal-overlay" onClick={() => setSelectedContact(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "700px", maxHeight: "90vh", overflowY: "auto" }}>
            <h3>Inspection Request Details</h3>
            <div style={{ marginTop: "20px" }}>
              <h4 style={{ marginBottom: "10px", color: "#2c3e50" }}>Contact Information</h4>
              <p><strong>Name:</strong> {selectedContact.firstName && selectedContact.lastName ? `${selectedContact.firstName} ${selectedContact.lastName}` : selectedContact.name || "N/A"}</p>
              <p><strong>Email:</strong> <a href={`mailto:${selectedContact.email}`}>{selectedContact.email}</a></p>
              <p><strong>Phone:</strong> {
                selectedContact.phoneAreaCode && selectedContact.phoneNumber
                  ? <a href={`tel:${selectedContact.phoneAreaCode}${selectedContact.phoneNumber}`}>{selectedContact.phoneAreaCode}-{selectedContact.phoneNumber}</a>
                  : selectedContact.phoneNumber || selectedContact.phone || "N/A"
              }</p>
              
              {(selectedContact.addressStreet || selectedContact.addressCity) && (
                <>
                  <h4 style={{ marginTop: "20px", marginBottom: "10px", color: "#2c3e50" }}>Address</h4>
                  <p>
                    {selectedContact.addressStreet && <>{selectedContact.addressStreet}<br /></>}
                    {selectedContact.addressStreet2 && <>{selectedContact.addressStreet2}<br /></>}
                    {selectedContact.addressCity && selectedContact.addressState && (
                      <>{selectedContact.addressCity}, {selectedContact.addressState} {selectedContact.addressZip || ""}</>
                    )}
                  </p>
                </>
              )}
              
              <h4 style={{ marginTop: "20px", marginBottom: "10px", color: "#2c3e50" }}>Property Address</h4>
              <p>
                {selectedContact.propertyAddressStreet && <>{selectedContact.propertyAddressStreet}<br /></>}
                {selectedContact.propertyAddressStreet2 && <>{selectedContact.propertyAddressStreet2}<br /></>}
                {selectedContact.propertyAddressCity && selectedContact.propertyAddressState && (
                  <>{selectedContact.propertyAddressCity}, {selectedContact.propertyAddressState} {selectedContact.propertyAddressZip || ""}</>
                )}
              </p>
              
              <h4 style={{ marginTop: "20px", marginBottom: "10px", color: "#2c3e50" }}>Property Details</h4>
              <p><strong>Type of Inspection:</strong> {selectedContact.inspectionType || "N/A"}</p>
              <p><strong>Property Type:</strong> {selectedContact.propertyType || "N/A"}</p>
              <p><strong>Square Footage:</strong> {selectedContact.squareFootage || "N/A"}</p>
              <p><strong>Foundation Type:</strong> {selectedContact.foundationType || "N/A"}</p>
              <p><strong>Main Fuel Source:</strong> {selectedContact.mainFuelSource || "N/A"}</p>
              
              <h4 style={{ marginTop: "20px", marginBottom: "10px", color: "#2c3e50" }}>Date / Time Preferences</h4>
              <p><strong>Preferred Date Range:</strong> {selectedContact.preferredDateRange || "N/A"}</p>
              <p><strong>Time of Day:</strong> {selectedContact.timeOfDayPreference || "N/A"}</p>
              
              {selectedContact.comments && (
                <>
                  <h4 style={{ marginTop: "20px", marginBottom: "10px", color: "#2c3e50" }}>Comments</h4>
                  <p style={{ whiteSpace: "pre-wrap" }}>{selectedContact.comments}</p>
                </>
              )}
              
              <p style={{ marginTop: "20px", fontSize: "0.9rem", color: "#666" }}>
                <strong>Submitted:</strong> {new Date(selectedContact.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="modal-buttons" style={{ marginTop: "20px" }}>
              <button
                onClick={() => setSelectedContact(null)}
                className="btn-cancel"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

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
