const express = require('express');
const bookController = require('../controllers/bookController');
const checkExist = require('../middlewares/checkExist');
const { createBookValidationRules, validateIdParam ,validate } = require('../validators/bookValidator');
const router = express.Router();

// Get all books
router.get('/', bookController.getAllBooks);

// Get a book by ID
router.get('/:id', validateIdParam, checkExist('book'), validate, bookController.getBookById);

// Create a new book
router.post('/', createBookValidationRules, validate, bookController.createBook);

// Update a book by ID
router.put('/:id', validateIdParam, checkExist('book'), createBookValidationRules, validate, bookController.updateBook);

// Delete a book by ID
router.delete('/:id', validateIdParam, checkExist('book'), bookController.deleteBookById);

// Delete all books
router.delete('/', bookController.deleteAllBooks);

module.exports = router;
