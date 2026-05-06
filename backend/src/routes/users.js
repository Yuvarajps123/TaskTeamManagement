const express = require('express');
const router = express.Router();
const {
  getUsers,
  updateUserRole,
  deleteUser,
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { isAdmin } = require('../middleware/isAdmin');

router.route('/')
  .get(protect, isAdmin, getUsers);

router.route('/:id/role')
  .patch(protect, isAdmin, updateUserRole);

router.route('/:id')
  .delete(protect, isAdmin, deleteUser);

module.exports = router;
