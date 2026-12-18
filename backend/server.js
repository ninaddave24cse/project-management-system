require('dotenv').config()

const express = require('express')
const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)

// Connect to MongoDB
connectDB()

app.get('/', (req, res) => {
    res.send('Project Management System Backend is running!')
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})