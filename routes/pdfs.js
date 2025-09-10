// routes/pdfs.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const fs = require('fs');
const auth = require('../middleware/auth');
const Pdf = require('../models/Pdf');
const Highlight = require('../models/Highlight');

// multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname,'..','uploads')),
  filename: (req, file, cb) => {
    const uuid = uuidv4();
    const ext = path.extname(file.originalname);
    const name = uuid + ext;
    cb(null, name);
  }
});
const upload = multer({ storage });

// upload pdf
router.post('/upload', auth, upload.single('file'), async (req, res) => {
  try {
    if(!req.file) return res.status(400).json({message:'No file'});
    const uuid = path.parse(req.file.filename).name; // filename without ext
    const pdf = new Pdf({
      uuid,
      filenameOnDisk: req.file.filename,
      originalName: req.file.originalname,
      userId: req.user.id
    });
    await pdf.save();
    res.json({ message: 'Uploaded', uuid, originalName: req.file.originalname, filenameOnDisk: req.file.filename });
  } catch (err) { console.error(err); res.status(500).json({message:'Server error'})}
});

// list pdfs for user
router.get('/list', auth, async (req,res)=>{
  const list = await Pdf.find({ userId: req.user.id }).sort({ createdAt:-1 });
  res.json(list);
});

// get pdf metadata
router.get('/:uuid', auth, async (req,res)=>{
  const pdf = await Pdf.findOne({ uuid: req.params.uuid, userId: req.user.id });
  if(!pdf) return res.status(404).json({message:'Not found'});
  res.json(pdf);
});

// delete pdf (and highlights)
router.delete('/:uuid', auth, async (req,res)=>{
  const pdf = await Pdf.findOne({ uuid: req.params.uuid, userId: req.user.id });
  if(!pdf) return res.status(404).json({message:'Not found'});
  // delete file
  const filePath = path.join(__dirname,'..','uploads', pdf.filenameOnDisk);
  try { fs.unlinkSync(filePath); } catch(e){ console.warn('file delete error', e); }
  await Highlight.deleteMany({ pdfUuid: req.params.uuid, userId: req.user.id });
  await pdf.deleteOne();
  res.json({message:'Deleted'});
});

module.exports = router;
