import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminGallery = () => {
  const { token } = useAuth();
  const [images, setImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingImage, setEditingImage] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({
    show: false,
    id: null,
    title: null,
  });
  const [formData, setFormData] = useState({
    title: "",
    imageUrl: "",
    category: "",
    description: "",
    order: 0,
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

  useEffect(() => {
    fetchGalleryData();
  }, []);

  const fetchGalleryData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/api/gallery`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setImages(data.data);
        setCategories(data.categories || []);
      }
    } catch (err) {
      setError("Failed to load gallery images");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const url = editingImage
        ? `${API_URL}/api/gallery/${editingImage._id}`
        : `${API_URL}/api/gallery`;
      const method = editingImage ? "PUT" : "POST";

      // Create FormData to support file upload
      const formDataToSend = new FormData();
      formDataToSend.append("title", formData.title);
      formDataToSend.append("category", formData.category);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("order", formData.order);

      // If file is selected, append it; otherwise append URL if provided
      if (imageFile) {
        formDataToSend.append("image", imageFile);
      } else if (formData.imageUrl) {
        formDataToSend.append("imageUrl", formData.imageUrl);
      }

      const response = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          // Don't set Content-Type - let browser set it with boundary for FormData
        },
        body: formDataToSend,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        await fetchGalleryData();
        setShowForm(false);
        setEditingImage(null);
        setFormData({
          title: "",
          imageUrl: "",
          category: "",
          description: "",
          order: 0,
        });
        setImageFile(null);
        setImagePreview(null);
      } else {
        setError(data.message || "Failed to save image");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    }
  };

  const handleEdit = (image) => {
    setEditingImage(image);
    setFormData({
      title: image.title,
      imageUrl: image.imageUrl,
      category: image.category,
      description: image.description || "",
      order: image.order || 0,
    });
    setImageFile(null);
    setImagePreview(null);
    setShowForm(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      // Clear URL input when file is selected
      setFormData({ ...formData, imageUrl: "" });
    }
  };

  const handleUrlChange = (e) => {
    setFormData({ ...formData, imageUrl: e.target.value });
    // Clear file when URL is entered
    if (e.target.value) {
      setImageFile(null);
      setImagePreview(null);
    }
  };

  const handleDeleteClick = (id, title) => {
    setDeleteConfirm({ show: true, id, title });
  };

  const handleDeleteConfirm = async () => {
    try {
      const response = await fetch(`${API_URL}/api/gallery/${deleteConfirm.id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        await fetchGalleryData();
        setDeleteConfirm({ show: false, id: null, title: null });
      } else {
        setError("Failed to delete image");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingImage(null);
    setFormData({
      title: "",
      imageUrl: "",
      category: "",
      description: "",
      order: 0,
    });
    setImageFile(null);
    setImagePreview(null);
  };

  const groupedImages = images.reduce((acc, image) => {
    if (!acc[image.category]) {
      acc[image.category] = [];
    }
    acc[image.category].push(image);
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading gallery...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <Link to="/admin/dashboard" style={{ color: "#667eea", textDecoration: "none", marginBottom: "10px", display: "inline-block" }}>
            ← Back to Dashboard
          </Link>
          <h1 style={{ marginTop: "10px" }}>Gallery Management</h1>
        </div>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingImage(null);
            setFormData({
              title: "",
              imageUrl: "",
              category: "",
              description: "",
              order: 0,
            });
            setImageFile(null);
            setImagePreview(null);
          }}
          className="btn btn-primary"
        >
          Add New Image
        </button>
      </div>

      {error && (
        <div className="error-banner" onClick={() => setError("")}>
          {error} (click to dismiss)
        </div>
      )}

      {showForm && (
        <div className="admin-form-container" style={{ background: "white", padding: "24px", borderRadius: "12px", marginBottom: "2rem", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
          <h2>{editingImage ? "Edit Image" : "Add New Image"}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Title *</label>
              <input
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                placeholder="Image title"
              />
            </div>

            <div className="form-group">
              <label htmlFor="imageFile">Upload Image *</label>
              <input
                type="file"
                id="imageFile"
                accept="image/*"
                onChange={handleFileChange}
                style={{ marginBottom: "10px" }}
              />
              {imagePreview && (
                <div style={{ marginBottom: "10px" }}>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    style={{ maxWidth: "300px", maxHeight: "200px", borderRadius: "8px", border: "1px solid #e0e0e0" }}
                  />
                </div>
              )}
              {editingImage && !imageFile && (
                <div style={{ marginBottom: "10px" }}>
                  <p style={{ fontSize: "0.9rem", color: "#666", marginBottom: "5px" }}>Current image:</p>
                  <img
                    src={editingImage.imageUrl.startsWith("http") ? editingImage.imageUrl : `${API_URL}${editingImage.imageUrl}`}
                    alt={editingImage.title}
                    style={{ maxWidth: "300px", maxHeight: "200px", borderRadius: "8px", border: "1px solid #e0e0e0" }}
                  />
                </div>
              )}
              <div style={{ marginTop: "10px", padding: "10px", background: "#f8f9fa", borderRadius: "6px" }}>
                <p style={{ margin: "0 0 5px 0", fontSize: "0.9rem", fontWeight: "500" }}>OR use Image URL:</p>
                <input
                  type="url"
                  id="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleUrlChange}
                  placeholder="https://example.com/image.jpg"
                  style={{ width: "100%" }}
                />
              </div>
              <small style={{ color: "#666", display: "block", marginTop: "5px" }}>
                Upload an image from your computer, or provide an image URL
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="category">Category/Page *</label>
              <input
                type="text"
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value.toLowerCase() })}
                required
                placeholder="e.g., thermal images, general, exterior"
                list="categories"
              />
              <datalist id="categories">
                {categories.map((cat) => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
              <small style={{ color: "#666", display: "block", marginTop: "5px" }}>
                Create a new category/page or use an existing one
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                placeholder="Optional description"
              />
            </div>

            <div className="form-group">
              <label htmlFor="order">Order</label>
              <input
                type="number"
                id="order"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                placeholder="0"
              />
              <small style={{ color: "#666", display: "block", marginTop: "5px" }}>
                Lower numbers appear first (default: 0)
              </small>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={!imageFile && !formData.imageUrl}
              >
                {editingImage ? "Update Image" : "Add Image"}
              </button>
              <button type="button" onClick={handleCancel} className="btn-cancel">
                Cancel
              </button>
            </div>
            {!imageFile && !formData.imageUrl && (
              <p style={{ color: "#dc3545", fontSize: "0.9rem", marginTop: "10px" }}>
                Please either upload an image file or provide an image URL
              </p>
            )}
          </form>
        </div>
      )}

      {Object.keys(groupedImages).length > 0 ? (
        Object.keys(groupedImages).map((category) => (
          <div key={category} className="gallery-category-section" style={{ background: "white", padding: "24px", borderRadius: "12px", marginBottom: "2rem", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <h2 style={{ marginTop: 0, marginBottom: "20px", textTransform: "capitalize" }}>
              {category}
            </h2>
            <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
              {groupedImages[category].map((image) => (
                <div key={image._id} style={{ position: "relative", border: "1px solid #e0e0e0", borderRadius: "8px", overflow: "hidden" }}>
                  <img
                    src={image.imageUrl.startsWith("http") ? image.imageUrl : `${API_URL}${image.imageUrl}`}
                    alt={image.title}
                    style={{ width: "100%", height: "200px", objectFit: "cover", display: "block" }}
                  />
                  <div style={{ padding: "10px" }}>
                    <h4 style={{ margin: "0 0 5px 0", fontSize: "14px" }}>{image.title}</h4>
                    {image.description && (
                      <p style={{ margin: "0 0 10px 0", fontSize: "12px", color: "#666" }}>
                        {image.description}
                      </p>
                    )}
                    <div style={{ display: "flex", gap: "5px" }}>
                      <button
                        onClick={() => handleEdit(image)}
                        className="complete-button"
                        style={{ fontSize: "12px", padding: "5px 10px" }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteClick(image._id, image.title)}
                        className="delete-button"
                        style={{ fontSize: "12px", padding: "5px 10px" }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      ) : (
        <div style={{ textAlign: "center", padding: "3rem", background: "white", borderRadius: "12px" }}>
          <p>No images in gallery. Add your first image to get started!</p>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm.show && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm({ show: false, id: null, title: null })}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Delete</h3>
            <p>
              Are you sure you want to delete this image?
              <br />
              <strong>{deleteConfirm.title}</strong>
            </p>
            <p style={{ color: "#dc3545", fontSize: "0.9rem", marginTop: "10px" }}>
              This action cannot be undone.
            </p>
            <div className="modal-buttons">
              <button
                onClick={() => setDeleteConfirm({ show: false, id: null, title: null })}
                className="btn-cancel"
              >
                Cancel
              </button>
              <button onClick={handleDeleteConfirm} className="btn-delete">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGallery;

