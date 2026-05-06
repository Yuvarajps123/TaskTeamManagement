import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useTasks } from '../hooks/useTasks';
import StatsCard from '../components/common/StatsCard';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import EmptyState from '../components/common/EmptyState';
import { CheckSquare, Clock, ListTodo, AlertTriangle, ChevronDown } from 'lucide-react';
import { isOverdue, formatDate } from '../utils/dateHelpers';
import { getPriorityColor } from '../utils/priorityColors';
import { getStatusColor } from '../utils/statusBadge';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { tasks, loading, fetchTasks, handleUpdateStatus } = useTasks();
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    // Member sees only their tasks on dashboard, wait, prompt says: "Total Tasks, Completed, In Progress, Overdue"
    // And "Member can change their own task status". Let's fetch my tasks or all? 
    // The prompt says "Member dashboard page", so let's fetch my tasks.
    fetchTasks(true);
  }, [fetchTasks]);

  const overdueCount = tasks.filter(t => isOverdue(t.dueDate) && t.status !== 'Completed').length;
  const completedCount = tasks.filter(t => t.status === 'Completed').length;
  const inProgressCount = tasks.filter(t => t.status === 'In Progress').length;
  const todoCount = tasks.filter(t => t.status === 'Todo').length;

  const filteredTasks = tasks.filter(t => {
    if (filter === 'All') return true;
    if (filter === 'Todo') return t.status === 'Todo';
    if (filter === 'In Progress') return t.status === 'In Progress';
    if (filter === 'Completed') return t.status === 'Completed';
    if (filter === 'Overdue') return isOverdue(t.dueDate) && t.status !== 'Completed';
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Good morning, {user?.name?.split(' ')[0] || 'User'}</h2>
        <p className="text-gray-500 mt-1">{formatDate(new Date().toISOString())}</p>
      </div>

      {overdueCount > 0 && (
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-amber-800 font-medium">Action Needed</h4>
            <p className="text-amber-700 text-sm mt-1">
              You have {overdueCount} overdue task{overdueCount > 1 ? 's' : ''}. Please update them as soon as possible.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Tasks" value={tasks.length} icon={ListTodo} color="primary" onClick={() => navigate('/tasks')} />
        <StatsCard title="Completed" value={completedCount} icon={CheckSquare} color="success" onClick={() => navigate('/tasks')} />
        <StatsCard title="In Progress" value={inProgressCount} icon={Clock} color="warning" onClick={() => navigate('/tasks')} />
        <StatsCard title="Overdue" value={overdueCount} icon={AlertTriangle} color="danger" isWarning={overdueCount > 0} onClick={() => navigate('/tasks')} />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-100 p-4 flex gap-2 overflow-x-auto">
          {['All', 'Todo', 'In Progress', 'Completed', 'Overdue'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={clsx(
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap',
                filter === tab 
                  ? 'bg-indigo-50 text-primary' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-0">
          {loading ? (
            <div className="p-6"><LoadingSkeleton count={5} type="row" /></div>
          ) : filteredTasks.length === 0 ? (
            <EmptyState message={`No ${filter !== 'All' ? filter.toLowerCase() : ''} tasks found.`} />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Task Name</th>
                    <th className="px-6 py-4 font-semibold">Priority</th>
                    <th className="px-6 py-4 font-semibold">Due Date</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredTasks.map((task) => (
                    <tr key={task.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-900">{task.title}</p>
                        <p className="text-xs text-gray-400 mt-1 line-clamp-1">{task.description}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getPriorityColor(task.priority)}`}>
                          {task.priority || 'Medium'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={clsx(
                          isOverdue(task.dueDate) && task.status !== 'Completed' ? 'text-red-600 font-medium' : 'text-gray-600'
                        )}>
                          {formatDate(task.dueDate)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="relative group/dropdown">
                          <select
                            value={task.status}
                            onChange={(e) => handleUpdateStatus(task.id, e.target.value)}
                            className={clsx(
                              'appearance-none px-3 py-1.5 pr-8 rounded-lg text-xs font-semibold border focus:outline-none focus:ring-2 cursor-pointer transition-colors',
                              getStatusColor(task.status, isOverdue(task.dueDate))
                            )}
                          >
                            <option value="Todo">Todo</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                          <ChevronDown className="w-3 h-3 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-50" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
