const mongoose = require('mongoose');

const mealItemSchema = new mongoose.Schema({
  name: String,
  calories: Number,
  protein: Number,
  carbs: Number,
  fat: Number,
  quantity: String
});

const mealSchema = new mongoose.Schema({
  name: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snack'], required: true },
  time: String,
  items: [mealItemSchema],
  totalCalories: Number
});

const nutritionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  meals: [mealSchema],
  dailyGoal: {
    calories: { type: Number, default: 2000 },
    protein: { type: Number, default: 150 },
    carbs: { type: Number, default: 250 },
    fat: { type: Number, default: 65 }
  },
  water: { type: Number, default: 0 }, // glasses
  notes: String
}, { timestamps: true });

module.exports = mongoose.model('Nutrition', nutritionSchema);
