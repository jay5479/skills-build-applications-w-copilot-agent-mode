import express from 'express';
import { connectToDatabase } from './config/database.js';

const app = express();
const port = 8000;

const getApiBaseUrl = (): string => {
  const codespaceName = process.env.CODESPACE_NAME;
  return codespaceName ? `https://${codespaceName}-8000.app.github.dev` : 'http://localhost:8000';
};

const users = [
  { id: 1, name: 'Ava Martinez', email: 'ava@example.com', teamId: 1, fitnessScore: 96 },
  { id: 2, name: 'Leo Chen', email: 'leo@example.com', teamId: 2, fitnessScore: 91 }
];

const teams = [
  { id: 1, name: 'Storm Squad', members: 5, wins: 8 },
  { id: 2, name: 'Trail Blazers', members: 4, wins: 6 }
];

const activities = [
  { id: 1, userId: 1, type: 'Run', duration: 35, distance: 5.2 },
  { id: 2, userId: 2, type: 'Workout', duration: 45, distance: 0 }
];

const leaderboard = [
  { rank: 1, name: 'Ava Martinez', points: 1240 },
  { rank: 2, name: 'Leo Chen', points: 1185 }
];

const workouts = [
  { id: 1, name: 'Cardio Circuit', focus: 'Endurance', difficulty: 'Medium' },
  { id: 2, name: 'Core Burn', focus: 'Strength', difficulty: 'Hard' }
];

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'octofit-backend', port });
});

app.get('/api/config', (_req, res) => {
  res.json({
    apiBaseUrl: getApiBaseUrl(),
    codespaceName: process.env.CODESPACE_NAME || null,
    port
  });
});

app.get(['/api/users', '/api/users/'], (_req, res) => {
  res.json(users);
});

app.post(['/api/users', '/api/users/'], (req, res) => {
  const user = { id: Date.now(), ...req.body };
  users.push(user);
  res.status(201).json(user);
});

app.get(['/api/teams', '/api/teams/'], (_req, res) => {
  res.json(teams);
});

app.post(['/api/teams', '/api/teams/'], (req, res) => {
  const team = { id: Date.now(), ...req.body };
  teams.push(team);
  res.status(201).json(team);
});

app.get(['/api/activities', '/api/activities/'], (_req, res) => {
  res.json(activities);
});

app.post(['/api/activities', '/api/activities/'], (req, res) => {
  const activity = { id: Date.now(), ...req.body };
  activities.push(activity);
  res.status(201).json(activity);
});

app.get(['/api/leaderboard', '/api/leaderboard/'], (_req, res) => {
  res.json(leaderboard);
});

app.get(['/api/workouts', '/api/workouts/'], (_req, res) => {
  res.json(workouts);
});

app.post(['/api/workouts', '/api/workouts/'], (req, res) => {
  const workout = { id: Date.now(), ...req.body };
  workouts.push(workout);
  res.status(201).json(workout);
});

app.listen(port, async () => {
  const connected = await connectToDatabase();

  if (connected) {
    console.log(`Connected to MongoDB and listening on ${getApiBaseUrl()}`);
  } else {
    console.log(`Express server listening on ${getApiBaseUrl()} without MongoDB connection`);
  }
});
