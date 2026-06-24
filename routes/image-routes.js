const express = require('express')
const authMiddleware = require('../middleware/auth-middleware')
const adminMiddleware = require('../middleware/admin-middleware')
const uploadMiddleware = require('../middleware/upload-middleware')
const {uploadImageController,fetchImagesController,deleteImageController}= require('../controlleres/image-controller')

const router = express.Router();

//upload the image
router.post('/upload',authMiddleware,uploadMiddleware.single('image'),uploadImageController)


//to get all the images
router.get('/get',authMiddleware,fetchImagesController)

// to delete the image

router.delete('/:id',authMiddleware,deleteImageController)


module.exports=router