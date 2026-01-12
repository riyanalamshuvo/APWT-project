import React from 'react';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <LoadingSpinner size="lg" message="Loading page content..." />
      </div>
    </div>
  );
}
