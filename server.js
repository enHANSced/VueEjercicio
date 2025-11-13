require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;
const connectDB = require('./src/infrastructure/database');
const personaRoutes = require('./src/app/routes/personaRoutes');

// Connect to the database
connectDB();

// Middleware
app.use(cors()); // Enable CORS for Nuxt.js frontend
app.use(express.json());

// Routes
app.use('/api/personas', personaRoutes);

// Simple health endpoint to observe DB status without crashing the app
app.get('/health', (req, res) => {
    const states = ["disconnected", "connected", "connecting", "disconnecting", "unauthorized", "unknown"];
    const dbStateIndex = mongoose.connection.readyState;
    res.json({
        status: 'ok',
        dbState: states[dbStateIndex] || dbStateIndex
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
