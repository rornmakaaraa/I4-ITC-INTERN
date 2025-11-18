const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./route/authRoutes');
const projectRoutes = require('./route/projectRoutes');
const teamRoutes = require('./route/teamRoutes');
const dashboardRoutes = require('./route/dashboardRoutes');
const userRoutes = require('./route/userRoutes');

const app = express();

// Set port from environment variables or default to 8000
const port = process.env.PORT || 8000;

// Middlewares
app.use(cors()); // Enable CORS
app.use(bodyParser.json()); // Parse incoming JSON requests
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/auth', authRoutes); // Authentication routes
app.use('/api/projects', projectRoutes); // Projects routes
app.use('/api/teams', teamRoutes); // Teams routes
app.use('/api/dashboard', dashboardRoutes); // Dashboard routes
app.use('/api/users', userRoutes); // User routes
// pp.use('/api/usermanage', userRoutes);

// JWT Middleware for protected routes
const { verifyToken } = require('./middleware/authMiddleware');

app.get('/api/protected', verifyToken, (req, res) => {
    res.status(200).json({ success: true, message: 'This is a protected route' });
});

// Error handling middleware for unsupported routes
app.use((req, res, next) => {
    res.status(404).json({ success: false, message: 'Route not found' });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});