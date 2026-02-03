import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

/**
 * Creates a new feedback entry
 * @param {Object} feedbackData - The feedback form data
 * @returns {Promise} - Promise resolving to the created feedback
 */
export const createFeedback = async (feedbackData) => {
  const response = await axios.post(`${API_URL}/api/feedback`, feedbackData);
  return response.data;
};

/**
 * Gets all feedback entries
 * @returns {Promise} - Promise resolving to array of feedback entries
 */
export const getAllFeedback = async () => {
  const response = await axios.get(`${API_URL}/api/feedback`);
  return response.data;
};

/**
 * Filters feedback by keyword and/or date range
 * @param {Object} filters - Filter parameters (keyword, startDate, endDate)
 * @returns {Promise} - Promise resolving to filtered feedback array
 */
export const filterFeedback = async (filters) => {
  const params = new URLSearchParams();
  if (filters.keyword) params.append('keyword', filters.keyword);
  if (filters.startDate) params.append('startDate', filters.startDate);
  if (filters.endDate) params.append('endDate', filters.endDate);
  
  const response = await axios.get(`${API_URL}/api/feedback/filter?${params.toString()}`);
  return response.data;
};

/**
 * Increments the like count for a feedback entry
 * @param {string} id - The feedback ID
 * @returns {Promise} - Promise resolving to updated feedback
 */
export const likeFeedback = async (id) => {
  const response = await axios.patch(`${API_URL}/api/feedback/${id}/like`);
  return response.data;
};

/**
 * Deletes a feedback entry
 * @param {string} id - The feedback ID
 * @returns {Promise} - Promise resolving to deletion confirmation
 */
export const deleteFeedback = async (id) => {
  const response = await axios.delete(`${API_URL}/api/feedback/${id}`);
  return response.data;
};
