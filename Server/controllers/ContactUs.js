const { contactUsEmail } = require("../mail/templates/contactFormRes")
const mailSender = require("../utils/mailSender")

// Basic HTML entity escaping to prevent XSS in email templates
function escapeHtml(str) {
  if (typeof str !== "string") return str
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

exports.contactUsController = async (req, res) => {
  const { email, firstname, lastname, message, phoneNo, countrycode } = req.body
  try {
    const ownerEmail = process.env.CONTACT_US_EMAIL || process.env.MAIL_USER

    await mailSender(
      email,
      "We received your message",
      contactUsEmail(email, firstname, lastname, message, phoneNo, countrycode)
    )

    // Escape user input before embedding in HTML email
    const safeFirstname = escapeHtml(firstname)
    const safeLastname = escapeHtml(lastname)
    const safeEmail = escapeHtml(email)
    const safeCountrycode = escapeHtml(countrycode)
    const safePhoneNo = escapeHtml(phoneNo)
    const safeMessage = escapeHtml(message)

    await mailSender(
      ownerEmail,
      "New contact form submission",
      `
        <h2>New contact form submission</h2>
        <p><strong>Name:</strong> ${safeFirstname} ${safeLastname}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Phone:</strong> ${safeCountrycode} ${safePhoneNo}</p>
        <p><strong>Message:</strong> ${safeMessage}</p>
      `
    )

    return res.json({
      success: true,
      message: "Email sent successfully",
    })
  } catch (error) {
    console.error(error)
    console.error(error.message)
    return res.json({
      success: false,
      message: "Something went wrong...",
    })
  }
}
