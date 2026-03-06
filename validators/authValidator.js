const { check, validationResult } = require('express-validator');

const validateResult = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const registerValidator = [
  check('name', 'Name is required').not().isEmpty(),
  check('name', 'Name must be at least 2 characters').isLength({ min: 2 }),
  check('email', 'Please include a valid email').isEmail(),
  check('password', 'Password must be at least 8 characters').isLength({ min: 8 }),
  validateResult,
];

const loginValidator = [
  check('email', 'Please include a valid email').isEmail(),
  check('password', 'Password is required').exists(),
  validateResult,
];

module.exports = {
  registerValidator,
  loginValidator,
};
