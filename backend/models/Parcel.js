const mongoose = require('mongoose');

const parcelSchema = new mongoose.Schema({
  trackingNumber: { type: String, unique: true },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fieldOfficer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  productDetails: Object,
  recipientDetails: Object,
  status: { type: String, default: 'created' },
  statusUpdates: [{ type: mongoose.Schema.Types.ObjectId, ref: 'StatusUpdate' }],
}, { timestamps: true });

module.exports = mongoose.model('Parcel', parcelSchema);