import Contact from "../models/Contact.js";
import { sendContactEmail } from "../utils/emailService.js";

// Helper function to format inspection request for email
const formatInspectionRequestEmail = (contact) => {
  let message = `INSPECTION REQUEST DETAILS\n\n`;
  message += `CONTACT INFORMATION:\n`;
  message += `Name: ${contact.firstName} ${contact.lastName}\n`;
  message += `Email: ${contact.email}\n`;
  message += `Phone: ${contact.phoneAreaCode ? contact.phoneAreaCode + "-" : ""}${contact.phoneNumber}\n\n`;
  
  if (contact.addressStreet) {
    message += `ADDRESS:\n`;
    message += `${contact.addressStreet}\n`;
    if (contact.addressStreet2) message += `${contact.addressStreet2}\n`;
    message += `${contact.addressCity}, ${contact.addressState} ${contact.addressZip}\n\n`;
  }
  
  message += `PROPERTY ADDRESS:\n`;
  message += `${contact.propertyAddressStreet}\n`;
  if (contact.propertyAddressStreet2) message += `${contact.propertyAddressStreet2}\n`;
  message += `${contact.propertyAddressCity}, ${contact.propertyAddressState} ${contact.propertyAddressZip}\n\n`;
  
  message += `PROPERTY DETAILS:\n`;
  message += `Type of Inspection: ${contact.inspectionType}\n`;
  message += `Property Type: ${contact.propertyType}\n`;
  message += `Square Footage: ${contact.squareFootage}\n`;
  message += `Foundation Type: ${contact.foundationType}\n`;
  message += `Main Fuel Source: ${contact.mainFuelSource}\n\n`;
  
  message += `DATE / TIME PREFERENCES:\n`;
  message += `Preferred Date Range: ${contact.preferredDateRange}\n`;
  message += `Time of Day: ${contact.timeOfDayPreference}\n\n`;
  
  if (contact.comments) {
    message += `COMMENTS:\n${contact.comments}\n`;
  }
  
  return message;
};

// @desc    Create a new contact request
// @route   POST /api/contact
// @access  Private
export const createContactRequest = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      phoneAreaCode,
      phoneNumber,
      email,
      addressStreet,
      addressStreet2,
      addressCity,
      addressState,
      addressZip,
      propertyAddressStreet,
      propertyAddressStreet2,
      propertyAddressCity,
      propertyAddressState,
      propertyAddressZip,
      inspectionType,
      propertyType,
      squareFootage,
      foundationType,
      mainFuelSource,
      preferredDateRange,
      timeOfDayPreference,
      comments,
    } = req.body;
    const userId = req.user.id;

    // Validation
    if (!firstName || !lastName || !email || !phoneNumber) {
      return res.status(400).json({
        success: false,
        message: "Please provide first name, last name, email, and phone number",
      });
    }

    if (!propertyAddressStreet || !propertyAddressCity || !propertyAddressState || !propertyAddressZip) {
      return res.status(400).json({
        success: false,
        message: "Please provide complete property address",
      });
    }

    if (!inspectionType || !propertyType || !squareFootage || !foundationType || !mainFuelSource) {
      return res.status(400).json({
        success: false,
        message: "Please provide all property details",
      });
    }

    if (!preferredDateRange || !timeOfDayPreference) {
      return res.status(400).json({
        success: false,
        message: "Please provide date and time preferences",
      });
    }

    // Create contact request
    const contact = await Contact.create({
      user: userId,
      firstName,
      lastName,
      phoneAreaCode: phoneAreaCode || "",
      phoneNumber,
      email,
      addressStreet: addressStreet || "",
      addressStreet2: addressStreet2 || "",
      addressCity: addressCity || "",
      addressState: addressState || "",
      addressZip: addressZip || "",
      propertyAddressStreet,
      propertyAddressStreet2: propertyAddressStreet2 || "",
      propertyAddressCity,
      propertyAddressState,
      propertyAddressZip,
      inspectionType,
      propertyType,
      squareFootage,
      foundationType,
      mainFuelSource,
      preferredDateRange,
      timeOfDayPreference,
      comments: comments || "",
    });

    // Format phone number for email
    const phone = phoneAreaCode ? `${phoneAreaCode}-${phoneNumber}` : phoneNumber;
    const name = `${firstName} ${lastName}`;

    // Send email
    const emailResult = await sendContactEmail({
      name,
      email,
      phone,
      message: formatInspectionRequestEmail(contact),
    });

    if (!emailResult.success) {
      console.error("Failed to send email:", emailResult.error);
      // Still return success since the request was saved to DB
      // You might want to handle this differently based on your needs
    }

    res.status(201).json({
      success: true,
      data: contact,
      emailSent: emailResult.success,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all contact requests (admin only)
// @route   GET /api/contact
// @access  Private/Admin
export const getAllContactRequests = async (req, res) => {
  try {
    const contacts = await Contact.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: contacts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update contact request status (admin only)
// @route   PUT /api/contact/:id
// @access  Private/Admin
export const updateContactRequest = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status || !["pending", "contacted", "completed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid status (pending, contacted, completed)",
      });
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate("user", "name email");

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact request not found",
      });
    }

    res.status(200).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete contact request (admin only)
// @route   DELETE /api/contact/:id
// @access  Private/Admin
export const deleteContactRequest = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact request not found",
      });
    }

    await contact.deleteOne();

    res.status(200).json({
      success: true,
      message: "Contact request deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

