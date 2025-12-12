import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import User from "./src/models/User.js";

dotenv.config();

const createAdmin = async () => {
  try {
    await connectDB();

    const email = process.env.ADMIN_EMAIL || "admin@rtb.com";
    const password = process.env.ADMIN_PASSWORD || "admin123";
    const name = process.env.ADMIN_NAME || "Admin User";

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
      console.log("Admin user already exists. Updating...");
      existingAdmin.name = name;
      existingAdmin.password = password; // Will be hashed by the pre-save hook
      existingAdmin.role = "admin";
      await existingAdmin.save();
      
      console.log("✅ Admin user updated successfully!");
      console.log("\nUpdated credentials:");
      console.log(`Email: ${email}`);
      console.log(`Password: ${password}`);
      console.log("\nYou can now login at: http://localhost:5173/admin/login");
      process.exit(0);
    }

    // Create admin user
    const admin = await User.create({
      name,
      email,
      password,
      role: "admin",
    });

    console.log("✅ Admin user created successfully!");
    console.log("\nLogin credentials:");
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
    console.log("\nYou can now login at: http://localhost:5173/admin/login");
    console.log("\n⚠️  IMPORTANT: Change this password in production!");

    process.exit(0);
  } catch (error) {
    console.error("Error creating admin user:", error.message);
    process.exit(1);
  }
};

createAdmin();

