const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');

// @route   POST api/enquiries
// @desc    Create a new enquiry
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, reason, message } = req.body;

        const newEnquiry = new Enquiry({
            name,
            email,
            phone,
            reason,
            message
        });

        const enquiry = await newEnquiry.save();
        res.json(enquiry);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/enquiries
// @desc    Get all enquiries
// @access  Public (Should be protected in production)
router.get('/', async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({ createdAt: -1 });
        res.json(enquiries);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PATCH api/enquiries/:id
// @desc    Update enquiry details
// @access  Public (Should be protected)
router.patch('/:id', async (req, res) => {
    try {
        const { name, email, phone, reason, message, status } = req.body;
        let enquiry = await Enquiry.findById(req.params.id);

        if (!enquiry) {
            return res.status(404).json({ msg: 'Enquiry not found' });
        }

        // Update fields if they are provided in the request body
        if (name) enquiry.name = name;
        if (email) enquiry.email = email;
        if (phone) enquiry.phone = phone;
        if (reason) enquiry.reason = reason;
        if (message) enquiry.message = message;
        if (status) enquiry.status = status;

        await enquiry.save();
        res.json(enquiry);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Enquiry not found' });
        }
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/enquiries/:id
// @desc    Delete an enquiry
// @access  Public (Should be protected)
router.delete('/:id', async (req, res) => {
    try {
        const enquiry = await Enquiry.findById(req.params.id);

        if (!enquiry) {
            return res.status(404).json({ msg: 'Enquiry not found' });
        }

        await enquiry.deleteOne();
        res.json({ msg: 'Enquiry removed' });
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Enquiry not found' });
        }
        res.status(500).send('Server Error');
    }
});

module.exports = router;
