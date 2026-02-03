const express = require('express');
const router = express.Router();
const {
  createFeedback,
  getAllFeedback,
  filterFeedback,
  likeFeedback,
  deleteFeedback
} = require('../controllers/feedbackController');

router.post('/', createFeedback);
router.get('/', getAllFeedback);
router.get('/filter', filterFeedback);
router.patch('/:id/like', likeFeedback);
router.delete('/:id', deleteFeedback);

module.exports = router;
