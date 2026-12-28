const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
// define the user schema

const userSchema = new mongoose.Schema({

    name:{
        type: String,
        required: true,
        trim: true
    },

    email:{
        type: String,
        required:true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password:{
        type: String,
        required: true
    },

    role:{
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }
}, {timestamps: true});

userSchema.pre('save', async function () {

    if (!this.isModified('password')) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 12);

});

// create user model

const User = mongoose.model('User', userSchema);

//export the user model

module.exports = User;