
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config()

// All register users

const allUsers = async (req,res)=>{
    try {
        const registerUsers = await User.find({})
        if(registerUser){
            res.status(200).json({
                success:true,
                message:'Successfully fetched all registered users',
                data:registerUsers
            })
        }else{
            res.status(400).json({
                success:false,
                message:'Unable to fetched user! please try again later.'
            })
        }
    } catch (error) {
        console.log("Error :",error)
        res.status(500).json({
            success:false,
            message:'something went wrong'
        })
    }
}

//register controller

const registerUser = async (req,res)=>{
    try {
        //user information from our req body
        const {username,email,password,role} = req.body;
        // check if the user is already exist in our db
        const checkExistingUser = await User.findOne({$or:[{username},{email}]});
        if(checkExistingUser){
            return res.status(400).json({
                success:false,
                message:'User is already exists with the same username or email. please try with a different username or email'
            })
        }

        //hash the user password

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        // create a new user

        const newlyCreatedUser = new User({
            username,
            email,
            password:hashedPassword,
            role:role
        });

        // const newlyCreatedUser = await User.create({
        //     username,
        //     email,
        //     password:hashedPassword,
        //     role:role
        // })

        await newlyCreatedUser.save();

        if(newlyCreatedUser){
            res.status(201).json({
                success:true,
                message:'User registered successfully'
            })
        }else{
            res.status(400).json({
                success:false,
                message:'Unable to register user! please try again later.'
            })
        }
        } catch (error) {
        console.log("Error :",error)
        res.status(500).json({
            success:false,
            message:'something went wrong'
        })
        
    }
}


//login controller

const loginUser =async (req,res)=>{
    try {
        const {username,password} = req.body;

        //find if the current user is exists in db
        const user = await User.findOne({username});
        if(!user){
            return res.status(400).json({
                success:false,
                message:'Invalid credentials!'
            })
        }
        //checking logging
        const checkingInfo = await bcrypt.compare(password,user.password);
        if(!checkingInfo){
            res.status(400).json({
                success:false,
                message:'Invalid credentials!'
            });
        }

        // token creation 
        const accessToken = jwt.sign(
            {
                userId:user._id,
                userName:user.username,
                role:user.role
            },
            process.env.JWT_SECRET_KEY,
            {
                expiresIn:'1h',
            }
        );

        res.status(200).json({
            success:true,
            message:'Logged in successful',
            accessToken
        })

        
    } catch (error) {
        console.log("Error :",error)
        res.status(500).json({
            success:false,
            message:'something went wrong'
        })
    }
};

//Change password

const changePassword = async(req,res)=>{
    try {
        const userId =  req.userInfo.userId
        
        //extract old and new password

        const {oldPassword,newPassword} =  req.body

        //find the current logged in user

        const user = await User.findById(userId)
        if(!user){
            return res.status(400).json({
                success:false,
                message:'User not found'
            })
        }

        // check if the old password is correct 

        const isPasswordMatch = await bcrypt.compare(oldPassword,user.password)
        if(!isPasswordMatch){
            return res.status(400).json({
                success:false,
                message:'Password does not match to previous password! try again...'
            });
        };

        //hash the new password

        const salt = await bcrypt.genSalt(10)
        const newHashPassword =await bcrypt.hash(newPassword,salt)


        //update the user password

        user.password = newHashPassword

        await user.save();

        res.status(200).json({
            success:true,
            message:'Password changed successfully',
        })


    } catch (error) {
        console.log("Error :",error)
        res.status(500).json({
            success:false,
            message:'something went wrong'
        })
    }
}

module.exports = {loginUser,registerUser,allUsers,changePassword}