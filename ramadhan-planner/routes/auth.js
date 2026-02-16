// import express
const express = require('express');

// init express router
const router = express.Router();

// import auth controller
const authController = require('../controllers/authController');

// import validate register and login
const { validateRegister, validateLogin } = require('../utils/validators/auth');

// define route for register
router.post('/register', validateRegister, authController.register);

// define route for login
router.post('/login', validateLogin, authController.login);

// export router
module.exports = router;
