const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  fullName: String,
  program: String
});

module.exports = mongoose.model("Student", studentSchema);