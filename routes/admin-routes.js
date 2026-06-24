const express = require('express')
const authMiddleware = require('../middleware/auth-middleware')
const adminMiddleware = require('../middleware/admin-middleware')
const router = express.Router()


router.get('/welcome',authMiddleware,adminMiddleware,(req,res)=>{
    const {userID,userName,role} =req.userInfo
        res.json({
            message:'Welcome to admin page',
            _id : userID,
            userName,
        });
});

module.exports = router;