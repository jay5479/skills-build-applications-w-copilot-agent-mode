import mongoose from 'mongoose';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
export const connectToDatabase = async () => {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        return true;
    }
    catch (error) {
        console.error('Unable to connect to octofit_db. Continuing without database for local API testing.', error);
        return false;
    }
};
mongoose.connection.on('error', console.error.bind(console, 'connection error:'));
