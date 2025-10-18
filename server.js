import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json()); // Lire les données JSON

// Routes
app.use('/api/users', userRoutes);
console.log('Routes utilisateurs montées.');

// Route test
app.get('/', (req, res) => {
  res.send('✅ API MaPara est en ligne');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
});
