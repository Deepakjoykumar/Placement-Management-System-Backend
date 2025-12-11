const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  role: { type: String, enum: ['admin','student'], default: 'student' },
  contactNumber: String,
  registerNumber: String,
  department: String,
  year: String,
  cgpa: String,
  skills: [String],
  profilePhoto: String, // base64 or URL
  resume: String, // filename or base64
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
