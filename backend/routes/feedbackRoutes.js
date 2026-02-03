const express = require('express');
const router = express.Router();
const {
  createFeedback,
  getAllFeedback,
  filterFeedback,
  likeFeedback,
  unlikeFeedback,
  deleteFeedback
} = require('../controllers/feedbackController');

router.post('/', createFeedback);
router.get('/', getAllFeedback);
router.get('/filter', filterFeedback);
router.patch('/:id/like', likeFeedback);
router.patch('/:id/unlike', unlikeFeedback);
router.delete('/:id', deleteFeedback);

module.exports = router;
