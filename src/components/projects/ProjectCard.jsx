import React from 'react';
import { Link } from 'react-router-dom';
import { FolderKanban, CheckCircle2 } from 'lucide-react';
import { useTasks } from '../../hooks/useTasks';

const ProjectCard = ({ project }) => {
  const { tasks } = useTasks();
  const projectTasks = tasks.filter(t => (t.projectId?.id || t.projectId?._id || t.projectId) === project.id);
  const completedTasks = projectTasks.filter(t => t.status === 'Completed').length;
  const totalTasks = projectTasks.length;
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all group flex flex-col h-full">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-lg bg-indigo-50 text-primary flex items-center justify-center">
          <FolderKanban className="w-6 h-6" />
        </div>
      </div>
      
      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors line-clamp-1">
        {project.name}
      </h3>
      
      <p className="text-sm text-gray-500 mb-6 line-clamp-2 flex-grow">
        {project.description}
      </p>
      
      <div className="space-y-3 mb-6 mt-auto">
        <div className="flex justify-between text-xs text-gray-500 font-medium">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-success" />
            Progress
          </span>
          <span>{completedTasks} / {totalTasks} tasks</span>
        </div>
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex -space-x-2">
          {project.members?.slice(0, 3).map((m, i) => (
            <div key={m?._id || m?.id || i} className="w-8 h-8 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center text-xs font-bold text-primary z-10" style={{ zIndex: 3 - i }} title={m?.name}>
              {m?.name ? m.name.charAt(0).toUpperCase() : 'U'}
            </div>
          ))}
          {project.members?.length > 3 && (
            <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600 z-0">
              +{project.members.length - 3}
            </div>
          )}
        </div>
        
        <Link 
          to={`/projects/${project.id}`}
          className="text-sm font-semibold text-primary bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-lg transition-colors"
        >
          View Board
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
