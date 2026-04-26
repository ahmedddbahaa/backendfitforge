const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sets: Number,
  reps: String,
  weight: Number,
  duration: Number, // minutes
  restTime: Number, // seconds
  notes: String,
  muscleGroup: String
});

const workoutSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: String,
  category: { type: String, enum: ['strength', 'cardio', 'hiit', 'yoga', 'flexibility', 'sports'], default: 'strength' },
  difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
  duration: Number, // minutes
  exercises: [exerciseSchema],
  isTemplate: { type: Boolean, default: false },
  isCompleted: { type: Boolean, default: false },
  completedAt: Date,
  caloriesBurned: Number,
  tags: [String]
}, { timestamps: true });

module.exports = mongoose.model('Workout', workoutSchema);
