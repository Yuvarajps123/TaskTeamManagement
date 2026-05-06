import React from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import KanbanColumn from './KanbanColumn';

const KanbanBoard = ({ tasks, onDragEnd, onTaskClick }) => {
  const columns = [
    { id: 'Todo', title: 'TODO' },
    { id: 'In Progress', title: 'IN PROGRESS' },
    { id: 'Completed', title: 'DONE' }
  ];

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex space-x-6 overflow-x-auto pb-4 h-full items-start">
        {columns.map(col => (
          <KanbanColumn
            key={col.id}
            id={col.id}
            title={col.title}
            tasks={tasks.filter(t => t.status === col.id)}
            onTaskClick={onTaskClick}
          />
        ))}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
