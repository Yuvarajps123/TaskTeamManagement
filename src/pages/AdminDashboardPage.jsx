import React, { useEffect } from 'react';
import { useTasks } from '../hooks/useTasks';
import { useProjects } from '../hooks/useProjects';
import StatsCard from '../components/common/StatsCard';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import { Users, FolderKanban, ListTodo, CheckSquare, Clock, AlertTriangle } from 'lucide-react';
import { isOverdue, formatDate } from '../utils/dateHelpers';
import { getPriorityColor } from '../utils/priorityColors';
import { getStatusColor } from '../utils/statusBadge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useState } from 'react';
import { getAllUsers } from '../api/userAPI';
import { useNavigate } from 'react-router-dom';

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const { tasks, loading: tasksLoading, fetchTasks } = useTasks();
  const { projects, loading: projectsLoading, fetchProjects } = useProjects();
  const [usersCount, setUsersCount] = useState(0);
  const [usersLoading, setUsersLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
    fetchProjects();
    const fetchUsers = async () => {
      try {
        const res = await getAllUsers();
        setUsersCount(res.data.length);
      } catch (err) {
      } finally {
        setUsersLoading(false);
      }
    };
    fetchUsers();
  }, [fetchTasks, fetchProjects]);

  if (tasksLoading || projectsLoading || usersLoading) {
    return <div className="p-8"><LoadingSkeleton count={4} type="card" /></div>;
  }

  const completedCount = tasks.filter(t => t.status === 'Completed').length;
  const inProgressCount = tasks.filter(t => t.status === 'In Progress').length;
  const todoCount = tasks.filter(t => t.status === 'Todo').length;
  const overdueCount = tasks.filter(t => isOverdue(t.dueDate) && t.status !== 'Completed').length;

  // Data for BarChart (Tasks per Project)
  const barChartData = projects.map(p => ({
    name: p.name,
    tasks: tasks.filter(t => (t.projectId?.id || t.projectId?._id || t.projectId) === p.id).length
  }));

  // Data for PieChart (Status Breakdown)
  const pieChartData = [
    { name: 'Todo', value: todoCount, color: '#9CA3AF' },
    { name: 'In Progress', value: inProgressCount, color: '#60A5FA' },
    { name: 'Completed', value: completedCount, color: '#34D399' },
    { name: 'Overdue', value: overdueCount, color: '#F87171' }
  ];

  const latestTasks = [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 10);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Admin Dashboard</h2>
        <p className="text-gray-500 mt-1">Platform overview and analytics</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatsCard title="Total Users" value={usersCount} icon={Users} color="primary" onClick={() => navigate('/admin/users')} />
        <StatsCard title="Total Projects" value={projects.length} icon={FolderKanban} color="primary" onClick={() => navigate('/projects')} />
        <StatsCard title="Total Tasks" value={tasks.length} icon={ListTodo} color="primary" onClick={() => navigate('/tasks')} />
        <StatsCard title="Completed" value={completedCount} icon={CheckSquare} color="success" onClick={() => navigate('/tasks')} />
        <StatsCard title="Pending" value={inProgressCount + todoCount} icon={Clock} color="warning" onClick={() => navigate('/tasks')} />
        <StatsCard title="Overdue" value={overdueCount} icon={AlertTriangle} color="danger" isWarning={overdueCount > 0} onClick={() => navigate('/tasks')} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Tasks per Project</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip cursor={{ fill: '#F3F4F6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="tasks" fill="#4F46E5" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Task Status Breakdown</h3>
          <div className="h-80 w-full flex-1 flex justify-center items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-100 p-6 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-900">Recent Tasks</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-semibold">Task</th>
                <th className="px-6 py-4 font-semibold">Project</th>
                <th className="px-6 py-4 font-semibold">Assigned To</th>
                <th className="px-6 py-4 font-semibold">Priority</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Created At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {latestTasks.map((task) => {
                const pId = task.projectId?.id || task.projectId?._id || task.projectId;
                const project = projects.find(p => p.id === pId);
                return (
                  <tr key={task.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">{task.title}</p>
                    </td>
                    <td className="px-6 py-4">{project?.name || 'Unknown'}</td>
                    <td className="px-6 py-4">
                      {typeof task.assigneeId === 'object' && task.assigneeId !== null 
                        ? task.assigneeId.name 
                        : `User ${task.assigneeId || 'Unassigned'}`}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getPriorityColor(task.priority)}`}>
                        {task.priority || 'Medium'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(task.status, isOverdue(task.dueDate))}`}>
                        {task.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {new Date(task.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
