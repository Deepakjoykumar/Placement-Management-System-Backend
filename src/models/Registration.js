const mongoose = require('mongoose');

const RegistrationSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  studentName: String,
  studentEmail: String,
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
  companyName: String,
  department: String,
  percentage10th: String,
  percentage12th: String,
  ugCgpa: String,
  resume: String,
  registeredAt: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Registration', RegistrationSchema);
