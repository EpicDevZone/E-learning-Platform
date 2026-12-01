import mongoose from "mongoose";
import config from "./config.js";
import dns from "node:dns";

// Use Google's DNS for MongoDB SRV resolution
dns.setServers(["8.8.8.8", "8.8.4.4"]);

async function connectDB() {
  try {
    await mongoose.connect(config.mongoURI);
    console.log("MongoDb is connected ");
    
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

export default connectDB;
