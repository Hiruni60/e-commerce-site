// config/db.js
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // useUnifiedTopology & useNewUrlParser are defaults now, no need to pass explicitly
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error("❌ MongoDB Connection Failed:", err.message);
    process.exit(1); // Exit process with failure
  }
};

export default connectDB;
