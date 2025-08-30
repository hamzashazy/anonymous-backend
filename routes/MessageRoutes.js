const express = require('express');
const router = express.Router();
const {
  getMessages,
  createMessage,
} = require('../controllers/MessageController');

const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getMessages);
router.post('/', createMessage);

module.exports = router;
