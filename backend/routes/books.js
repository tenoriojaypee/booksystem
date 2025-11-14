const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const auth = require('../middleware/auth');
const role = require('../middleware/role');


// Public: list books
router.get('/', async (req, res) => {
const books = await Book.find().sort({ createdAt: -1 });
res.json(books);
});


// Admin: add book
router.post('/', auth, role(['admin']), async (req, res) => {
const { title, author, description } = req.body;
try {
const book = new Book({ title, author, description });
await book.save();
res.status(201).json(book);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
});


module.exports = router;