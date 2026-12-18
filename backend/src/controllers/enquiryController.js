const Enquiry = require("../models/Enquiry");

const createEnquiry = async (req, res) => {
  try {
    const {
      name,
      mobileNumber,
      email,
      company,
      service,
      message,
    } = req.body;

    // Check required fields
    if (!name || !mobileNumber || !email || !service || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    // Validate Indian mobile number
    const mobileRegex = /^[6-9]\d{9}$/;

    if (!mobileRegex.test(mobileNumber)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit Indian mobile number.",
      });
    }

    // Save enquiry
    const enquiry = await Enquiry.create({
      name,
      mobileNumber,
      email,
      company,
      service,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Your enquiry has been submitted successfully!",
      enquiryId: enquiry._id,
    });

  } catch (error) {
    console.error("Enquiry submission error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to submit your enquiry. Please try again.",
    });
  }
};

module.exports = { createEnquiry };