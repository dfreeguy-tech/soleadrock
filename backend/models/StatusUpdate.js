const mongoose = require('mongoose');

const statusUpdateSchema = new mongoose.Schema({
  parcel: { type: mongoose.Schema.Types.ObjectId, ref: 'Parcel' },
  status: String,
  location: String,
  notes: String,
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model('StatusUpdate', statusUpdateSchema);