import React from 'react';
import LoadingSpinner from '../../../components/LoadingSpinner';

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-6">
        <LoadingSpinner size="lg" message="Loading product details..." />
      </div>
    </div>
  );
}
