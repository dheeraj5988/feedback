const Feedback = require('../models/Feedback');
const validator = require('validator');

/**
 * Creates a new feedback entry
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const createFeedback = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validation
    if (!name || name.trim().length < 2) {
      return res.status(400).json({ error: 'Name must be at least 2 characters long' });
    }

    if (!email || !validator.isEmail(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address' });
    }

    if (!message || message.trim().length < 10) {
      return res.status(400).json({ error: 'Message must be at least 10 characters long' });
    }

    const feedback = new Feedback({
      name: name.trim(),
      email: email.trim(),
      message: message.trim()
    });

    const savedFeedback = await feedback.save();
    res.status(201).json(savedFeedback);
  } catch (error) {
    console.error('Error creating feedback:', error);
    res.status(500).json({ error: 'Failed to create feedback' });
  }
};

/**
 * Gets all feedback entries, optionally filtered
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getAllFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedback);
  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
};

/**
 * Filters feedback by keyword and/or date range
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const filterFeedback = async (req, res) => {
  try {
    const { keyword, startDate, endDate } = req.query;
    let query = {};

    // Keyword search in name and email fields
    if (keyword && keyword.trim()) {
      const keywordRegex = new RegExp(keyword.trim(), 'i');
      query.$or = [
        { name: keywordRegex },
        { email: keywordRegex }
      ];
    }

    // Date range filter
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) {
        query.createdAt.$gte = new Date(startDate);
      }
      if (endDate) {
        const endDateObj = new Date(endDate);
        endDateObj.setHours(23, 59, 59, 999);
        query.createdAt.$lte = endDateObj;
      }
    }

    const feedback = await Feedback.find(query).sort({ createdAt: -1 });
    res.json(feedback);
  } catch (error) {
    console.error('Error filtering feedback:', error);
    res.status(500).json({ error: 'Failed to filter feedback' });
  }
};

/**
 * Increments the like count for a feedback entry
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const likeFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const feedback = await Feedback.findByIdAndUpdate(
      id,
      { $inc: { likes: 1 } },
      { new: true }
    );

    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }

    res.json(feedback);
  } catch (error) {
    console.error('Error liking feedback:', error);
    res.status(500).json({ error: 'Failed to like feedback' });
  }
};

/**
 * Deletes a feedback entry
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const deleteFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const feedback = await Feedback.findByIdAndDelete(id);

    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }

    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    console.error('Error deleting feedback:', error);
    res.status(500).json({ error: 'Failed to delete feedback' });
  }
};

module.exports = {
  createFeedback,
  getAllFeedback,
  filterFeedback,
  likeFeedback,
  deleteFeedback
};
