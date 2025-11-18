const jwt = require('jsonwebtoken');

exports.verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1]; // Get token from "Bearer <token>"
    if (!token) {
        return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verify token using secret key
        req.user = decoded; // Attach decoded payload to the request
        next(); // Proceed to next middleware or route handler
    } catch (error) {
        res.status(401).json({ success: false, message: 'Invalid or expired token.' });
    }
};