import React from 'react';

const LoadingSkeleton = ({ count = 3, type = 'row' }) => {
  return (
    <div className="animate-pulse space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`bg-gray-200 rounded-lg ${type === 'card' ? 'h-40 w-full' : 'h-16 w-full'}`}></div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
