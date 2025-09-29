const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { uploadReviews, getReviewById, getAllReviewsByUser, deleteReviewSet, analyzeReviewSet } = require('../controllers/reviewController');

router.post('/reviews/upload', auth, uploadReviews);
router.get('/reviews/:id',  auth, getReviewById);
router.get('/reviews', auth, getAllReviewsByUser);
router.delete('/reviews/:id', auth, deleteReviewSet);
router.post('/analyze/:id', auth, analyzeReviewSet);

module.exports = router;