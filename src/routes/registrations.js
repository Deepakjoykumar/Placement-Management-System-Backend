const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');
const auth = require('../utils/authMiddleware');

// list all (admin)
router.get('/', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const list = await Registration.find().sort({ createdAt: -1 });
  res.json(list);
});

// student: create registration
router.post('/', auth, async (req, res) => {
  // students and admins can create registrations
  const data = { ...req.body, studentId: req.user.id, registeredAt: new Date() };
  const reg = await Registration.create(data);
  res.json(reg);
});

// admin: delete
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  await Registration.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
