const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  userName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  proPic: {
    type: String,
    default: "",
  },
  bio: {
    type: String,
    default: "Book store user",
  },
  userType: {
    type: String,
    default: "User",
  },
});

const userModel = mongoose.model("users", userSchema);


module.exports = userModel;
