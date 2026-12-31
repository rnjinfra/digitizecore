const express = require("express");
const router = express.Router();

const protectAdmin = require("../middleware/authMiddleware");

const {
  createQuotation,
  getQuotations,
  getQuotationById,
  updateQuotation,
  updateQuotationStatus,
  deleteQuotation,
} = require("../controllers/quotationController");

// All quotation routes require admin authentication
router.use(protectAdmin);

// Create quotation
router.post("/", createQuotation);

// Get all quotations
router.get("/", getQuotations);

// Get quotation by ID
router.get("/:id", getQuotationById);

router.put("/:id", updateQuotation);

// Update quotation status
router.patch("/:id/status", updateQuotationStatus);

// Delete quotation
router.delete("/:id", deleteQuotation);

module.exports = router;