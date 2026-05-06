import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';
import clsx from 'clsx';

const KanbanColumn = ({ id, title, tasks, onTaskClick }) => {
  return (
    <div className="flex flex-col bg-gray-50 rounded-xl border border-gray-200 flex-1 min-w-[300px] max-w-[400px]">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white rounded-t-xl">
        <h3 className="font-bold text-gray-700">{title}</h3>
        <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs font-semibold">
          {tasks.length}
        </span>
      </div>
      
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={clsx(
              "flex-1 p-3 overflow-y-auto min-h-[150px] transition-colors",
              snapshot.isDraggingOver ? "bg-indigo-50/50" : ""
            )}
          >
            {tasks.map((task, index) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                index={index} 
                onClick={onTaskClick} 
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default KanbanColumn;
