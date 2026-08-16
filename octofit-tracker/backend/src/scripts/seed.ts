import mongoose from 'mongoose';
import { Activity } from '../models/activity.js';
import { Leaderboard } from '../models/leaderboard.js';
import { Team } from '../models/team.js';
import { User } from '../models/user.js';
import { Workout } from '../models/workout.js';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);
    console.log('Connected to octofit_db');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      Leaderboard.deleteMany({}),
      Workout.deleteMany({})
    ]);

    const teams = await Team.insertMany([
      { name: 'Storm Squad', members: 5, wins: 8 },
      { name: 'Trail Blazers', members: 4, wins: 6 },
      { name: 'Velocity Vets', members: 6, wins: 10 }
    ]);

    const createdUsers = await User.insertMany([
      { name: 'Ava Martinez', email: 'ava.martinez@octofit.com', teamId: teams[0]._id, fitnessScore: 96 },
      { name: 'Leo Chen', email: 'leo.chen@octofit.com', teamId: teams[1]._id, fitnessScore: 91 },
      { name: 'Maya Patel', email: 'maya.patel@octofit.com', teamId: teams[2]._id, fitnessScore: 88 },
      { name: 'Noah Johnson', email: 'noah.johnson@octofit.com', teamId: teams[0]._id, fitnessScore: 84 }
    ]);

    await Activity.insertMany([
      { userId: createdUsers[0]._id, type: 'Run', duration: 35, distance: 5.2 },
      { userId: createdUsers[1]._id, type: 'Workout', duration: 45, distance: 0 },
      { userId: createdUsers[2]._id, type: 'Bike', duration: 40, distance: 12.1 },
      { userId: createdUsers[3]._id, type: 'Strength', duration: 50, distance: 0 }
    ]);

    await Leaderboard.insertMany([
      { userId: createdUsers[0]._id, name: 'Ava Martinez', points: 1240, rank: 1 },
      { userId: createdUsers[1]._id, name: 'Leo Chen', points: 1185, rank: 2 },
      { userId: createdUsers[2]._id, name: 'Maya Patel', points: 1128, rank: 3 },
      { userId: createdUsers[3]._id, name: 'Noah Johnson', points: 1094, rank: 4 }
    ]);

    await Workout.insertMany([
      { name: 'Cardio Circuit', focus: 'Endurance', difficulty: 'Medium' },
      { name: 'Core Burn', focus: 'Strength', difficulty: 'Hard' },
      { name: 'Sunrise Walk', focus: 'Recovery', difficulty: 'Easy' }
    ]);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
