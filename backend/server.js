import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import petRoutes from './routes/petRoutes.js';
import sightingRoutes from './routes/sightingRoutes.js';
import matchRoutes from './routes/matchRoutes.js';
import authRoutes from './routes/authRoutes.js';
import communityRoutes from './routes/communityRoutes.js';
import adoptionRoutes from './routes/adoptionRoutes.js';
import rescueRoutes from './routes/rescueRoutes.js';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.set('io', io);

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'petfinder-api' }));
app.use('/api/auth', authRoutes);
app.use('/api/pets', petRoutes);
app.use('/api/sightings', sightingRoutes);
app.use('/api/match', matchRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/adoption', adoptionRoutes);
app.use('/api/rescue', rescueRoutes);

io.on('connection', (socket) => {
  socket.emit('connected', { message: 'PetFinder alerts connected' });
});

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/petfinder');
    console.log('MongoDB connected');
  } catch (error) {
    console.warn('MongoDB unavailable; API will still start for demo routes:', error.message);
  }
  httpServer.listen(port, () => console.log(`PetFinder API running on ${port}`));
}

start();
