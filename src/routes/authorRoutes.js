const express = require('express');
const authorController = require('../controllers/authorController');
const checkExist = require('../middlewares/checkExist');
const { createAuthorValidationRules, validateIdParam, validate } = require('../validators/authorValidator');
const router = express.Router();

// Get all authors
router.get('/', authorController.getAllAuthors);

// Get an author by ID
router.get('/:id', validateIdParam, checkExist('author'), validate, authorController.getAuthorById);

// Create a new author
router.post('/', createAuthorValidationRules, validate, authorController.createAuthor);

// Update an author by ID
router.put('/:id', validateIdParam, checkExist('author'), createAuthorValidationRules, validate, authorController.updateAuthor);

// Delete an author by ID
router.delete('/:id', validateIdParam, checkExist('author'), authorController.deleteAuthorById);

// Delete all authors
router.delete('/', authorController.deleteAllAuthors);

module.exports = router;
