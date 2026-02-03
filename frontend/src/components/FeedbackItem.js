import React, { useState, useEffect } from 'react';
import { likeFeedback, unlikeFeedback, deleteFeedback } from '../services/FeedbackService';

const LIKED_FEEDBACKS_KEY = 'likedFeedbacks';
const USER_SESSION_ID_KEY = 'userSessionId';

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
 * FeedbackItem component for displaying a single feedback entry.
 * Like button toggles like/unlike (one like per device, tracked via localStorage).
 * Delete button shown only to the owner (sessionId matches).
 * @param {Object} feedback - Feedback object
 * @param {Function} onLikeUpdate - Callback to refresh list after like/unlike
 * @param {Function} onDeleteSuccess - Callback to refresh list after successful delete
 */
const FeedbackItem = ({ feedback, onLikeUpdate, onDeleteSuccess }) => {
  const [hasLiked, setHasLiked] = useState(false);
  const [canDelete, setCanDelete] = useState(false);

  // On mount, check localStorage for liked state and delete permission (owner only)
  useEffect(() => {
    const likedFeedbacks = JSON.parse(localStorage.getItem(LIKED_FEEDBACKS_KEY) || '[]');
    if (likedFeedbacks.includes(feedback._id)) {
      setHasLiked(true);
    }

    const userSessionId = localStorage.getItem(USER_SESSION_ID_KEY);
    if (userSessionId && feedback.sessionId === userSessionId) {
      setCanDelete(true);
    }
  }, [feedback._id, feedback.sessionId]);

  /**
   * Toggles like/unlike. If already liked, unlikes (decrement, remove from localStorage).
   * If not liked, likes (increment, add to localStorage).
   */
  const handleLike = async () => {
    try {
      if (hasLiked) {
        // Unlike: decrement count, remove from localStorage
        await unlikeFeedback(feedback._id);
        const likedFeedbacks = JSON.parse(localStorage.getItem(LIKED_FEEDBACKS_KEY) || '[]');
        const updated = likedFeedbacks.filter((id) => id !== feedback._id);
        localStorage.setItem(LIKED_FEEDBACKS_KEY, JSON.stringify(updated));
        setHasLiked(false);
      } else {
        // Like: increment count, add to localStorage
        await likeFeedback(feedback._id);
        const likedFeedbacks = JSON.parse(localStorage.getItem(LIKED_FEEDBACKS_KEY) || '[]');
        likedFeedbacks.push(feedback._id);
        localStorage.setItem(LIKED_FEEDBACKS_KEY, JSON.stringify(likedFeedbacks));
        setHasLiked(true);
      }
      if (onLikeUpdate) {
        onLikeUpdate();
      }
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  /**
   * Deletes feedback. Backend validates sessionId; 403 shows alert "You can only delete your own feedback".
   */
  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this feedback?')) {
      return;
    }
    try {
      await deleteFeedback(feedback._id);
      if (onDeleteSuccess) {
        onDeleteSuccess();
      }
    } catch (error) {
      alert(error.message || 'You can only delete your own feedback');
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
          onClick={handleLike}
          className={`flex items-center gap-2 px-4 py-1 border ${
            hasLiked
              ? 'bg-white border-gray-300 hover:bg-gray-100 text-gray-700'
              : 'bg-white border-gray-300 hover:bg-gray-100 text-gray-700'
          }`}
        >
          <span>{hasLiked ? '❤️' : '🤍'}</span>
          <span>{feedback.likes || 0}</span>
        </button>
        
        {canDelete && (
          <button
            onClick={handleDelete}
            className="bg-white border border-gray-300 px-4 py-1 hover:bg-gray-100 text-gray-700"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default FeedbackItem;
