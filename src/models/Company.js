const mongoose = require('mongoose');

const CompanySchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: String,
  ctc: String,
  role: String,
  eligibility: String,
  jobType: String,
  skills: String,
}, { timestamps: true });

module.exports = mongoose.model('Company', CompanySchema);
