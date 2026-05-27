const express = require('express');
const Shipment = require('../models/Shipment');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const shipment = new Shipment(req.body);
    await shipment.save();
    res.status(201).json(shipment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const shipments = await Shipment.find().sort({ createdAt: -1 });
    res.json(shipments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:number', auth, async (req, res) => {
  try {
    const shipment = await Shipment.findOne({ shipmentNumber: req.params.number });
    if (!shipment) return res.status(404).json({ message: 'Shipment not found' });
    res.json(shipment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:number', auth, async (req, res) => {
  try {
    const shipment = await Shipment.findOneAndUpdate(
      { shipmentNumber: req.params.number },
      req.body,
      { new: true }
    );
    if (!shipment) return res.status(404).json({ message: 'Shipment not found' });
    res.json(shipment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:number', auth, async (req, res) => {
  try {
    const shipment = await Shipment.findOneAndDelete({ shipmentNumber: req.params.number });
    if (!shipment) return res.status(404).json({ message: 'Shipment not found' });
    res.json({ message: 'Shipment deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
