const express = require('express');
const router = express.Router();
const {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
} = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');
const { createContactValidator } = require('../validators/contactValidator');

router.route('/').get(protect, getContacts).post(protect, createContactValidator, createContact);
router.route('/:id').put(protect, updateContact).delete(protect, deleteContact);

module.exports = router;
