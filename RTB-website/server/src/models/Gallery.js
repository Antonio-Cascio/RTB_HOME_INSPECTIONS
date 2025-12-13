import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide an image title"],
      trim: true,
    },
    imageUrl: {
      type: String,
      required: [true, "Please provide an image URL"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Please provide a category"],
      trim: true,
      default: "general",
    },
    description: {
      type: String,
      trim: true,
    },
    order: {
      type: Number,
      default: 0, // For sorting images within a category
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries by category
gallerySchema.index({ category: 1, order: 1 });

const Gallery = mongoose.model("Gallery", gallerySchema);

export default Gallery;

