const express = require('express');
const Delivery = require('../models/Delivery');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const delivery = new Delivery(req.body);
    await delivery.save();
    res.status(201).json(delivery);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const deliveries = await Delivery.find().sort({ createdAt: -1 });
    res.json(deliveries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:code', auth, async (req, res) => {
  try {
    const delivery = await Delivery.findOne({ deliveryCode: req.params.code });
    if (!delivery) return res.status(404).json({ message: 'Delivery not found' });
    res.json(delivery);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:code', auth, async (req, res) => {
  try {
    const delivery = await Delivery.findOneAndUpdate(
      { deliveryCode: req.params.code },
      req.body,
      { new: true }
    );
    if (!delivery) return res.status(404).json({ message: 'Delivery not found' });
    res.json(delivery);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:code', auth, async (req, res) => {
  try {
    const delivery = await Delivery.findOneAndDelete({ deliveryCode: req.params.code });
    if (!delivery) return res.status(404).json({ message: 'Delivery not found' });
    res.json({ message: 'Delivery deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
