
// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const authRouter = require('./routes/auth');
const pdfsRouter = require('./routes/pdfs');
const highlightsRouter = require('./routes/highlights');

const app = express();
app.use(cors());
app.use(express.json());

// static serve uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRouter);
app.use('/api/pdfs', pdfsRouter);
app.use('/api/highlights', highlightsRouter);

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pdf_annotator';

mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Mongo connected');
    app.listen(PORT, () => console.log('Server listening on', PORT));
  }).catch(err => {
    console.error('Mongo connection error', err);
  });
  console.log("Uploads path:", path.join(__dirname, "uploads"));

