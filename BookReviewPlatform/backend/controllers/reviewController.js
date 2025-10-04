const Review = require('../models/Review');
const { updateBookRating } = require('../utils/calcRating');
exports.createOrUpdateReview = async (req, res) => {
  try {
    const { bookId, rating, reviewText } = req.body;
    if (!bookId || !rating) return res.status(400).json({ message: 'bookId and rating required' });
    let review = await Review.findOne({ bookId, userId: req.user._id });
    if (review) {
      review.rating = rating;
      review.reviewText = reviewText;
      await review.save();
    } else {
      review = new Review({ bookId, userId: req.user._id, rating, reviewText });
      await review.save();
    }
    await updateBookRating(bookId);
    res.status(201).json(review);
  } catch (err) { console.error(err); if (err.code === 11000) return res.status(400).json({ message: 'You already reviewed this book' }); res.status(500).json({ message: 'Server error' }); }
};
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    if (!review.userId.equals(req.user._id)) return res.status(403).json({ message: 'Not authorized' });
    const bookId = review.bookId;
    await review.remove();
    await updateBookRating(bookId);
    res.json({ message: 'Review deleted' });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};
