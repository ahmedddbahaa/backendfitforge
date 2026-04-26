const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  weight: Number,        // kg
  bodyFat: Number,       // percentage
  muscleMass: Number,    // kg
  chest: Number,         // cm
  waist: Number,         // cm
  hips: Number,          // cm
  biceps: Number,        // cm
  thighs: Number,        // cm
  notes: String,
  mood: { type: String, enum: ['great', 'good', 'okay', 'tired', 'bad'] },
  energyLevel: { type: Number, min: 1, max: 10 }
}, { timestamps: true });

module.exports = mongoose.model('Progress', progressSchema);
