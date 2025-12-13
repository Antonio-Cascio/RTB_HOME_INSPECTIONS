import { useState, useEffect } from "react";

function Gallery() {
  const [images, setImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

  useEffect(() => {
    fetchGalleryData();
  }, []);

  const fetchGalleryData = async () => {
    try {
      const response = await fetch(`${API_URL}/api/gallery`);
      const data = await response.json();
      if (data.success) {
        setImages(data.data);
        setCategories(data.categories || []);
      }
    } catch (error) {
      console.error("Error fetching gallery:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredImages =
    selectedCategory === "all"
      ? images
      : images.filter((img) => img.category === selectedCategory);

  if (loading) {
    return (
      <div className="gallery-page">
        <div className="container">
          <div style={{ textAlign: "center", padding: "2rem" }}>Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="gallery-page">
      <div className="container">
        <h1>Gallery</h1>
        <hr className="divider" />

        <p className="gallery-intro">
          View examples of our inspection work and thermal imaging results.
        </p>

        {categories.length > 0 && (
          <div className="gallery-filters" style={{ marginBottom: "2rem", display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
            <button
              onClick={() => setSelectedCategory("all")}
              className={selectedCategory === "all" ? "filter-btn active" : "filter-btn"}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "filter-btn active" : "filter-btn"}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        )}

        {filteredImages.length > 0 ? (
          <div className="gallery-grid">
            {filteredImages.map((image) => {
              // Handle both uploaded files (relative paths) and external URLs
              const imageSrc = image.imageUrl.startsWith("http") 
                ? image.imageUrl 
                : `${API_URL}${image.imageUrl}`;
              
              return (
              <div key={image._id} className="gallery-item">
                <img src={imageSrc} alt={image.title} />
                <div className="gallery-overlay">
                  <p>{image.title}</p>
                  {image.description && <p style={{ fontSize: "0.9rem", opacity: 0.9 }}>{image.description}</p>}
                </div>
              </div>
              );
            })}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "3rem" }}>
            <p>No images found{selectedCategory !== "all" ? ` in ${selectedCategory}` : ""}.</p>
            {selectedCategory !== "all" && (
              <button
                onClick={() => setSelectedCategory("all")}
                className="btn btn-primary"
                style={{ marginTop: "1rem" }}
              >
                View All Images
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Gallery;
