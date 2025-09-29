const Review = require('../models/Review');
const axios = require('axios');

const uploadReviews = async (req, res) => {
    try {
        const reviews = req.body.reviews;
        if (!reviews || !Array.isArray(reviews) || reviews.length == 0) {
            return res.status(400).json({ message: 'Reviews must be a non-empty array.' });
        }
        
        const userId = req.user ? req.userId : null;

        const newReviewSet = await Review.create({reviews, user: userId});

        res.status(200).json({message: 'Reviews upload successfully', id: newReviewSet._id});
    }
    catch(err){
        res.status(500).json({message: 'Server error: ', error: err.message});
    }
};

const getReviewById = async(req, res) => {
    try{
        const {id} = req.params;
        const reviewSet = Review.findById(id);

        if(!reviewSet){
            return res.status(404).json({message: 'Review set not found'});
        }

        res.status(200).json(reviewSet);
    }
    catch(err){
        res.status(500).json({message: 'Server error: ', error: err.message});
    }
};

const getAllReviewsByUser = async(req, res) => {
    try{
        const userId = req.user._id;
        const reviewSets = await Review.find({user: userId});
        res.status(200).json(reviewSets);
    }
    catch(err){
        res.status(500).json({message: 'Server error', error: err.message});
    }
};

const deleteReviewSet = async(req, res) => {
    try{
        const {id} = req.params;
        await Review.findByIdAndDelete(id);
        res.status(200).json({message: 'Review deleted successfully'});
    }
    catch(err){
        res.status(500).json({message: 'Server error', error: err.message});
    }
};

const analyzeReviewSet = async(req, res) => {
    try{
        const {id} = req.params;
        const reviewSet = Review.findById(id);

        if(!reviewSet){
            return res.status(404).json({ message: 'Review set not found' });
        }

        const flaskResponse = await axios.post(ML_SERVICE_PORT, {reviews: reviewSet.reviews});

        res.status(200).json(flaskResponse.data);
    }
    catch(err){
        res.status(500).json({message: 'Server error', error: err.message});
    }
};

module.exports = {uploadReviews, getReviewById, getAllReviewsByUser, deleteReviewSet, analyzeReviewSet};