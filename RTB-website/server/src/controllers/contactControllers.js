import Contact from "../models/Contact.js";
import { sendContactEmail } from "../utils/emailService.js";

// @desc    Create a new contact request
// @route   POST /api/contact
// @access  Private
export const createContactRequest = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    const userId = req.user.id;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email, and message",
      });
    }

    // Create contact request
    const contact = await Contact.create({
      user: userId,
      name,
      email,
      phone: phone || "",
      message,
    });

    // Send email
    const emailResult = await sendContactEmail({
      name,
      email,
      phone,
      message,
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

