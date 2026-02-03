import React, { useState } from 'react';
import FeedbackForm from '../components/FeedbackForm';
import FeedbackList from '../components/FeedbackList';

/**
 * HomePage component - Main page containing feedback form and list
 */
const HomePage = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  /**
   * Handles successful feedback submission
   */
  const handleFeedbackSuccess = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8 text-black text-center">Feedback Collector</h1>
        
        <FeedbackForm onSuccess={handleFeedbackSuccess} />
        
        <FeedbackList key={refreshKey} />
        
        <footer className="mt-12 text-center text-gray-500 text-sm">
          Built by Lavish Jhajhria
        </footer>
      </div>
    </div>
  );
};

export default HomePage;
