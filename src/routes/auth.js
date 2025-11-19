const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.get('/register', (req, res) => {
    res.render('register');
});

router.get('/login', (req, res) => {
    res.render('login');
});

// Registration route
router.post('/register', async (req, res) => {
    const { username, password, email } = req.body;
    try {
        const newUser = new User({ username, password, email });
        await newUser.save();
        res.redirect('/login');
    } catch (err) {
        res.status(400).send('Error registering user: ' + err.message);
    }
});

// Login route
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.render('login', { error: 'Invalid username or password' });
        }
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.render('login', { error: 'Invalid username or password' });
        }
        req.session.userId = user._id;
        res.redirect('/dashboard');
    } catch (err) {
        res.status(500).send('Server error: ' + err.message);
    }
});

// Logout
router.post('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).send('Could not log out. Please try again.');
        }
        res.redirect('/login');
    });
});

module.exports = router;