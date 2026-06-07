const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/UserModel');
require('dotenv').config();

const registerUser = async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;

        // Validate input (you can add more validation as needed)
        if (!firstName || !email || !password) {
            return res.status(400).json({ message: 'First name, email, and password are required' });
        }

        // validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: 'Invalid email format' });
        }

        // Validate password strength (at least 8 characters)
        if (password.length < 8) {
            return res.status(400).json({ message: 'Password must be at least 8 characters long' });
        }

        // Check if the email is already registered (you can implement this in the User model)
        const existingUser = await User.findUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ message: 'Email is already registered' });
        }

        // hash the password before storing (you can use bcrypt or any hashing library)
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            firstName,
            lastName,
            email,
            password: hashedPassword
        }

        const registeredUser = await User.registerUser(newUser);
        res.status(201).json({
            message: 'User registered successfully',
            user: registeredUser
        });
    } catch (error) {
        res.status(500).json({ message: 'An error occurred', error: error.message });
    }
    
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        // Find user by email
        const user = await User.findUserByEmail(email);
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        // Compare the provided password with the stored hashed password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        // Generate a token (you can use JWT or any token generation method)
        const token = jwt.sign({ userId: user.uid }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.status(200).json({
            message: 'Login successful',
            token
        });
    } catch (error) {
        res.status(500).json({ message: 'An error occurred', error: error.message });
    }
}


module.exports = {
    registerUser, loginUser
}