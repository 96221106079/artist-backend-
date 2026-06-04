const mongoose = require('mongoose');
const { Schema } = mongoose; 

const userSchema = new Schema({
    username: String,
    email: String,
    password: String,
    role:{
        type: String,
        default: "user",
        enum:['admin' , 'moderator', 'user']
    }
}, { timestamps: true });

const User = mongoose.model('User', userSchema); 

module.exports = User;