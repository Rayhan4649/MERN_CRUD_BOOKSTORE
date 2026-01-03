const express = require('express');
const router = express.Router();
const {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
} = require('../controllers/bookController');

// @route   GET /api/books
// @desc    Get all books
// @access  Public
router.get('/', getAllBooks);

// @route   GET /api/books/:id
// @desc    Get single book by ID
// @access  Public
router.get('/:id', getBookById);

// @route   POST /api/books
// @desc    Create a new book
// @access  Public
router.post('/', createBook);

// @route   PUT /api/books/:id
// @desc    Update a book
// @access  Public
router.put('/:id', updateBook);

// @route   DELETE /api/books/:id
// @desc    Delete a book
// @access  Public
router.delete('/:id', deleteBook);

module.exports = router;

