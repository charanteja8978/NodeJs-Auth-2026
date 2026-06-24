require('dotenv').config()

const express = require('express')
const connectToDb =require("./Database/db");

const authRoutes= require("./routes/auth-routes")
const homeRoutes = require('./routes/home-routes.js')
const adminRoutes = require('./routes/admin-routes.js')
const uploadImageRouters = require('./routes/image-routes.js')

connectToDb()


const PORT = process.env.PORT || 3000

const app =express()

//middlewares
app.use(express.json())
app.use('/api/auth',authRoutes)
app.use('/api/home',homeRoutes)
app.use('/api/admin',adminRoutes)
app.use('/api/image',uploadImageRouters)

app.get('/',(req,res)=>{
    res.send('<h1>Welcome to the authentication lesson</h1>')
});



app.listen(PORT,()=>{
    console.log(`Server is running on the port :${PORT}`)
});