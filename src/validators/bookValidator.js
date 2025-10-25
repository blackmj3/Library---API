const { body, param, validationResult } = require('express-validator');

// Validation rules for creating/updating a book
const createBookValidationRules = [
    body('title').isString().notEmpty().withMessage('Title is required'),
    body('authorId').isInt().withMessage('AuthorId must be a number'),
    body('publishedYear').isInt().withMessage('Published year must be a number'),
    body('genre').isString().notEmpty().withMessage('Genre is required')
];

// Validation rule for ID param
const validateIdParam = [
    param('id').isInt().withMessage('ID must be a number')
];

// Check validation results
const validate = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) 
        return res.status(400).json({ errors: errors.array() });
  
  next();
};

module.exports = { createBookValidationRules, validateIdParam, validate };
