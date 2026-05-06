import React from 'react';
import clsx from 'clsx';

const StatsCard = ({ title, value, icon: Icon, color = 'primary', isWarning = false, onClick }) => {
  const colorMap = {
    primary: 'border-l-primary text-primary bg-indigo-50',
    success: 'border-l-green-500 text-green-600 bg-green-50',
    warning: 'border-l-amber-500 text-amber-600 bg-amber-50',
    danger: 'border-l-red-500 text-red-600 bg-red-50',
  };

  return (
    <div 
      onClick={onClick}
      className={clsx(
      'bg-white rounded-xl shadow-sm border border-gray-100 p-6 border-l-4 transition-all hover:shadow-md',
      onClick && 'cursor-pointer hover:-translate-y-1',
      colorMap[color] && colorMap[color].split(' ')[0]
    )}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <h4 className="text-2xl font-bold text-gray-900">{value}</h4>
        </div>
        <div className={clsx(
          'w-12 h-12 rounded-full flex items-center justify-center',
          colorMap[color] && colorMap[color].split(' ')[2],
          colorMap[color] && colorMap[color].split(' ')[1]
        )}>
          {Icon && <Icon className="w-6 h-6" />}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
