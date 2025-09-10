// models/Pdf.js
const mongoose = require('mongoose');

const PdfSchema = new mongoose.Schema({
  uuid: { type: String, required: true, unique: true },
  filenameOnDisk: { type: String, required: true },
  originalName: { type: String },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Pdf', PdfSchema);
