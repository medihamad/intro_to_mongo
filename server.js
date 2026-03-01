const express = require('express');
const app = express();
require('dotenv').config();
const mongoose = require('mongoose');
const connectDb = require('./config/db');
const studentRoute = require('./routes/studentRoute');



app.use(express.json());

connectDb();

app.get('/', (req, res)=>{
    res.status(200).json({
        message: 'server is up and running'
    })
})

app.use('/api/student', studentRoute);

app.listen(process.env.PORT, ()=>{
    console.log('listening on port ', process.env.PORT);
})