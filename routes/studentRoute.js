const express = require('express');
const { createStudent } = require('../controllers/studentController');
const route = express.Router();

route.post('/', createStudent);

module.exports = route;