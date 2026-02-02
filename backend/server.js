const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/solead-logistics', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB not available:', err.message));

// Routes with inline models for simplified setup
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// In-memory mock data (replace with actual DB calls when MongoDB is ready)
const mockUsers = [];
const mockParcels = [];

// Auth routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = { id: Date.now(), name, email, password: hashedPassword, role };
    mockUsers.push(user);
    res.status(201).json({ message: 'User registered' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = mockUsers.find(u => u.email === email);
    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'secret');
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Parcel routes
app.get('/api/parcels', async (req, res) => {
  res.json(mockParcels);
});

app.post('/api/parcels', async (req, res) => {
  try {
    const trackingNumber = 'TRK' + Date.now();
    const parcel = { id: Date.now(), trackingNumber, ...req.body, status: 'created' };
    mockParcels.push(parcel);
    res.status(201).json(parcel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get parcel by tracking number (public)
app.get('/api/parcels/track/:trackingNumber', async (req, res) => {
  try {
    const parcel = mockParcels.find(p => p.trackingNumber === req.params.trackingNumber);
    if (parcel) {
      return res.json(parcel);
    }
    // Return demo data for testing
    res.json({
      trackingNumber: req.params.trackingNumber,
      status: 'delivered',
      seller: { name: 'Demo Seller' },
      statusUpdates: [
        { status: 'created', location: 'Warehouse', notes: 'Created', timestamp: new Date() },
        { status: 'delivered', location: 'Customer Address', notes: 'Delivered', timestamp: new Date() }
      ]
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update status (field officer)
app.put('/api/parcels/:trackingNumber/status', async (req, res) => {
  try {
    const { status, location, notes } = req.body;
    const parcel = mockParcels.find(p => p.trackingNumber === req.params.trackingNumber);
    if (!parcel) return res.status(404).json({ message: 'Parcel not found' });
    
    parcel.status = status;
    if (!parcel.statusUpdates) parcel.statusUpdates = [];
    parcel.statusUpdates.push({
      status,
      location: location || 'Unknown',
      notes: notes || '',
      timestamp: new Date()
    });
    
    res.json({ message: 'Status updated', parcel });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get seller dashboard data
app.get('/api/seller/:sellerId/dashboard', async (req, res) => {
  try {
    const sellerParcels = mockParcels.filter(p => p.seller === req.params.sellerId);
    const stats = {
      totalParcels: sellerParcels.length,
      delivered: sellerParcels.filter(p => p.status === 'delivered').length,
      pending: sellerParcels.filter(p => p.status === 'created' || p.status === 'picked-up').length,
      failed: sellerParcels.filter(p => p.status === 'failed').length
    };
    res.json({ stats, parcels: sellerParcels });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get field officer dashboard
app.get('/api/fieldofficer/:officerId/dashboard', async (req, res) => {
  try {
    const stats = {
      todayDeliveries: 12,
      pendingDeliveries: 5,
      earnings: { pending: 450, mature: 1200, paid: 5600 }
    };
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/', (req, res) => res.json({ message: 'Solead Rock LOGISTICS API running' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));