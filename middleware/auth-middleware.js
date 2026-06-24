const jwt =require('jsonwebtoken')
require('dotenv').config()

const authMiddleware = (req,res,next)=>{
    const authHeader = req.headers['authorization'];
    const token = authHeader.split(" ")[1];
    if(!token){
        return res.status(401).json({
            success:false,
            message:'Access denied. No token provided. Please login to continue'
        })
    }

    // decode this token

    try {
        const decodedToken = jwt.verify(token,process.env.JWT_SECRET_KEY);

        // This is important because it is used to send the token to the frontend. so that we can use whenever we want
        req.userInfo = decodedToken;

        next();
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Access denied. No token provided. Please login to continue'
        });
    }
}

module.exports = authMiddleware