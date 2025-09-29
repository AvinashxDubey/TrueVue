const express = require('express');
const { signup, login, getProfile, signupValidation, loginValidation } = require('../controllers/authController');
const router = express.Router();
const auth = require('../middleware/authMiddleware');

router.post('/signup', signupValidation, signup);

router.post('/login', loginValidation, login);

router.get('/user/profile', auth, getProfile);

module.exports = router;