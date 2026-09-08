const mongoose = require('mongoose');
const validator = require('validator');
const userRole = require('../utils/usersRole');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true,
        validate: {
            validator: validator.isEmail,
            message: 'Please enter a valid email'
        }
    },
    password: {
        type: String,
        required: true
    },
    token:{
        type: String
    },
    role:{
        type:String,
        enum:[userRole.ADMIN , userRole.USER , userRole.MANGER],
        default: userRole.USER
    },
    avatar:{
        type : String,
        default:'/uploads/profile.png'
    }

});

module.exports = mongoose.model("User", userSchema);