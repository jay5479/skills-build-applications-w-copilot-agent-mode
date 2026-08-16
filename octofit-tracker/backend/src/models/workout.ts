import mongoose, { Schema, type Document } from 'mongoose';

export interface IWorkout extends Document {
  name: string;
  focus: string;
  difficulty: string;
  createdAt: Date;
  updatedAt: Date;
}

const workoutSchema = new Schema<IWorkout>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    focus: { type: String, required: true, trim: true },
    difficulty: { type: String, required: true, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' }
  },
  { timestamps: true }
);

export const Workout = mongoose.models.Workout || mongoose.model<IWorkout>('Workout', workoutSchema);
