import express from 'express';
import { connectToDatabase } from './config/database.js';
const app = express();
const port = Number(process.env.PORT || 8000);
app.use(express.json());
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'octofit-backend' });
});
app.listen(port, async () => {
    await connectToDatabase();
    console.log(`Backend server listening on http://localhost:${port}`);
});
