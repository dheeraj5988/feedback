import React, { useState, useEffect } from 'react';
import { getAllFeedback, filterFeedback, likeFeedback, deleteFeedback } from '../services/FeedbackService';
import FeedbackItem from './FeedbackItem';

/**
 * FeedbackList component for displaying and filtering feedback entries
 */
const FeedbackList = () => {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    keyword: '',
    startDate: '',
    endDate: ''
  });

  /**
   * Fetches all feedback entries
   */
  const fetchFeedback = async () => {
    try {
      setLoading(true);
      const data = await getAllFeedback();
      setFeedback(data);
    } catch (error) {
      console.error('Error fetching feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fetches filtered feedback entries
   */
  const fetchFilteredFeedback = async () => {
    try {
      setLoading(true);
      const data = await filterFeedback(filters);
      setFeedback(data);
    } catch (error) {
      console.error('Error filtering feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  /**
   * Handles filter input changes
   * @param {Object} e - Event object
   */
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  /**
   * Handles filter button click
   */
  const handleFilter = (e) => {
    e.preventDefault();
    fetchFilteredFeedback();
  };

  /**
   * Handles clear filters button click
   */
  const handleClearFilters = () => {
    setFilters({
      keyword: '',
      startDate: '',
      endDate: ''
    });
    fetchFeedback();
  };

  /**
   * Handles like action
   * @param {string} id - Feedback ID
   */
  const handleLike = async (id) => {
    try {
      await likeFeedback(id);
      // Refresh feedback list
      if (filters.keyword || filters.startDate || filters.endDate) {
        fetchFilteredFeedback();
      } else {
        fetchFeedback();
      }
    } catch (error) {
      console.error('Error liking feedback:', error);
    }
  };

  /**
   * Handles delete action
   * @param {string} id - Feedback ID
   */
  const handleDelete = async (id) => {
    try {
      await deleteFeedback(id);
      // Refresh feedback list
      if (filters.keyword || filters.startDate || filters.endDate) {
        fetchFilteredFeedback();
      } else {
        fetchFeedback();
      }
    } catch (error) {
      console.error('Error deleting feedback:', error);
    }
  };

  return (
    <div>
      <div className="bg-white border border-gray-300 p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 text-black">Filters</h2>
        
        <form onSubmit={handleFilter} className="space-y-4">
          <div>
            <label htmlFor="keyword" className="block text-sm font-medium text-gray-700 mb-1">
              Search (Name or Email)
            </label>
            <input
              type="text"
              id="keyword"
              name="keyword"
              value={filters.keyword}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-gray-300 bg-white text-black"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                From Date
              </label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                value={filters.startDate}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-gray-300 bg-white text-black"
              />
            </div>

            <div>
              <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                To Date
              </label>
              <input
                type="date"
                id="endDate"
                name="endDate"
                value={filters.endDate}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-gray-300 bg-white text-black"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-gray-800 text-white px-6 py-2 border border-gray-700 hover:bg-gray-700"
            >
              Filter
            </button>
            <button
              type="button"
              onClick={handleClearFilters}
              className="bg-white border border-gray-300 px-6 py-2 hover:bg-gray-100 text-gray-700"
            >
              Clear Filters
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white border border-gray-300 p-6">
        <h2 className="text-xl font-semibold mb-4 text-black">
          Total Feedback: {feedback.length}
        </h2>

        {loading ? (
          <p className="text-gray-600">Loading...</p>
        ) : feedback.length === 0 ? (
          <p className="text-gray-600">No feedback yet</p>
        ) : (
          <div>
            {feedback.map((item) => (
              <FeedbackItem
                key={item._id}
                feedback={item}
                onLike={handleLike}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedbackList;
