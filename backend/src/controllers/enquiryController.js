
const Enquiry = require("../models/Enquiry");

// Forward one enquiry to n8n
const forwardToN8n = async (enquiry) => {
  if (!process.env.N8N_WEBHOOK_URL) {
    return false;
  }

  await Enquiry.findByIdAndUpdate(enquiry._id, {
    $inc: { n8nAttempts: 1 },
    n8nLastAttempt: new Date(),
  });

  try {
    const n8nResponse = await fetch(
      process.env.N8N_WEBHOOK_URL,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: enquiry.name,
          mobileNumber: enquiry.mobileNumber,
          email: enquiry.email,
          company: enquiry.company,
          service: enquiry.service,
          message: enquiry.message,
          enquiryId: enquiry._id.toString(),
        }),
        signal: AbortSignal.timeout(10000),
      }
    );

    if (!n8nResponse.ok) {
      throw new Error(`n8n returned status ${n8nResponse.status}`);
    }

    await Enquiry.findByIdAndUpdate(enquiry._id, {
      n8nStatus: "Sent",
    });

    console.log("Enquiry forwarded to n8n:", enquiry._id);

    return true;

  } catch (error) {
    await Enquiry.findByIdAndUpdate(enquiry._id, {
      n8nStatus: "Pending",
    });

    console.error("n8n forwarding failed:", error.message);

    return false;
  }
};



// Create new enquiry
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

    // Validate input types
    if (
      typeof name !== "string" ||
      typeof mobileNumber !== "string" ||
      typeof email !== "string" ||
      typeof service !== "string" ||
      typeof message !== "string" ||
      (company !== undefined && typeof company !== "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry data.",
      });
    }

    // Clean input values
    const cleanName = name.trim();
    const cleanMobile = mobileNumber.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanCompany = company?.trim() || "";
    const cleanService = service.trim();
    const cleanMessage = message.trim();

    // Check required fields
    if (
      !cleanName ||
      !cleanMobile ||
      !cleanEmail ||
      !cleanService ||
      !cleanMessage
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    // Check maximum lengths
    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanCompany.length > 150 ||
      cleanService.length > 100 ||
      cleanMessage.length > 2000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields exceed the allowed length.",
      });
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Validate Indian mobile number
    const mobileRegex = /^[6-9]\d{9}$/;

    if (!mobileRegex.test(cleanMobile)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit Indian mobile number.",
      });
    }

    // Save enquiry to MongoDB first
    const enquiry = await Enquiry.create({
      name: cleanName,
      mobileNumber: cleanMobile,
      email: cleanEmail,
      company: cleanCompany,
      service: cleanService,
      message: cleanMessage,
    });

    // Forward to n8n
    if (process.env.N8N_WEBHOOK_URL) {
      await forwardToN8n(enquiry);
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



// Update admin enquiry status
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
  forwardToN8n,
};
