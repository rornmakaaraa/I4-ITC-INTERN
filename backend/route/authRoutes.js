const express = require('express');
const { login, signup } = require('../controller/authController');
const { verifyToken } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.post('/login', login);
router.post('/signup', signup);

// Protected routes (Require valid JWT)
router.get('/dashboard', verifyToken, (req, res) => {
    res.status(200).json({ success: true, message: 'Welcome to the dashboard!' });
});

router.get('/product', verifyToken, (req, res) => {
    res.status(200).json({ success: true, message: 'Welcome to the product page!' });
});

module.exports = router;