const express = require('express');
const Deal = require('../models/Deal');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id);
            next();
        } catch (error) {
            res.status(401).json({ msg: 'Not authorized' });
        }
    } else {
        res.status(401).json({ msg: 'Not authorized' });
    }
};

router.get('/', async (req, res) => {
    try {
        const deals = await Deal.find();
        const cleanDeals = deals.map(deal => {
            const d = deal.toObject();
            if (d.isLocked) {
                delete d.discountCode;
                delete d.link;
            }
            return d;
        });
        res.json({ success: true, count: cleanDeals.length, data: cleanDeals });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

router.post('/', protect, async (req, res) => {
    try {
        const deal = await Deal.create(req.body);
        res.status(201).json({ success: true, data: deal });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const deal = await Deal.findById(req.params.id);
        if (!deal) return res.status(404).json({ success: false, msg: 'Deal not found' });
        res.json({ success: true, data: deal });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

router.post('/:id/claim', protect, async (req, res) => {
    try {
        const deal = await Deal.findById(req.params.id);
        if (!deal) return res.status(404).json({ success: false, msg: 'Deal not found' });
        const user = await User.findById(req.user.id);

        // Check for verification on locked deals
        if (deal.isLocked && !user.isVerified) {
            return res.status(403).json({ success: false, msg: 'Account verification required for locked deals.' });
        }

        if (user.claimedDeals.includes(deal._id)) return res.status(400).json({ success: false, msg: 'Deal already claimed' });
        user.claimedDeals.push(deal._id);
        await user.save();
        res.json({ success: true, msg: 'Deal claimed!', code: deal.discountCode, link: deal.link });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
