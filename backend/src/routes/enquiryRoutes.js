
const express = require("express");
const router = express.Router();

const {
  createEnquiry,
  updateEnquiryStatus,
} = require("../controllers/enquiryController");

const protectAdmin = require("../middleware/authMiddleware");
const Enquiry = require("../models/Enquiry");

// Public route: submit an enquiry
router.post("/", createEnquiry);

// Protected route: view all enquiries
router.get("/", protectAdmin, async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: enquiries.length,
      enquiries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch enquiries.",
    });
  }
});

// Protected route: update enquiry status
router.patch("/:id/status", protectAdmin, updateEnquiryStatus);

// Protected route: delete an enquiry
router.delete("/:id", protectAdmin, async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully.",
      enquiryId: enquiry._id,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to delete enquiry.",
    });
  }
});

module.exports = router;
