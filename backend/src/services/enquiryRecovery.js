
const Enquiry = require("../models/Enquiry");
const { forwardToN8n } = require("../controllers/enquiryController");

let isRunning = false;

const recoverPendingEnquiries = async () => {
  if (isRunning || !process.env.N8N_WEBHOOK_URL) {
    return;
  }

  isRunning = true;

  try {
    const pendingEnquiries = await Enquiry.find({
      n8nStatus: "Pending",
    })
      .sort({ createdAt: 1 })
      .limit(10);

    if (pendingEnquiries.length > 0) {
      console.log(
        `Recovering ${pendingEnquiries.length} pending enquiries...`
      );
    }

    for (const enquiry of pendingEnquiries) {
      await forwardToN8n(enquiry);
    }

  } catch (error) {
    console.error("Enquiry recovery error:", error.message);

  } finally {
    isRunning = false;
  }
};

module.exports = recoverPendingEnquiries;
