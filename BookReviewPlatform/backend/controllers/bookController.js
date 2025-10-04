const Book = require('../models/Book');
const Review = require('../models/Review');
exports.createBook = async (req, res) => {
  try {
    const { title, author, description, genre, year } = req.body;
    const book = new Book({ title, author, description, genre, year, addedBy: req.user._id });
    await book.save();
    res.status(201).json(book);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};
exports.getBooks = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const skip = (page - 1) * limit;
    const query = {};
    if (req.query.search) {
      const s = req.query.search;
      query.$or = [ { title: { $regex: s, $options: 'i' } }, { author: { $regex: s, $options: 'i' } } ];
    }
    if (req.query.genre) query.genre = req.query.genre;
    const total = await Book.countDocuments(query);
    const books = await Book.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).populate('addedBy', 'name');
    res.json({ books, total, page, pages: Math.ceil(total / limit) });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('addedBy', 'name email');
    if (!book) return res.status(404).json({ message: 'Book not found' });
    const reviews = await Review.find({ bookId: book._id }).populate('userId', 'name');
    res.json({ book, reviews });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};
exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (!book.addedBy.equals(req.user._id)) return res.status(403).json({ message: 'Not authorized' });
    const { title, author, description, genre, year } = req.body;
    book.title = title ?? book.title;
    book.author = author ?? book.author;
    book.description = description ?? book.description;
    book.genre = genre ?? book.genre;
    book.year = year ?? book.year;
    await book.save();
    res.json(book);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (!book.addedBy.equals(req.user._id)) return res.status(403).json({ message: 'Not authorized' });
    await book.remove();
    await Review.deleteMany({ bookId: book._id });
    res.json({ message: 'Book removed' });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};
