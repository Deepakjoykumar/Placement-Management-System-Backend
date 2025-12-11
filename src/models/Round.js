const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  question: String,
  answer: String,
  attachment: String,
  fileName: String,
}, { _id: false });

const RoundSchema = new mongoose.Schema({
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  companyName: String,
  roundName: String,
  mode: String,
  difficulty: String,
  roundAttachment: String,
  roundFileName: String,
  questions: [QuestionSchema],
}, { timestamps: true });

module.exports = mongoose.model('Round', RoundSchema);
