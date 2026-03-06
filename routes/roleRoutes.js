const express = require('express');
const router = express.Router();
const { getUsers, updateUserRole } = require('../controllers/roleController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.use(protect, authorize('ADMIN'));

router.get('/users', getUsers);
router.put('/user/:id', updateUserRole);

module.exports = router;
