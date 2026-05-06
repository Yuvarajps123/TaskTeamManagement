import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { Clock } from 'lucide-react';
import { getPriorityColor } from '../../utils/priorityColors';
import { isOverdue, formatDate } from '../../utils/dateHelpers';
import clsx from 'clsx';

const TaskCard = ({ task, index, onClick }) => {
  const overdue = isOverdue(task.dueDate) && task.status !== 'Completed';

  return (
    <Draggable draggableId={task.id.toString()} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={() => onClick(task)}
          className={clsx(
            'bg-white p-4 rounded-xl shadow-sm border mb-3 cursor-pointer hover:border-indigo-300 transition-all group',
            snapshot.isDragging ? 'shadow-lg border-primary/50 rotate-1 scale-105' : 'border-gray-200 hover:shadow-md'
          )}
        >
          <div className="flex justify-between items-start mb-2">
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getPriorityColor(task.priority)}`}>
              {task.priority || 'Medium'}
            </span>
          </div>
          
          <h4 className="font-semibold text-gray-900 mb-2 leading-snug group-hover:text-primary transition-colors">
            {task.title}
          </h4>
          
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-1.5 text-xs font-medium">
              <Clock className={clsx("w-3.5 h-3.5", overdue ? "text-red-500" : "text-gray-400")} />
              <span className={overdue ? "text-red-600" : "text-gray-500"}>
                {formatDate(task.dueDate)}
              </span>
            </div>
            
            <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px] font-bold border border-white shadow-sm" title={`Assignee: ${typeof task.assigneeId === 'object' && task.assigneeId !== null ? task.assigneeId.name : task.assigneeId || 'Unassigned'}`}>
              {typeof task.assigneeId === 'object' && task.assigneeId?.name ? task.assigneeId.name.charAt(0).toUpperCase() : 'U'}
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
