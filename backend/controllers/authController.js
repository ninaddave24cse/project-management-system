const User = require('../models/User');

const registerUser = async (req, res) => {
     try {
        const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: 'Please provide all required fields'
        });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        return res.status(400).json({
            message: 'User already exists'
        });
    }
const user = new User({
    name,
    email,
    password
});

await user.save();
return res.status(201).json({
    message: 'User registered successfully'
});

    } catch (error) {
        console.error('Registration error:', error);

        return res.status(500).json({
            message: 'Server error during registration'
        });
    }

};

module.exports = { registerUser };