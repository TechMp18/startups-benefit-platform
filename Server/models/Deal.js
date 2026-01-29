const mongoose = require('mongoose');

const DealSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    discountCode: {
        type: String,
        required: [true, 'Please add a discount code'],
        select: false
    },
    link: {
        type: String,
        required: [true, 'Please add a link']
    },
    category: {
        type: String,
        enum: ['Cloud', 'Marketing', 'Productivity', 'Analytics', 'Other'],
        default: 'Other'
    },
    isLocked: {
        type: Boolean,
        default: false
    },
    logo: {
        type: String,
        default: 'no-photo.jpg'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Deal', DealSchema);
