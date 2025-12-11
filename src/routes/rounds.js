const express = require('express');
const router = express.Router();
const Round = require('../models/Round');
const Company = require('../models/Company');
const auth = require('../utils/authMiddleware');

router.get('/', async (req, res) => {
  const list = await Round.find().sort({ createdAt: -1 });
  res.json(list);
});

router.get('/company/:companyId', async (req, res) => {
  const list = await Round.find({ companyId: req.params.companyId }).sort({ createdAt: -1 });
  res.json(list);
});

router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  // attach companyName if possible
  const company = await Company.findById(req.body.companyId);
  const doc = await Round.create({ ...req.body, companyName: company?.name || '' });
  res.json(doc);
});

router.put('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const updated = await Round.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  await Round.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
