const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { 
        type: String, 
        required: true, 
        trim: true, 
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address']
    },
    message: { type: String, required: true, trim: true, minlength: 5 },
}, { timestamps: true }); // automatically adds createdAt & updatedAt

const Message = mongoose.model('Message', messageSchema);

module.exports = Message;
