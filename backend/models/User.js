// P:/Gamify/backend/models/User.js

const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    // CHANGED: Reverted from 'username' back to 'name'
    name: {
        type: String,
        required: [true, 'Please add a name'],
        trim: true
        // REMOVED: unique: true, as multiple children can have the same name.
    },
    classLevel: {
        type: Number,
        required: [true, 'Please add a class level']
    },
    password: {
        type: String,
        required: [true, 'Please add a password'],
        minlength: 6,
        select: false // Hides password from being sent in normal queries
    }
}, {
    timestamps: true
});

UserSchema.methods.matchPassword = async function (enteredPassword) {
    return enteredPassword === this.password;
};

module.exports = mongoose.model('User', UserSchema);