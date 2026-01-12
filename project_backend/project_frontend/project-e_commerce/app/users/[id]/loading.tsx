import React from 'react';
import LoadingSpinner from '../../../components/LoadingSpinner';

export default function Loading() {
  return (
    <div className="container mx-auto px-6 py-8">
      <LoadingSpinner size="lg" message="Loading user details..." />
    </div>
  );
}
