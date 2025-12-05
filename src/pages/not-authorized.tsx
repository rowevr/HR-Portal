import React from 'react';

const NotAuthorized: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Not Authorized</h1>
      <p className="text-lg text-gray-700">You do not have permission to access this page.</p>
      
    </div>
  );
};

export default NotAuthorized;
