

const adminMiddleware = (req,res,next)=>{
    if(req.userInfo.role !== 'admin'){
        res.status(404).json({
            success:false,
            message:'Access denied! Required admin access.'
        });
    };
    next()
}

module.exports = adminMiddleware