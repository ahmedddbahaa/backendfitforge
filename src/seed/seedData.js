const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: '../../.env' });

const User = require('../models/User');
const Trainer = require('../models/Trainer');

const trainers = [
  {
    name: 'Marcus Steel',
    specializations: ['Strength Training', 'Powerlifting', 'Body Composition'],
    experience: 8,
    certifications: ['NASM-CPT', 'CSCS', 'CrossFit L2'],
    bio: 'Former competitive powerlifter with 8 years of coaching experience. Specializes in strength building and athletic performance.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=marcus',
    rating: 4.9,
    reviewCount: 127,
    pricePerSession: 85,
    availability: [
      { day: 'Monday', slots: ['6:00 AM', '9:00 AM', '6:00 PM'] },
      { day: 'Wednesday', slots: ['6:00 AM', '9:00 AM', '6:00 PM'] },
      { day: 'Friday', slots: ['6:00 AM', '10:00 AM', '5:00 PM'] }
    ]
  },
  {
    name: 'Sofia Rodriguez',
    specializations: ['HIIT', 'Yoga', 'Weight Loss', 'Nutrition'],
    experience: 6,
    certifications: ['ACE-CPT', 'Yoga Alliance RYT-200', 'Precision Nutrition L1'],
    bio: 'Holistic fitness coach passionate about transforming lives through mindful movement and nutrition. Expert in sustainable weight loss.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia',
    rating: 4.8,
    reviewCount: 94,
    pricePerSession: 75,
    availability: [
      { day: 'Tuesday', slots: ['7:00 AM', '12:00 PM', '7:00 PM'] },
      { day: 'Thursday', slots: ['7:00 AM', '12:00 PM', '7:00 PM'] },
      { day: 'Saturday', slots: ['8:00 AM', '10:00 AM'] }
    ]
  },
  {
    name: 'Jordan Kim',
    specializations: ['Cardio', 'Endurance', 'Marathon Training', 'Cycling'],
    experience: 5,
    certifications: ['ISSA-CPT', 'USATF Level 1', 'Spinning Certified'],
    bio: 'Endurance sports specialist and marathon runner. Helps clients build cardiovascular fitness and crush their race-day goals.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jordan',
    rating: 4.7,
    reviewCount: 68,
    pricePerSession: 70,
    availability: [
      { day: 'Monday', slots: ['5:30 AM', '7:00 PM'] },
      { day: 'Wednesday', slots: ['5:30 AM', '7:00 PM'] },
      { day: 'Saturday', slots: ['7:00 AM', '9:00 AM', '11:00 AM'] }
    ]
  },
  {
    name: 'Aisha Bennett',
    specializations: ['Functional Training', 'Rehabilitation', 'Pilates', 'Mobility'],
    experience: 10,
    certifications: ['NASM-CES', 'STOTT Pilates', 'FMS Level 2'],
    bio: 'Sports rehab specialist with a decade of experience. Works with athletes recovering from injuries to peak performers optimizing movement.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=aisha',
    rating: 5.0,
    reviewCount: 203,
    pricePerSession: 95,
    availability: [
      { day: 'Tuesday', slots: ['8:00 AM', '11:00 AM', '3:00 PM'] },
      { day: 'Thursday', slots: ['8:00 AM', '11:00 AM', '3:00 PM'] },
      { day: 'Friday', slots: ['9:00 AM', '1:00 PM'] }
    ]
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fitforge');
    console.log('Connected to MongoDB');

    await Trainer.deleteMany({});
    const createdTrainers = await Trainer.insertMany(trainers);
    console.log(`✅ Seeded ${createdTrainers.length} trainers`);

    // Create demo admin user
    const adminExists = await User.findOne({ email: 'admin@fitforge.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@fitforge.com',
        password: 'admin123',
        role: 'admin',
        subscription: { plan: 'premium', isActive: true }
      });
      console.log('✅ Admin user created: admin@fitforge.com / admin123');
    }

    // Create demo regular user
    const demoExists = await User.findOne({ email: 'demo@fitforge.com' });
    if (!demoExists) {
      await User.create({
        name: 'Alex Johnson',
        email: 'demo@fitforge.com',
        password: 'demo1234',
        role: 'user',
        subscription: { plan: 'premium', isActive: true },
        profile: {
          age: 28, gender: 'male', height: 180, weight: 82,
          goal: 'gain_muscle', fitnessLevel: 'intermediate',
          bio: 'Passionate about fitness and healthy living.'
        }
      });
      console.log('✅ Demo user created: demo@fitforge.com / demo1234');
    }

    console.log('🌱 Seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
