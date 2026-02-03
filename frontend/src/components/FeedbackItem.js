import React from 'react';

/**
 * Formats a date to readable format
 * @param {string|Date} date - Date to format
 * @returns {string} - Formatted date string
 */
const formatDate = (date) => {
  const d = new Date(date);
  const options = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric', 
    hour: 'numeric', 
    minute: 'numeric',
    hour12: true
  };
  return d.toLocaleDateString('en-US', options);
};

/**
 * FeedbackItem component for displaying a single feedback entry
 * @param {Object} feedback - Feedback object
 * @param {Function} onLike - Callback function for like action
 * @param {Function} onDelete - Callback function for delete action
 */
const FeedbackItem = ({ feedback, onLike, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this feedback?')) {
      onDelete(feedback._id);
    }
  };

  return (
    <div className="bg-white border border-gray-300 p-4 mb-4">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-semibold text-black">{feedback.name}</h3>
          <p className="text-sm text-gray-600">{feedback.email}</p>
        </div>
        <p className="text-sm text-gray-500">{formatDate(feedback.createdAt)}</p>
      </div>
      
      <p className="text-gray-800 mb-4">{feedback.message}</p>
      
      <div className="flex justify-between items-center">
        <button
          onClick={() => onLike(feedback._id)}
          className="flex items-center gap-2 bg-white border border-gray-300 px-4 py-1 hover:bg-gray-100 text-gray-700"
        >
          <span>❤️</span>
          <span>{feedback.likes || 0}</span>
        </button>
        
        <button
          onClick={handleDelete}
          className="bg-white border border-gray-300 px-4 py-1 hover:bg-gray-100 text-gray-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default FeedbackItem;
