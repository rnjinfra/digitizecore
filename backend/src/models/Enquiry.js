
const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    name: {
  type: String,
  required: true,
  trim: true,
  maxlength: 100,
},

    mobileNumber: {
      type: String,
      required: true,
      trim: true,
      match: /^[6-9]\d{9}$/,
    },

    email: {
  type: String,
  required: true,
  trim: true,
  lowercase: true,
  maxlength: 254,
  match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
},

    company: {
  type: String,
  trim: true,
  maxlength: 150,
},

    service: {
  type: String,
  required: true,
  trim: true,
  maxlength: 100,
},

   message: {
  type: String,
  required: true,
  trim: true,
  maxlength: 2000,
},

    status: {
      type: String,
      enum: ["New", "Contacted", "Quoted", "Closed"],
      default: "New",
    },

    // n8n automation tracking
    n8nStatus: {
      type: String,
      enum: ["Pending", "Sent", "Failed"],
      default: "Pending",
    },

    n8nAttempts: {
      type: Number,
      default: 0,
    },

    n8nLastAttempt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

enquirySchema.index({ n8nStatus: 1, createdAt: 1 });

module.exports = mongoose.model("Enquiry", enquirySchema);
