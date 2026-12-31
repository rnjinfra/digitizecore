const Quotation = require("../models/Quotation");
const Counter = require("../models/Counter");
const { sendQuotationEmail } = require("../services/quotationEmailService");

const roundAmount = (value) =>
  Math.round((Number(value) + Number.EPSILON) * 100) / 100;

// Generate a unique quotation number

const generateQuotationNumber = async () => {
  const year = new Date().getFullYear();
  const prefix = `DC-${year}-`;
  const counterId = `quotation-${year}`;

  // Find the highest existing quotation number for this year
  const latestQuotation = await Quotation.findOne({
    quotationNumber: { $regex: `^${prefix}` },
  }).sort({ quotationNumber: -1 });

  let latestSequence = 0;

  if (latestQuotation) {
    latestSequence = Number(
      latestQuotation.quotationNumber.split("-").pop()
    );

    if (!Number.isSafeInteger(latestSequence) || latestSequence < 0) {
      throw new Error("Invalid existing quotation number.");
    }
  }

  // Initialize or synchronize the counter without lowering its value
  try {
    await Counter.findOneAndUpdate(
      { _id: counterId },
      { $max: { sequence: latestSequence } },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      }
    );
  } catch (error) {
    // Handle simultaneous first-time counter initialization
    if (error.code !== 11000) {
      throw error;
    }

    await Counter.findOneAndUpdate(
      { _id: counterId },
      { $max: { sequence: latestSequence } },
      { new: true }
    );
  }

  // Atomically increment and retrieve the next sequence
  const counter = await Counter.findOneAndUpdate(
    { _id: counterId },
    { $inc: { sequence: 1 } },
    { new: true }
  );

  return `${prefix}${String(counter.sequence).padStart(4, "0")}`;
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

    // Validate input types
    if (
      typeof clientName !== "string" ||
      typeof email !== "string" ||
      typeof mobileNumber !== "string" ||
      typeof projectTitle !== "string" ||
      typeof validUntil !== "string" ||
      !Array.isArray(items) ||
      (companyName !== undefined && typeof companyName !== "string") ||
      (clientAddress !== undefined && typeof clientAddress !== "string") ||
      (projectDescription !== undefined &&
        typeof projectDescription !== "string") ||
      (notes !== undefined && typeof notes !== "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid quotation data.",
      });
    }

    // Clean input values
    const cleanClientName = clientName.trim();
    const cleanCompanyName = companyName?.trim() || "";
    const cleanEmail = email.trim().toLowerCase();
    const cleanMobileNumber = mobileNumber.trim();
    const cleanClientAddress = clientAddress?.trim() || "";
    const cleanProjectTitle = projectTitle.trim();
    const cleanProjectDescription = projectDescription?.trim() || "";
    const cleanNotes = notes?.trim() || "";

    // Validate required fields
    if (
      !cleanClientName ||
      !cleanEmail ||
      !cleanMobileNumber ||
      !cleanProjectTitle ||
      items.length === 0 ||
      !validUntil
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required quotation details.",
      });
    }

    // Validate text field lengths
    if (
      cleanClientName.length > 100 ||
      cleanCompanyName.length > 150 ||
      cleanEmail.length > 254 ||
      cleanClientAddress.length > 500 ||
      cleanProjectTitle.length > 150 ||
      cleanProjectDescription.length > 2000 ||
      cleanNotes.length > 2000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more quotation fields exceed the allowed length.",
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
    if (!/^[6-9]\d{9}$/.test(cleanMobileNumber)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid Indian mobile number.",
      });
    }

    // Validate item count
    if (items.length > 100) {
      return res.status(400).json({
        success: false,
        message: "A quotation cannot contain more than 100 items.",
      });
    }

    // Validate discount and tax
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
      if (
        !item ||
        typeof item !== "object" ||
        Array.isArray(item) ||
        typeof item.description !== "string"
      ) {
        return res.status(400).json({
          success: false,
          message: "One or more quotation items are invalid.",
        });
      }

      const description = item.description.trim();
      const quantity = Number(item.quantity);
      const unitPrice = Number(item.unitPrice);

      if (
        !description ||
        description.length > 300 ||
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

    // Calculate quotation totals
    const subtotal = roundAmount(
      validatedItems.reduce((sum, item) => sum + item.amount, 0)
    );

    const discountAmount = roundAmount(subtotal * (discount / 100));
    const taxableAmount = roundAmount(subtotal - discountAmount);
    const taxAmount = roundAmount(taxableAmount * (tax / 100));
    const totalAmount = roundAmount(taxableAmount + taxAmount);

    // Default payment milestones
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

    // Validate quotation validity date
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

    // Generate quotation number
    const quotationNumber = await generateQuotationNumber();

    // Save quotation
    const quotation = await Quotation.create({
      quotationNumber,
      clientName: cleanClientName,
      companyName: cleanCompanyName,
      email: cleanEmail,
      mobileNumber: cleanMobileNumber,
      clientAddress: cleanClientAddress,
      projectTitle: cleanProjectTitle,
      projectDescription: cleanProjectDescription,
      items: validatedItems,
      subtotal,
      discountPercent: discount,
      discountAmount,
      taxPercent: tax,
      taxAmount,
      totalAmount,
      paymentTerms,
      validUntil: parsedValidUntil,
      notes: cleanNotes,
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

    // Validate input types
    if (
      typeof clientName !== "string" ||
      typeof email !== "string" ||
      typeof mobileNumber !== "string" ||
      typeof projectTitle !== "string" ||
      typeof validUntil !== "string" ||
      !Array.isArray(items) ||
      (companyName !== undefined && typeof companyName !== "string") ||
      (clientAddress !== undefined && typeof clientAddress !== "string") ||
      (projectDescription !== undefined &&
        typeof projectDescription !== "string") ||
      (notes !== undefined && typeof notes !== "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid quotation data.",
      });
    }

        // Clean input values
    const cleanClientName = clientName.trim();
    const cleanCompanyName = companyName?.trim() || "";
    const cleanEmail = email.trim().toLowerCase();
    const cleanMobileNumber = mobileNumber.trim();
    const cleanClientAddress = clientAddress?.trim() || "";
    const cleanProjectTitle = projectTitle.trim();
    const cleanProjectDescription = projectDescription?.trim() || "";
    const cleanNotes = notes?.trim() || "";

    // Validate required text fields
    if (
      !cleanClientName ||
      !cleanEmail ||
      !cleanMobileNumber ||
      !cleanProjectTitle
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required quotation details.",
      });
    }

    // Validate text field lengths
    if (
      cleanClientName.length > 100 ||
      cleanCompanyName.length > 150 ||
      cleanEmail.length > 254 ||
      cleanClientAddress.length > 500 ||
      cleanProjectTitle.length > 150 ||
      cleanProjectDescription.length > 2000 ||
      cleanNotes.length > 2000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more quotation fields exceed the allowed length.",
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

       if (items.length === 0 || !validUntil) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required quotation details.",
      });
    }

    if (!/^[6-9]\d{9}$/.test(cleanMobileNumber)) {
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
        if (items.length > 100) {
      return res.status(400).json({
        success: false,
        message: "A quotation cannot contain more than 100 items.",
      });
    }

    const validatedItems = [];

        for (const item of items) {
      if (
        !item ||
        typeof item !== "object" ||
        Array.isArray(item) ||
        typeof item.description !== "string"
      ) {
        return res.status(400).json({
          success: false,
          message: "One or more quotation items are invalid.",
        });
      }

      const description = item.description.trim();
      const quantity = Number(item.quantity);
      const unitPrice = Number(item.unitPrice);

      if (
        !description ||
        description.length > 300 ||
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

        quotation.clientName = cleanClientName;
    quotation.companyName = cleanCompanyName;
    quotation.email = cleanEmail;
    quotation.mobileNumber = cleanMobileNumber;
    quotation.clientAddress = cleanClientAddress;
    quotation.projectTitle = cleanProjectTitle;
    quotation.projectDescription = cleanProjectDescription;
    quotation.items = validatedItems;
    quotation.subtotal = subtotal;
    quotation.discountPercent = discount;
    quotation.discountAmount = discountAmount;
    quotation.taxPercent = tax;
    quotation.taxAmount = taxAmount;
    quotation.totalAmount = totalAmount;
    quotation.paymentTerms = paymentTerms;
    quotation.validUntil = parsedValidUntil;
    quotation.notes = cleanNotes;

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


// Send quotation through email
const sendQuotation = async (req, res) => {
  let quotation;

  try {
    const { pdfBase64 } = req.body;

    if (
      !pdfBase64 ||
      typeof pdfBase64 !== "string" ||
      !pdfBase64.startsWith("JVBERi0")
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid quotation PDF is required.",
      });
    }

    // Limit PDF size to approximately 8 MB
    if (pdfBase64.length > 11 * 1024 * 1024) {
      return res.status(413).json({
        success: false,
        message: "Quotation PDF is too large. Maximum size is 8 MB.",
      });
    }

    quotation = await Quotation.findById(req.params.id);

    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found.",
      });
    }

    const pdfBuffer = Buffer.from(pdfBase64, "base64");

    await sendQuotationEmail({ quotation, pdfBuffer });

    quotation.emailDelivery = {
      status: "Sent",
      sentAt: new Date(),
      error: "",
    };

    await quotation.save();

    return res.status(200).json({
      success: true,
      message: "Quotation email sent successfully.",
      quotation,
    });
  } catch (error) {
    console.error("Send quotation email error:", error);

    if (quotation) {
      try {
        quotation.emailDelivery = {
          status: "Failed",
          sentAt: null,
          error: error.message || "Email delivery failed.",
        };

        await quotation.save();
      } catch (saveError) {
        console.error("Unable to save email delivery failure:", saveError);
      }
    }

    return res.status(500).json({
      success: false,
      message: "Unable to send quotation email.",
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
  sendQuotation,
};