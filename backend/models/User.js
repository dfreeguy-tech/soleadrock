const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['public', 'seller', 'fieldOfficer', 'admin'], default: 'public' },
  businessInfo: Object, // for seller
  employeeId: String, // for fieldOfficer
  assignedArea: String, // for fieldOfficer
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);