import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './db.js';
import authRoutes from './routes/auth.js';

dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parses JSON body requests
// ... imports
import goalRoutes from './routes/goals.js'; // Add this

// ... middleware setup

app.use('/api/auth', authRoutes);
app.use('/api/goals', goalRoutes); // Add this

// ... app.listen

// Routes
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));