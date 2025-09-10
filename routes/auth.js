// routes/auth.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.post('/signup', async (req,res)=>{
  try{
    const { name, email, password } = req.body;
    if(!email || !password) return res.status(400).json({message:'Email and password required'});
    const existing = await User.findOne({email});
    if(existing) return res.status(400).json({message:'User exists'});
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const user = new User({ name, email, passwordHash: hash });
    await user.save();
    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user:{id:user._id, email:user.email, name:user.name} });
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'})}
});

router.post('/login', async (req,res)=>{
  try{
    const { email, password } = req.body;
    if(!email || !password) return res.status(400).json({message:'Email and password required'});
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({message:'Invalid creds'});
    const ok = await bcrypt.compare(password, user.passwordHash);
    if(!ok) return res.status(400).json({message:'Invalid creds'});
    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user:{id:user._id, email:user.email, name:user.name} });
  }catch(err){ console.error(err); res.status(500).json({message:'Server error'})}
});

module.exports = router;
