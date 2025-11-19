const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("use_your_mongodb_connection_string_here");
    console.log("MongoDB Connected");
  } catch (err) {
    console.error(err);
  }
};

module.exports = connectDB;
