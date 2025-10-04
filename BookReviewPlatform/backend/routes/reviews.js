const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createOrUpdateReview, deleteReview } = require('../controllers/reviewController');
router.post('/', auth, createOrUpdateReview);
router.delete('/:id', auth, deleteReview);
module.exports = router;
