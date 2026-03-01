const mongoose = require('mongoose');

async function connectDB(){

    try{
        await mongoose.connect(process.env.MONGO_URI)
       
        console.log('connected');
    }
    catch(err){
        console.log('connection failed', err.message);
        proces.exit(1)
    }
}

module.exports = connectDB;