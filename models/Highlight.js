// models/Highlight.js
const mongoose = require('mongoose');

const RectSchema = new mongoose.Schema({
  x: Number, y: Number, w: Number, h: Number
}, { _id: false });

const HighlightSchema = new mongoose.Schema({
  pdfUuid: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  pageNumber: { type: Number, required: true },
  text: { type: String },
  rects: [RectSchema], // array of relative rectangles (percent)
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Highlight', HighlightSchema);
