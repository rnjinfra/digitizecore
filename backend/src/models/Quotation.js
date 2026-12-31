const mongoose = require("mongoose");

const quotationItemSchema = new mongoose.Schema(
  {
    description: {
  type: String,
  required: true,
  trim: true,
  maxlength: 300,
},
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    unitPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const quotationSchema = new mongoose.Schema(
  {
    quotationNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    clientName: {
  type: String,
  required: true,
  trim: true,
  maxlength: 100,
},

   companyName: {
  type: String,
  trim: true,
  default: "",
  maxlength: 150,
},

    email: {
  type: String,
  required: true,
  trim: true,
  lowercase: true,
  maxlength: 254,
  match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
},

    mobileNumber: {
      type: String,
      required: true,
      trim: true,
      match: /^[6-9]\d{9}$/,
    },

    clientAddress: {
  type: String,
  trim: true,
  default: "",
  maxlength: 500,
},

    projectTitle: {
  type: String,
  required: true,
  trim: true,
  maxlength: 150,
},

   projectDescription: {
  type: String,
  trim: true,
  default: "",
  maxlength: 2000,
},

    items: {
      type: [quotationItemSchema],
      required: true,
      validate: {
        validator: (items) => items.length > 0,
        message: "At least one quotation item is required.",
      },
    },

    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },

    discountPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    discountAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    taxPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    taxAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    paymentTerms: {
      type: [
        {
          label: String,
          percentage: Number,
          amount: Number,
        },
      ],
      default: [
        { label: "Advance Payment", percentage: 40 },
        { label: "Development Milestone", percentage: 40 },
        { label: "Before Final Handover", percentage: 20 },
      ],
    },

    validUntil: {
      type: Date,
      required: true,
    },

    notes: {
  type: String,
  trim: true,
  default: "",
  maxlength: 2000,
},

    status: {
      type: String,
      enum: ["Draft", "Sent", "Accepted", "Rejected", "Expired"],
      default: "Draft",
    },

        emailDelivery: {
      status: {
        type: String,
        enum: ["Not Sent", "Sent", "Failed"],
        default: "Not Sent",
      },
      sentAt: {
        type: Date,
        default: null,
      },
      error: {
        type: String,
        default: "",
      },
    },

    whatsappDelivery: {
      status: {
        type: String,
        enum: ["Not Sent", "Sent", "Failed"],
        default: "Not Sent",
      },
      sentAt: {
        type: Date,
        default: null,
      },
      error: {
        type: String,
        default: "",
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Quotation", quotationSchema);