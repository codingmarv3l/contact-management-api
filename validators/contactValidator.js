const { check, validationResult } = require('express-validator');

const validateResult = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const createContactValidator = [
  check('name', 'Name is required').not().isEmpty(),
  check('email', 'Must be a valid email if provided').optional().isEmail(),
  validateResult,
];

module.exports = {
  createContactValidator,
};
