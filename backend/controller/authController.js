const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

// Helper function to hash passwords (not used here, but needed for signup)
const hashPassword = async (password) => {
    const saltRounds = 10;
    const salt = await bcrypt.genSalt(saltRounds);
    return await bcrypt.hash(password, salt);
};

exports.login = async (req, res) => {
    const { username, password } = req.body;

    // Check if username and password are provided
    if (!username || !password) {
        return res.status(400).json({ success: false, message: 'Username and password are required' });
    }

    try {
        // Query the database for the user by username
        const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);

        // Log the query result for debugging
        console.log('Database query result:', rows);

        // If no user is found, return an error
        if (rows.length === 0) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Extract the user data from the result
        const user = rows[0];
        console.log('User password from DB:', user.password); // Log the password from DB

        // Check if the password exists in the database
        if (!user.password) {
            return res.status(500).json({ success: false, message: 'Password not found in the database' });
        }

        // Log the entered password and the stored password hash for comparison
        console.log('Entered password:', password);
        console.log('Stored password hash:', user.password);

        // Compare the entered password with the hashed password from the database using bcrypt
        const match = await bcrypt.compare(password, user.password);
        console.log('Password match result:', match); // Log the result of the comparison

        if (match) {
            // If the password matches, generate a JWT token
            const token = jwt.sign(
                { id: user.id, username: user.username, roleId: user.role },
                process.env.JWT_SECRET,  // Secret key from environment variables
                { expiresIn: process.env.JWT_EXPIRES_IN }  // Token expiration time
            );

            // Determine the redirect URL based on the user role
            const roleRedirect = user.role === 'admin' ? '/admin/dashboard' : '/users/products';

            // Respond with success, token, and redirect URL
            return res.status(200).json({
                success: true,
                message: 'Login successful',
                token,
                redirect: roleRedirect,  // Send the role-based redirect URL
            });
        } else {
            // If the password doesn't match, return an invalid credentials error
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
    } catch (error) {
        console.error('Error during login:', error);
        return res.status(500).json({ success: false, message: error.message || 'Internal server error' });
    }
};

// Signup function
exports.signup = async (req, res) => {
    const { username, password, role } = req.body;

    // Validate required fields
    if (!username || !password || !role) {
        return res.status(400).json({ success: false, message: 'Username, password, and role are required' });
    }

    try {
        // Hash the password before saving it to the database
        const hashedPassword = await hashPassword(password);

        // Check if the username already exists
        const [existingUser] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        if (existingUser.length > 0) {
            return res.status(400).json({ success: false, message: 'Username already exists' });
        }

        // Insert user into the database
        await db.query('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', [username, hashedPassword, role]);

        // Determine the redirect based on the role
        const roleRedirect = role === 'admin' ? '/admin/dashboard' : '/users/products';

        return res.status(201).json({
            success: true,
            message: 'User created successfully',
            redirect: roleRedirect, // Send the redirect URL
        });
    } catch (error) {
        console.error('Error during signup:', error);
        return res.status(500).json({ success: false, message: error.message || 'Internal server error' });
    }
};