const express = require('express');
const Supplier = require('../models/Supplier');
const Shipment = require('../models/Shipment');
const Delivery = require('../models/Delivery');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/daily', auth, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [suppliers, shipments, deliveries] = await Promise.all([
      Supplier.find({ createdAt: { $gte: today, $lt: tomorrow } }),
      Shipment.find({ shipmentDate: { $gte: today, $lt: tomorrow } }),
      Delivery.find({ deliveryDate: { $gte: today, $lt: tomorrow } }),
    ]);

    res.json({
      period: 'daily',
      date: today.toISOString().split('T')[0],
      suppliers: { count: suppliers.length, data: suppliers },
      shipments: { count: shipments.length, data: shipments },
      deliveries: { count: deliveries.length, data: deliveries },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/weekly', auth, async (req, res) => {
  try {
    const today = new Date();
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);

    const [suppliers, shipments, deliveries] = await Promise.all([
      Supplier.find({ createdAt: { $gte: weekAgo, $lte: today } }),
      Shipment.find({ shipmentDate: { $gte: weekAgo, $lte: today } }),
      Delivery.find({ deliveryDate: { $gte: weekAgo, $lte: today } }),
    ]);

    res.json({
      period: 'weekly',
      from: weekAgo.toISOString().split('T')[0],
      to: today.toISOString().split('T')[0],
      suppliers: { count: suppliers.length, data: suppliers },
      shipments: { count: shipments.length, data: shipments },
      deliveries: { count: deliveries.length, data: deliveries },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/monthly', auth, async (req, res) => {
  try {
    const today = new Date();
    const monthAgo = new Date(today);
    monthAgo.setDate(monthAgo.getDate() - 30);

    const [suppliers, shipments, deliveries] = await Promise.all([
      Supplier.find({ createdAt: { $gte: monthAgo, $lte: today } }),
      Shipment.find({ shipmentDate: { $gte: monthAgo, $lte: today } }),
      Delivery.find({ deliveryDate: { $gte: monthAgo, $lte: today } }),
    ]);

    res.json({
      period: 'monthly',
      from: monthAgo.toISOString().split('T')[0],
      to: today.toISOString().split('T')[0],
      suppliers: { count: suppliers.length, data: suppliers },
      shipments: { count: shipments.length, data: shipments },
      deliveries: { count: deliveries.length, data: deliveries },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
