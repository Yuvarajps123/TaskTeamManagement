import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useProjects } from '../hooks/useProjects';
import { useTasks } from '../hooks/useTasks';
import { useAuth } from '../hooks/useAuth';
import KanbanBoard from '../components/tasks/KanbanBoard';
import TaskDetailPanel from '../components/tasks/TaskDetailPanel';
import TaskForm from '../components/tasks/TaskForm';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import { ArrowLeft, Plus, Settings, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const ProjectDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { project, loading: projectLoading, fetchProject, handleDeleteProject } = useProjects();
  const { tasks, loading: tasksLoading, fetchTasks, handleUpdateStatus, handleCreateTask, handleDeleteTask } = useTasks();
  const { isAdmin } = useAuth();
  
  const [selectedTask, setSelectedTask] = useState(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchProject(id);
    fetchTasks();
  }, [id, fetchProject, fetchTasks]);

  const projectTasks = tasks.filter(t => (t.projectId?.id || t.projectId?._id || t.projectId) === id);

  const onDragEnd = async (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId) return;

    const newStatus = destination.droppableId;
    try {
      await handleUpdateStatus(draggableId, newStatus);
    } catch (err) {
      // Revert optimism if needed (hook already does local state update optimally)
    }
  };

  const handleCreateNewTask = async (data) => {
    setIsSubmitting(true);
    try {
      await handleCreateTask({ ...data, projectId: id });
      setIsTaskModalOpen(false);
    } catch (err) {
      // handled in hook
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteProjectAndRedirect = async () => {
    await handleDeleteProject(id);
    navigate('/projects');
  };

  if (projectLoading) return <div className="p-8"><LoadingSkeleton count={3} type="card" /></div>;
  if (!project) return <div className="p-8 text-center text-gray-500">Project not found</div>;

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/projects" className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{project.name}</h2>
            <div className="flex items-center mt-1 space-x-2">
              <span className="text-sm text-gray-500">{projectTasks.length} tasks</span>
              <span className="text-gray-300">•</span>
              <div className="flex -space-x-1">
                {project.members?.map((m, idx) => (
                  <div key={m._id || m.id || idx} className="w-5 h-5 rounded-full bg-indigo-100 border border-white text-[8px] flex items-center justify-center font-bold text-primary" title={m.name}>
                    {m.name ? m.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {isAdmin && (
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setIsTaskModalOpen(true)}
              className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span className="text-sm font-medium">Add Task</span>
            </button>
            <button 
              onClick={() => setShowDeleteConfirm(true)}
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100"
              title="Delete Project"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-hidden min-h-[500px]">
        {tasksLoading ? (
          <LoadingSkeleton count={3} type="card" />
        ) : (
          <KanbanBoard 
            tasks={projectTasks} 
            onDragEnd={onDragEnd} 
            onTaskClick={setSelectedTask} 
          />
        )}
      </div>

      <TaskDetailPanel 
        task={selectedTask} 
        isOpen={!!selectedTask} 
        onClose={() => setSelectedTask(null)} 
        onUpdateStatus={handleUpdateStatus}
        onDelete={handleDeleteTask}
      />

      <Modal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} title="Create New Task">
        <TaskForm onSubmit={handleCreateNewTask} projectId={id} isSubmitting={isSubmitting} />
      </Modal>

      <ConfirmDialog 
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={deleteProjectAndRedirect}
        title="Delete Project"
        message={`Are you sure you want to delete "${project.name}"? All tasks associated with this project will also be deleted.`}
        confirmText="Delete Project"
        type="danger"
      />
    </div>
  );
};

export default ProjectDetailPage;
