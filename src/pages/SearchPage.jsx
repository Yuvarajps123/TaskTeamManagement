import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import { useProjects } from '../hooks/useProjects';
import ProjectCard from '../components/projects/ProjectCard';
import TaskDetailPanel from '../components/tasks/TaskDetailPanel';
import EmptyState from '../components/common/EmptyState';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import { getPriorityColor } from '../utils/priorityColors';
import { getStatusColor } from '../utils/statusBadge';
import { isOverdue, formatDate } from '../utils/dateHelpers';
import { Search } from 'lucide-react';
import clsx from 'clsx';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { tasks, loading: tasksLoading, fetchTasks, handleUpdateStatus, handleDeleteTask } = useTasks();
  const { projects, loading: projectsLoading, fetchProjects } = useProjects();
  const [selectedTask, setSelectedTask] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
    fetchProjects();
  }, [fetchTasks, fetchProjects]);

  const loading = tasksLoading || projectsLoading;

  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(query.toLowerCase()) || 
    (t.description && t.description.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) || 
    (p.description && p.description.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Search className="w-6 h-6 text-primary" />
          Search Results
        </h2>
        <p className="text-gray-500 mt-1">Showing results for "{query}"</p>
      </div>

      {loading ? (
        <div className="p-8"><LoadingSkeleton count={3} type="card" /></div>
      ) : filteredTasks.length === 0 && filteredProjects.length === 0 ? (
        <EmptyState title="No results found" message={`We couldn't find anything matching "${query}". Try different keywords.`} />
      ) : (
        <>
          {filteredProjects.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Projects ({filteredProjects.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map(project => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          )}

          {filteredTasks.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Tasks ({filteredTasks.length})</h3>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-100">
                      <tr>
                        <th className="px-6 py-4 font-semibold">Task Name</th>
                        <th className="px-6 py-4 font-semibold">Project</th>
                        <th className="px-6 py-4 font-semibold">Priority</th>
                        <th className="px-6 py-4 font-semibold">Due Date</th>
                        <th className="px-6 py-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredTasks.map((task) => {
                        const project = projects.find(p => p.id === task.projectId);
                        return (
                          <tr key={task.id} className="hover:bg-gray-50/50 transition-colors cursor-pointer" onClick={() => setSelectedTask(task)}>
                            <td className="px-6 py-4">
                              <p className="font-medium text-gray-900">{task.title}</p>
                              <p className="text-xs text-gray-400 mt-1 line-clamp-1">{task.description}</p>
                            </td>
                            <td className="px-6 py-4">
                              {project ? <span className="hover:text-primary hover:underline" onClick={(e) => { e.stopPropagation(); navigate(`/projects/${project.id}`); }}>{project.name}</span> : 'Unknown'}
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getPriorityColor(task.priority)}`}>
                                {task.priority || 'Medium'}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={clsx(isOverdue(task.dueDate) && task.status !== 'Completed' ? 'text-red-600 font-medium' : 'text-gray-600')}>
                                {formatDate(task.dueDate)}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={clsx('px-2.5 py-1 rounded-full text-xs font-semibold border', getStatusColor(task.status, isOverdue(task.dueDate)))}>
                                {task.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      <TaskDetailPanel 
        task={selectedTask} 
        isOpen={!!selectedTask} 
        onClose={() => setSelectedTask(null)} 
        onUpdateStatus={(id, status) => {
          handleUpdateStatus(id, status);
          if (selectedTask) setSelectedTask({...selectedTask, status});
        }}
        onDelete={(id) => {
          handleDeleteTask(id);
          setSelectedTask(null);
        }}
      />
    </div>
  );
};

export default SearchPage;
