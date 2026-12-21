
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

    // Save enquiry to MongoDB first
    const enquiry = await Enquiry.create({
      name,
      mobileNumber,
      email,
      company,
      service,
      message,
    });

    // Forward enquiry to n8n (if configured)
    if (process.env.N8N_WEBHOOK_URL) {
      try {
        const n8nResponse = await fetch(
          process.env.N8N_WEBHOOK_URL,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name,
              mobileNumber,
              email,
              company,
              service,
              message,
              enquiryId: enquiry._id,
            }),
          }
        );

        if (!n8nResponse.ok) {
          console.error(
            "n8n returned status:",
            n8nResponse.status
          );
        }
      } catch (error) {
        console.error(
          "n8n forwarding failed:",
          error.message
        );
      }
    }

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


const updateEnquiryStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["New", "Contacted", "Quoted", "Closed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry status.",
      });
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Enquiry status updated successfully.",
      enquiry,
    });

  } catch (error) {
    console.error("Status update error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update enquiry status.",
    });
  }
};


module.exports = {
  createEnquiry,
  updateEnquiryStatus,
};
