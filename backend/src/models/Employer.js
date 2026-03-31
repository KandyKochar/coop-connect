const mongoose = require("mongoose");

const employerSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  companyName: String,
  location: String
});

module.exports = mongoose.model("Employer", employerSchema);