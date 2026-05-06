import React from 'react';
import DashboardPage from './DashboardPage';

// For simplicity in this demo, MyTasksPage can reuse DashboardPage 
// since the prompt implies the same functionality or very similar.
// If needed, we could make it a separate view.
const MyTasksPage = () => {
  return (
    <DashboardPage />
  );
};

export default MyTasksPage;
