require("dotenv").config();

const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/user");

const seedAdmin = async () => {
  try {
    const name = String(process.env.ADMIN_NAME || "").trim();
    const email = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !email || !password) {
      throw new Error(
        "Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env"
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email === "your_admin_email") {
      throw new Error("Configure a real ADMIN_EMAIL in backend/.env");
    }
    if (password.length < 6) {
      throw new Error("ADMIN_PASSWORD must be at least 6 characters");
    }
    if (password === "your_secure_admin_password") {
      throw new Error("Configure a secure ADMIN_PASSWORD in backend/.env");
    }

    await connectDB();

    const hashedPassword = await bcrypt.hash(password, 12);
    let admin = await User.findOne({ email });

    if (admin) {
      admin.name = name;
      admin.email = email;
      admin.password = hashedPassword;
      admin.role = "admin";
      await admin.save();
    } else {
      admin = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "admin",
      });
    }

    await User.updateMany(
      { role: "admin", _id: { $ne: admin._id } },
      { $set: { role: "student" } }
    );

    console.log("CampusPulse admin account is ready");
    process.exit(0);
  } catch (error) {
    console.error(`Admin seed failed: ${error.message}`);
    process.exit(1);
  }
};

seedAdmin();
