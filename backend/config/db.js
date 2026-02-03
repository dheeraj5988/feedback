const mongoose = require('mongoose');

/**
 * Connects to MongoDB database
 * @param {string} mongoURI - MongoDB connection string
 */
const connectDB = async (mongoURI) => {
  try {
    const conn = await mongoose.connect(mongoURI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
