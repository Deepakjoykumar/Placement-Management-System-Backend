const express = require('express');
const router = express.Router();
const Company = require('../models/Company');
const auth = require('../utils/authMiddleware');

// list
router.get('/', async (req, res) => {
  const list = await Company.find().sort({ createdAt: -1 });
  res.json(list);
});

// create (admin only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const c = await Company.create(req.body);
  res.json(c);
});

// update
router.put('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const updated = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// delete
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  await Company.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
