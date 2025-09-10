// routes/highlights.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Highlight = require('../models/Highlight');

// create highlight
router.post('/', auth, async (req, res) => {
  try {
    const { pdfUuid, pageNumber, text, rects } = req.body;
    if(!pdfUuid || pageNumber==null || !rects) return res.status(400).json({message:'Missing fields'});
    const h = new Highlight({
      pdfUuid, pageNumber, text, rects, userId: req.user.id
    });
    await h.save();
    res.json(h);
  } catch (err) { console.error(err); res.status(500).json({message:'Server error'})}
});

// get highlights for pdf
router.get('/:pdfUuid', auth, async (req,res)=>{
  const { pdfUuid } = req.params;
  const hs = await Highlight.find({ pdfUuid, userId: req.user.id }).sort({createdAt:1});
  res.json(hs);
});

// update
router.put('/:id', auth, async (req,res)=>{
  const update = req.body;
  const h = await Highlight.findOneAndUpdate({ _id: req.params.id, userId: req.user.id }, update, { new: true });
  if(!h) return res.status(404).json({message:'Not found'});
  res.json(h);
});

// clear all highlights for a PDF
router.delete('/clear/:pdfUuid', auth, async (req, res) => {
  try {
    const { pdfUuid } = req.params;
    const result = await Highlight.deleteMany({ pdfUuid, userId: req.user.id });
    res.json({ message: 'Highlights cleared', deletedCount: result.deletedCount });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;
