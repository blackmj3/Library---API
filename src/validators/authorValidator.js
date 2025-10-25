const { body, param, validationResult } = require('express-validator');

// Validation rules for creating/updating an author
const createAuthorValidationRules = [
    body('name').isString().notEmpty().withMessage('Name is required'),
    body('birthYear').isInt().withMessage('Birth year must be a number')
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

module.exports = { createAuthorValidationRules, validateIdParam, validate };
