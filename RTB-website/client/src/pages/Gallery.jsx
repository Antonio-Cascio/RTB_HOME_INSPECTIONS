function Gallery() {
  // Placeholder for gallery images
  // You can replace this with actual images later
  const placeholderImages = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    title: `Inspection Image ${i + 1}`,
    url: `https://via.placeholder.com/400x300?text=Inspection+${i + 1}`,
  }));

  return (
    <div className="gallery-page">
      <div className="container">
        <h1>Gallery</h1>
        <hr className="divider" />

        <p className="gallery-intro">
          View examples of our inspection work and thermal imaging results.
        </p>

        <div className="gallery-grid">
          {placeholderImages.map((image) => (
            <div key={image.id} className="gallery-item">
              <img src={image.url} alt={image.title} />
              <div className="gallery-overlay">
                <p>{image.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery-note">
          <p>
            <strong>Note:</strong> Replace placeholder images with actual
            inspection photos. You can add more images by updating the
            placeholderImages array in Gallery.jsx
          </p>
        </div>
      </div>
    </div>
  );
}

export default Gallery;
