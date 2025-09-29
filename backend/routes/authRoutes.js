const express = require('express');
const { signup, login, profile } = require('../controllers/authController');
const router = express.Router();
const auth = require('../middleware/authMiddleware');

router.post('/signup', signup);

router.post('/login', login);

router.get('/user/profile', auth, profile);

module.exports = router;