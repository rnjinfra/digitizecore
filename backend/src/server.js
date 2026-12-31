const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const enquiryRoutes = require("./routes/enquiryRoutes");
const adminRoutes = require("./routes/adminRoutes");
const quotationRoutes = require("./routes/quotationRoutes");

const recoverPendingEnquiries = require("./services/enquiryRecovery");

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://digitizecore.onrender.com",
    ],
  })
);

app.use(express.json());

app.use("/api/enquiries", enquiryRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/quotations", quotationRoutes);

app.get("/", (req, res) => {
  res.send("DigitizeCore Backend is running!");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "DigitizeCore API is healthy",
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);

    // Check pending enquiries every 5 minutes
    setInterval(() => {
      recoverPendingEnquiries();
    }, 5 * 60 * 1000);

    console.log("Enquiry recovery scheduler started.");
  });
};

startServer();