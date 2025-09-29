const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    reviews: {
        type: [String],
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
}, {timeStamps:true})

module.exports = mongoose.model('Review', reviewSchema);