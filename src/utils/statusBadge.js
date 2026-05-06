export const getStatusColor = (status, isTaskOverdue = false) => {
  if (isTaskOverdue && status !== 'Completed') {
    return 'bg-red-100 text-red-600 border-red-200';
  }
  
  switch (status) {
    case 'Todo':
      return 'bg-gray-100 text-gray-600 border-gray-200';
    case 'In Progress':
      return 'bg-blue-100 text-blue-600 border-blue-200';
    case 'Completed':
      return 'bg-green-100 text-green-600 border-green-200';
    default:
      return 'bg-gray-100 text-gray-600 border-gray-200';
  }
};
