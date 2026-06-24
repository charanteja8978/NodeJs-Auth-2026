require('dotenv').config
const mongoDb_URL = process.env.mongoDb_URL
const mongoose =require('mongoose');

const connectToDb = async function(){
    try {
        await mongoose.connect(mongoDb_URL)
        console.log('Database is connected successfully')
    } catch (error) {
        console.log("Database connection lost :",error)
        process.exit(1)
    }
}

module.exports = connectToDb;