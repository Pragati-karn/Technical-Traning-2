import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/grocery_db');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    // Instead of exiting immediately, log and let in-memory mock or error handler respond gracefully
    console.log('Ensure MongoDB service is running on port 27017 or update MONGODB_URI in .env');
  }
};

export default connectDB;
