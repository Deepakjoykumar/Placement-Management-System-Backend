const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../utils/authMiddleware');

// list students (admin)
router.get('/', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const students = await User.find({ role: 'student' }).select('-password');
  res.json(students);
});

// get own profile (student or admin)
router.get('/me', auth, async (req, res) => {
  const u = await User.findById(req.user.id).select('-password');
  res.json(u);
});

// update own profile
router.put('/me', auth, async (req, res) => {
  const patch = req.body;
  const u = await User.findByIdAndUpdate(req.user.id, patch, { new: true }).select('-password');
  res.json(u);
});

// admin: update any student
router.put('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const u = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
  res.json(u);
});

// admin: delete student
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
