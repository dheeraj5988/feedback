import React, { useState, useEffect } from 'react';
import { createFeedback } from '../services/FeedbackService';

const USER_SESSION_ID_KEY = 'userSessionId';

/**
 * Generates or retrieves user session ID from localStorage
 * Format: 'user_' + timestamp + '_' + random string
 * @returns {string} - Session ID
 */
const getOrCreateSessionId = () => {
  let storedSessionId = localStorage.getItem(USER_SESSION_ID_KEY);
  if (!storedSessionId) {
    storedSessionId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem(USER_SESSION_ID_KEY, storedSessionId);
  }
  return storedSessionId;
};

/**
 * FeedbackForm component for submitting new feedback
 * @param {Function} onSuccess - Callback function called after successful submission
 */
const FeedbackForm = ({ onSuccess }) => {
  const [sessionId, setSessionId] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Generate or retrieve session ID on mount (persists across page refreshes)
  useEffect(() => {
    setSessionId(getOrCreateSessionId());
  }, []);

  /**
   * Validates form data
   * @returns {boolean} - True if valid, false otherwise
   */
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name || formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    if (!formData.message || formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handles form input changes
   * @param {Object} e - Event object
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    // Clear success message when user starts typing
    if (successMessage) {
      setSuccessMessage('');
    }
  };

  /**
   * Handles form submission
   * @param {Object} e - Event object
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSuccessMessage('');

    try {
      // Include sessionId so backend can associate feedback with this device/user
      const currentSessionId = sessionId || getOrCreateSessionId();
      const feedbackData = { ...formData, sessionId: currentSessionId };
      await createFeedback(feedbackData);
      setSuccessMessage('Feedback submitted successfully!');
      setFormData({
        name: '',
        email: '',
        message: ''
      });
      setErrors({});
      
      // Refresh feedback list
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Error submitting feedback:', error);
      if (error.response && error.response.data && error.response.data.error) {
        setErrors({ submit: error.response.data.error });
      } else {
        setErrors({ submit: 'Failed to submit feedback. Please try again.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-gray-300 p-6 mb-8">
      <h2 className="text-xl font-semibold mb-4 text-black">Submit Feedback</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-3 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} bg-white text-black`}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-3 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} bg-white text-black`}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        <div className="mb-4">
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            className={`w-full px-3 py-2 border ${errors.message ? 'border-red-500' : 'border-gray-300'} bg-white text-black`}
          />
          {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
        </div>

        {errors.submit && (
          <div className="mb-4 text-red-500 text-sm">{errors.submit}</div>
        )}

        {successMessage && (
          <div className="mb-4 text-green-600 text-sm">{successMessage}</div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-gray-800 text-white px-6 py-2 border border-gray-700 hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
