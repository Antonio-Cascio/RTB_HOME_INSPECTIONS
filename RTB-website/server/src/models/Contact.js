import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Contact Information
    firstName: {
      type: String,
      required: [true, "Please provide your first name"],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, "Please provide your last name"],
      trim: true,
    },
    phoneAreaCode: {
      type: String,
      trim: true,
    },
    phoneNumber: {
      type: String,
      required: [true, "Please provide your phone number"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Please provide your email"],
      trim: true,
      lowercase: true,
    },
    // Address
    addressStreet: {
      type: String,
      trim: true,
    },
    addressStreet2: {
      type: String,
      trim: true,
    },
    addressCity: {
      type: String,
      trim: true,
    },
    addressState: {
      type: String,
      trim: true,
    },
    addressZip: {
      type: String,
      trim: true,
    },
    // Property Address
    propertyAddressStreet: {
      type: String,
      required: [true, "Please provide property address"],
      trim: true,
    },
    propertyAddressStreet2: {
      type: String,
      trim: true,
    },
    propertyAddressCity: {
      type: String,
      required: [true, "Please provide property city"],
      trim: true,
    },
    propertyAddressState: {
      type: String,
      required: [true, "Please provide property state"],
      trim: true,
    },
    propertyAddressZip: {
      type: String,
      required: [true, "Please provide property zip code"],
      trim: true,
    },
    // Property Details
    inspectionType: {
      type: String,
      enum: ["Buyer Inspection", "Pre-listing inspection", "Commercial", "New Construction", "Other"],
      required: true,
    },
    propertyType: {
      type: String,
      enum: ["Single Family", "Multi Family", "Condo/Apartment", "Townhouse", "Other"],
      required: true,
    },
    squareFootage: {
      type: String,
      enum: ["0-1200", "1201-2400", "2401-5000", "5000 and above"],
      required: true,
    },
    foundationType: {
      type: String,
      enum: ["Basement", "Crawl space", "Slab"],
      required: true,
    },
    mainFuelSource: {
      type: String,
      enum: ["Oil", "Gas", "Propane", "Other"],
      required: true,
    },
    // Date / Time Preferences
    preferredDateRange: {
      type: String,
      enum: ["Rush (3-5 days)", "One week", "Two weeks", "One month", "No preference"],
      required: true,
    },
    timeOfDayPreference: {
      type: String,
      enum: ["Early morning", "Mid-morning", "Early afternoon", "Late afternoon", "No preference"],
      required: true,
    },
    comments: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "contacted", "completed"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

const Contact = mongoose.model("Contact", contactSchema);

export default Contact;

