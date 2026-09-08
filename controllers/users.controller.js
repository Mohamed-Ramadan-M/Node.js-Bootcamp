const asyncHandlerMiddleware = require("../middlewares/asyncHandlerMiddleware")
const User = require("../models/user.model")
const httpStatusText = require("../utils/httpStatusText")
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken');
const generateJWT = require("../utils/generateJWT")

const getAllUsers= asyncHandlerMiddleware(async (req, res) => {
        const query = req.query
        const limit = parseInt(query.limit) || 10
        const page = parseInt(query.page) || 1
        const skip = (page - 1) * limit

        const users = await User.find({} , {__v: 0 , password : 0}).limit(limit).skip(skip)

        res.json({status: httpStatusText.SUCCESS, data: {users}})
})

const register = asyncHandlerMiddleware( async (req , res) => {

    const {firstName, lastName, email, password , role } = req.body

    console.log(req.file);
    

    const oldUsers = await User.findOne({email : email})
    if(oldUsers){
        return res.status(400).json({status: httpStatusText.FAIL, data: "user already exist "})
    }

    //password hashing 
    const hashedPassword = await bcrypt.hash(password , 10)

    const newUser = new User({
        firstName,
        lastName,
        email,
        password : hashedPassword,
        role,
        avatar : req.file.filename
    })
    
    //create JWT token
    const token = await generateJWT({email :newUser.email , id:newUser._id , role : newUser.role } )
    newUser.token = token


    await newUser.save()
    res.status(201).json({status: httpStatusText.SUCCESS, data: {user: newUser}})

})

const login = asyncHandlerMiddleware(async (req ,res) => {
    const {email , password} = req.body

    if(!email && !password)
        return res.status(400).json({status: httpStatusText.FAIL, data: "email and password are required "})

    const user = await User.findOne({ email : email })
    const compare = await bcrypt.compare(password , user.password)

    if(user && compare ){

        const token = await generateJWT({email: user.email , id : user._id , role : user.role })
        res.status(200).json({status: httpStatusText.SUCCESS, data: {token}})
    }else{
        return res.status(500).json({status: httpStatusText.ERROR, data: "something wrong "})
    }
})


module.exports = {
    getAllUsers,
    register,
    login
}