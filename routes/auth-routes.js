const express = require('express')
const  {loginUser,registerUser,allUsers,changePassword} = require('../controlleres/auth-controller')
const authMiddleware = require('../middleware/auth-middleware')


const router = express.Router()

router.get('/get',allUsers)

router.post('/register',registerUser);
router.post('/login',loginUser)
router.post("/change-password",authMiddleware,changePassword)

module.exports =router