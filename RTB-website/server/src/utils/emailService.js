import nodemailer from "nodemailer";

// Create reusable transporter
const createTransporter = () => {
  // Check if email credentials are configured
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
    console.warn("⚠️  Email credentials not configured. Emails will not be sent.");
    console.warn("   Please add EMAIL_USER and EMAIL_PASSWORD to your .env file");
    return null;
  }

  // For development, you can use Gmail or another SMTP service
  // You'll need to set these in your .env file
  return nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
};

// Send contact form email
export const sendContactEmail = async (contactData) => {
  try {
    const transporter = createTransporter();
    
    // If transporter is null, credentials are not configured
    if (!transporter) {
      console.log("Email not sent - credentials not configured. Contact request saved to database.");
      return { success: false, error: "Email credentials not configured" };
    }
    
    const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL || "antoniocascio06@gmail.com";

    const mailOptions = {
      from: `${contactData.name} <${process.env.EMAIL_USER}>`, // From the service account
      replyTo: contactData.email, // Reply goes to the user who submitted the form
      to: recipientEmail,
      subject: `New Inspection Request from ${contactData.name}`,
      html: `
        <h2>New Inspection Request</h2>
        <p><strong>Name:</strong> ${contactData.name}</p>
        <p><strong>Email:</strong> ${contactData.email}</p>
        ${contactData.phone ? `<p><strong>Phone:</strong> ${contactData.phone}</p>` : ""}
        <p><strong>Message:</strong></p>
        <p>${contactData.message.replace(/\n/g, "<br>")}</p>
        <hr>
        <p><small>This request was submitted through the RTB Home Inspections website.</small></p>
      `,
      text: `
New Inspection Request

Name: ${contactData.name}
Email: ${contactData.email}
${contactData.phone ? `Phone: ${contactData.phone}` : ""}

Message:
${contactData.message}

---
This request was submitted through the RTB Home Inspections website.
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error: error.message };
  }
};

