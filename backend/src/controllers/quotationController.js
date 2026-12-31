const Quotation = require("../models/Quotation");

const roundAmount = (value) =>
  Math.round((Number(value) + Number.EPSILON) * 100) / 100;

// Generate a unique quotation number
const generateQuotationNumber = async () => {
  const year = new Date().getFullYear();
  const prefix = `DC-${year}-`;

  const latestQuotation = await Quotation.findOne({
    quotationNumber: { $regex: `^${prefix}` },
  }).sort({ createdAt: -1 });

  let nextNumber = 1;

  if (latestQuotation) {
    const lastNumber = Number(
      latestQuotation.quotationNumber.split("-").pop()
    );

    nextNumber = lastNumber + 1;
  }

  return `${prefix}${String(nextNumber).padStart(4, "0")}`;
};

// Create quotation
const createQuotation = async (req, res) => {
  try {
    const {
      clientName,
      companyName,
      email,
      mobileNumber,
      clientAddress,
      projectTitle,
      projectDescription,
      items,
      discountPercent = 0,
      taxPercent = 0,
      validUntil,
      notes,
    } = req.body;

    if (
      !clientName ||
      !email ||
      !mobileNumber ||
      !projectTitle ||
      !Array.isArray(items) ||
      items.length === 0 ||
      !validUntil
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required quotation details.",
      });
    }

    if (!/^[6-9]\d{9}$/.test(String(mobileNumber))) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid Indian mobile number.",
      });
    }

    const discount = Number(discountPercent);
    const tax = Number(taxPercent);

    if (
      !Number.isFinite(discount) ||
      discount < 0 ||
      discount > 100 ||
      !Number.isFinite(tax) ||
      tax < 0 ||
      tax > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid discount or tax percentage.",
      });
    }

    // Calculate item amounts on the server
    const validatedItems = [];

    for (const item of items) {
      const description = String(item.description || "").trim();
      const quantity = Number(item.quantity);
      const unitPrice = Number(item.unitPrice);

      if (
        !description ||
        !Number.isFinite(quantity) ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        !Number.isFinite(unitPrice) ||
        unitPrice < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "One or more quotation items are invalid.",
        });
      }

      validatedItems.push({
        description,
        quantity,
        unitPrice: roundAmount(unitPrice),
        amount: roundAmount(quantity * unitPrice),
      });
    }

    const subtotal = roundAmount(
      validatedItems.reduce((sum, item) => sum + item.amount, 0)
    );

    const discountAmount = roundAmount(subtotal * (discount / 100));
    const taxableAmount = roundAmount(subtotal - discountAmount);
    const taxAmount = roundAmount(taxableAmount * (tax / 100));
    const totalAmount = roundAmount(taxableAmount + taxAmount);

    const paymentTerms = [
      {
        label: "Advance Payment",
        percentage: 40,
        amount: roundAmount(totalAmount * 0.4),
      },
      {
        label: "Development Milestone",
        percentage: 40,
        amount: roundAmount(totalAmount * 0.4),
      },
      {
        label: "Before Final Handover",
        percentage: 20,
        amount: roundAmount(
          totalAmount -
            roundAmount(totalAmount * 0.4) -
            roundAmount(totalAmount * 0.4)
        ),
      },
    ];

    const parsedValidUntil = new Date(validUntil);

    if (
      Number.isNaN(parsedValidUntil.getTime()) ||
      parsedValidUntil <= new Date()
    ) {
      return res.status(400).json({
        success: false,
        message: "Quotation validity date must be in the future.",
      });
    }

    const quotationNumber = await generateQuotationNumber();

    const quotation = await Quotation.create({
      quotationNumber,
      clientName,
      companyName,
      email,
      mobileNumber,
      clientAddress,
      projectTitle,
      projectDescription,
      items: validatedItems,
      subtotal,
      discountPercent: discount,
      discountAmount,
      taxPercent: tax,
      taxAmount,
      totalAmount,
      paymentTerms,
      validUntil: parsedValidUntil,
      notes,
    });

    return res.status(201).json({
      success: true,
      message: "Quotation created successfully.",
      quotation,
    });
  } catch (error) {
    console.error("Create quotation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create quotation.",
    });
  }
};

// Get all quotations
const getQuotations = async (req, res) => {
  try {
    const quotations = await Quotation.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: quotations.length,
      quotations,
    });
  } catch (error) {
    console.error("Fetch quotations error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch quotations.",
    });
  }
};

// Get a single quotation
const getQuotationById = async (req, res) => {
  try {
    const quotation = await Quotation.findById(req.params.id);

    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found.",
      });
    }

    return res.status(200).json({
      success: true,
      quotation,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid quotation ID.",
    });
  }
};

// Update quotation details
const updateQuotation = async (req, res) => {
  try {
    const {
      clientName,
      companyName,
      email,
      mobileNumber,
      clientAddress,
      projectTitle,
      projectDescription,
      items,
      discountPercent = 0,
      taxPercent = 0,
      validUntil,
      notes,
    } = req.body;

    if (
      !clientName ||
      !email ||
      !mobileNumber ||
      !projectTitle ||
      !Array.isArray(items) ||
      items.length === 0 ||
      !validUntil
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required quotation details.",
      });
    }

    if (!/^[6-9]\d{9}$/.test(String(mobileNumber))) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid Indian mobile number.",
      });
    }

    const discount = Number(discountPercent);
    const tax = Number(taxPercent);

    if (
      !Number.isFinite(discount) ||
      discount < 0 ||
      discount > 100 ||
      !Number.isFinite(tax) ||
      tax < 0 ||
      tax > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid discount or tax percentage.",
      });
    }

    const validatedItems = [];

    for (const item of items) {
      const description = String(item.description || "").trim();
      const quantity = Number(item.quantity);
      const unitPrice = Number(item.unitPrice);

      if (
        !description ||
        !Number.isFinite(quantity) ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        !Number.isFinite(unitPrice) ||
        unitPrice < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "One or more quotation items are invalid.",
        });
      }

      validatedItems.push({
        description,
        quantity,
        unitPrice: roundAmount(unitPrice),
        amount: roundAmount(quantity * unitPrice),
      });
    }

    const subtotal = roundAmount(
      validatedItems.reduce((sum, item) => sum + item.amount, 0)
    );

    const discountAmount = roundAmount(subtotal * (discount / 100));
    const taxableAmount = roundAmount(subtotal - discountAmount);
    const taxAmount = roundAmount(taxableAmount * (tax / 100));
    const totalAmount = roundAmount(taxableAmount + taxAmount);

    const paymentTerms = [
      {
        label: "Advance Payment",
        percentage: 40,
        amount: roundAmount(totalAmount * 0.4),
      },
      {
        label: "Development Milestone",
        percentage: 40,
        amount: roundAmount(totalAmount * 0.4),
      },
      {
        label: "Before Final Handover",
        percentage: 20,
        amount: roundAmount(
          totalAmount -
            roundAmount(totalAmount * 0.4) -
            roundAmount(totalAmount * 0.4)
        ),
      },
    ];

    const parsedValidUntil = new Date(validUntil);

    if (
      Number.isNaN(parsedValidUntil.getTime()) ||
      parsedValidUntil <= new Date()
    ) {
      return res.status(400).json({
        success: false,
        message: "Quotation validity date must be in the future.",
      });
    }

    const quotation = await Quotation.findById(req.params.id);

    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found.",
      });
    }

    quotation.clientName = clientName;
    quotation.companyName = companyName;
    quotation.email = email;
    quotation.mobileNumber = mobileNumber;
    quotation.clientAddress = clientAddress;
    quotation.projectTitle = projectTitle;
    quotation.projectDescription = projectDescription;
    quotation.items = validatedItems;
    quotation.subtotal = subtotal;
    quotation.discountPercent = discount;
    quotation.discountAmount = discountAmount;
    quotation.taxPercent = tax;
    quotation.taxAmount = taxAmount;
    quotation.totalAmount = totalAmount;
    quotation.paymentTerms = paymentTerms;
    quotation.validUntil = parsedValidUntil;
    quotation.notes = notes;

    await quotation.save();

    return res.status(200).json({
      success: true,
      message: "Quotation updated successfully.",
      quotation,
    });
  } catch (error) {
    console.error("Update quotation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update quotation.",
    });
  }
};

// Update quotation status
const updateQuotationStatus = async (req, res) => {
  try {
    const allowedStatuses = [
      "Draft",
      "Sent",
      "Accepted",
      "Rejected",
      "Expired",
    ];

    const { status } = req.body;

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid quotation status.",
      });
    }

    const quotation = await Quotation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Quotation status updated.",
      quotation,
    });
  } catch (error) {
    console.error("Update quotation status error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update quotation status.",
    });
  }
};

// Delete quotation
const deleteQuotation = async (req, res) => {
  try {
    const quotation = await Quotation.findByIdAndDelete(req.params.id);

    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Quotation deleted successfully.",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Unable to delete quotation.",
    });
  }
};

module.exports = {
  createQuotation,
  getQuotations,
  getQuotationById,
  updateQuotation,
  updateQuotationStatus,
  deleteQuotation,
};