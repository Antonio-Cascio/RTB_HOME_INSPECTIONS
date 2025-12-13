import Gallery from "../models/Gallery.js";

// @desc    Get all gallery images (optionally filtered by category)
// @route   GET /api/gallery
// @access  Public
export const getGalleryImages = async (req, res) => {
  try {
    const { category } = req.query;
    let query = {};

    if (category) {
      query.category = category;
    }

    const images = await Gallery.find(query).sort({ category: 1, order: 1, createdAt: -1 });

    // Group by category
    const groupedImages = images.reduce((acc, image) => {
      if (!acc[image.category]) {
        acc[image.category] = [];
      }
      acc[image.category].push(image);
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      data: images,
      grouped: groupedImages,
      categories: Object.keys(groupedImages),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all categories
// @route   GET /api/gallery/categories
// @access  Public
export const getCategories = async (req, res) => {
  try {
    const categories = await Gallery.distinct("category");
    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create a new gallery image
// @route   POST /api/gallery
// @access  Private/Admin
export const createGalleryImage = async (req, res) => {
  try {
    const { title, category, description, order } = req.body;

    // Validation
    if (!title || !category) {
      return res.status(400).json({
        success: false,
        message: "Please provide title and category",
      });
    }

    // Determine imageUrl: use uploaded file path or provided URL
    let imageUrl;
    if (req.file) {
      // File was uploaded - use the file path
      imageUrl = `/uploads/gallery/${req.file.filename}`;
    } else if (req.body.imageUrl) {
      // URL was provided (from FormData)
      imageUrl = req.body.imageUrl;
    } else {
      return res.status(400).json({
        success: false,
        message: "Please provide either an image file or image URL",
      });
    }

    const image = await Gallery.create({
      title,
      imageUrl,
      category,
      description: description || "",
      order: order || 0,
    });

    res.status(201).json({
      success: true,
      data: image,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update a gallery image
// @route   PUT /api/gallery/:id
// @access  Private/Admin
export const updateGalleryImage = async (req, res) => {
  try {
    const updateData = {};
    
    // Only update fields that are provided
    if (req.body.title !== undefined) updateData.title = req.body.title;
    if (req.body.category !== undefined) updateData.category = req.body.category;
    if (req.body.description !== undefined) updateData.description = req.body.description;
    if (req.body.order !== undefined) updateData.order = parseInt(req.body.order) || 0;

    // If a new file was uploaded, use it; otherwise use provided URL if given
    if (req.file) {
      updateData.imageUrl = `/uploads/gallery/${req.file.filename}`;
    } else if (req.body.imageUrl) {
      updateData.imageUrl = req.body.imageUrl;
    }
    // If neither file nor URL provided, keep existing imageUrl (don't update it)

    const image = await Gallery.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!image) {
      return res.status(404).json({
        success: false,
        message: "Image not found",
      });
    }

    res.status(200).json({
      success: true,
      data: image,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete a gallery image
// @route   DELETE /api/gallery/:id
// @access  Private/Admin
export const deleteGalleryImage = async (req, res) => {
  try {
    const image = await Gallery.findById(req.params.id);

    if (!image) {
      return res.status(404).json({
        success: false,
        message: "Image not found",
      });
    }

    await image.deleteOne();

    res.status(200).json({
      success: true,
      message: "Image deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

