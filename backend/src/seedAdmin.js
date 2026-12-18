
require("dotenv").config();

const connectDB = require("./config/db");
const Admin = require("./models/Admin");
const bcrypt = require("bcryptjs");

const createAdmin = async () => {
  try {
    if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
      throw new Error("Admin credentials are missing from .env");
    }

    await connectDB();

    const existingAdmin = await Admin.findOne({
      username: process.env.ADMIN_USERNAME,
    });

    if (existingAdmin) {
      console.log("Admin account already exists.");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      12
    );

    await Admin.create({
      username: process.env.ADMIN_USERNAME,
      password: hashedPassword,
    });

    console.log("Admin account created successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exit(1);
  }
};

createAdmin();
