
require('dotenv').config();

const authMiddleware = require('./middleware/authMiddleware');
const authorizeRoles = require('./middleware/roleMiddleware');
const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');


const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Protected route
app.get('/api/protected', authMiddleware, (req, res) => {
    res.status(200).json({
        message: 'You have accessed a protected route',
        user: req.user
    });
});

app.get('/api/admin', authMiddleware, authorizeRoles('admin'), (req, res) => {
    res.status(200).json({
        message: 'Welcome, admin!',
        user: req.user
    });
});
// Routes
app.use('/api/auth', authRoutes);

// Connect to MongoDB
connectDB();

app.get('/', (req, res) => {
    res.send('Project Management System Backend is running!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
