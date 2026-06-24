const cloudinary =require('../config/cludinary')


const uploadToCloudinary = async(filepath)=>{
    try {
        const result = await cloudinary.uploader.upload(filepath)
        return {
            url:result.secure_url,
            publicId : result.public_id
        }
    } catch (error) {
        console.error('Error while uploaing to cloudinary',error);
        throw new Error('Error while uploaing to cloudinary')
    }
}

module.exports = {uploadToCloudinary}