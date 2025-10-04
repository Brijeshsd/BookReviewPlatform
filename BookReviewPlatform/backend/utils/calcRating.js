const Book = require('../models/Book');
const Review = require('../models/Review');
async function updateBookRating(bookId) {
  const agg = await Review.aggregate([
    { $match: { bookId: bookId } },
    { $group: { _id: '$bookId', avg: { $avg: '$rating' }, count: { $sum: 1 } } }
  ]);
  if (agg.length > 0) {
    const { avg, count } = agg[0];
    await Book.findByIdAndUpdate(bookId, { avgRating: Math.round(avg * 10) / 10, reviewCount: count });
  } else {
    await Book.findByIdAndUpdate(bookId, { avgRating: 0, reviewCount: 0 });
  }
}
module.exports = { updateBookRating };
