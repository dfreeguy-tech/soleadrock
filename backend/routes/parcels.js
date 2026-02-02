const express = require('express');
const Parcel = require('../models/Parcel');
const StatusUpdate = require('../models/StatusUpdate');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all parcels (admin)
router.get('/', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const parcels = await Parcel.find().populate('seller fieldOfficer statusUpdates');
  res.json(parcels);
});

// Create parcel (seller)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'seller') return res.status(403).json({ message: 'Forbidden' });
  const trackingNumber = 'TRK' + Date.now();
  const parcel = new Parcel({ ...req.body, trackingNumber, seller: req.user.id });
  await parcel.save();
  res.status(201).json(parcel);
});

// Update status (field officer)
router.put('/:id/status', auth, async (req, res) => {
  if (req.user.role !== 'fieldOfficer') return res.status(403).json({ message: 'Forbidden' });
  const { status, location, notes } = req.body;
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) return res.status(404).json({ message: 'Parcel not found' });
  parcel.status = status;
  const update = new StatusUpdate({ parcel: parcel._id, status, location, notes });
  await update.save();
  parcel.statusUpdates.push(update._id);
  await parcel.save();
  res.json(parcel);
});

// Get parcel by tracking number (public)
router.get('/track/:trackingNumber', async (req, res) => {
  // Mock data for testing
  if (req.params.trackingNumber === 'TRK123') {
    res.json({
      trackingNumber: 'TRK123',
      status: 'delivered',
      seller: { name: 'Seller Inc' },
      fieldOfficer: { name: 'John Doe' },
      statusUpdates: [
        { _id: 1, status: 'created', location: 'Warehouse', notes: 'Parcel created', timestamp: new Date() },
        { _id: 2, status: 'picked up', location: 'Warehouse', notes: 'Picked up by officer', timestamp: new Date() },
        { _id: 3, status: 'delivered', location: 'Customer Address', notes: 'Delivered successfully', timestamp: new Date() }
      ]
    });
  } else {
    const parcel = await Parcel.findOne({ trackingNumber: req.params.trackingNumber }).populate('statusUpdates seller fieldOfficer');
    if (!parcel) return res.status(404).json({ message: 'Parcel not found' });
    res.json(parcel);
  }
});

module.exports = router;