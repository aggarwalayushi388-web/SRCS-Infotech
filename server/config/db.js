
const mongoose = require("mongoose");

// =====================================
// MONGODB CONNECTION
// =====================================

const connectDB = async () => {
  try {
    // Check environment variable
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from the .env file.");
    }

    // Reuse existing connection if already connected
    if (mongoose.connection.readyState === 1) {
      console.log("MongoDB Already Connected");
      return mongoose.connection;
    }

    // Connect to MongoDB
    const connection = await mongoose.connect(
      process.env.MONGO_URI,
      {
        serverSelectionTimeoutMS: 10000,
      }
    );

    console.log("--------------------------------");
    console.log("MongoDB Connected Successfully");
    console.log(`Database: ${connection.connection.name}`);
    console.log(`Host: ${connection.connection.host}`);
    console.log("--------------------------------");

    return connection;
  } catch (error) {
    console.error("\n--- MONGODB CONNECTION ERROR ---");
    console.error("Error:", error.message);

    // Additional connection details
    if (error.reason?.servers) {
      for (const [address, server] of error.reason.servers) {
        console.error("Server:", address);
        console.error(
          "Server Error:",
          server.error?.message || "No additional details"
        );
      }
    }

    if (error.cause) {
      console.error("Cause:", error.cause.message);
    }

    console.error("--- END ERROR DETAILS ---\n");

    throw error;
  }
};

// =====================================
// EXPORT
// =====================================

module.exports = connectDB;
