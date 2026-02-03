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
 * Decrements the like count for a feedback entry (unlike)
 * @param {string} id - The feedback ID
 * @returns {Promise} - Promise resolving to updated feedback
 */
export const unlikeFeedback = async (id) => {
  const response = await axios.patch(`${API_URL}/api/feedback/${id}/unlike`);
  return response.data;
};

/**
 * Deletes a feedback entry. Sends sessionId in body; backend returns 403 if not owner.
 * @param {string} id - The feedback ID
 * @returns {Promise} - Promise resolving to deletion confirmation
 * @throws {Error} - Throws with message "You can only delete your own feedback" on 403
 */
export const deleteFeedback = async (id) => {
  const sessionId = localStorage.getItem('userSessionId');
  try {
    const response = await axios.delete(`${API_URL}/api/feedback/${id}`, {
      data: { sessionId }
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 403 && error.response.data?.message) {
      throw new Error(error.response.data.message);
    }
    throw error;
  }
};
