import { useState, useCallback } from 'react';
import { getAllTasks, getMyTasks, createTask, updateTaskStatus, deleteTask } from '../api/taskAPI';
import toast from 'react-hot-toast';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTasks = useCallback(async (isMyTasks = false) => {
    setLoading(true);
    try {
      const response = isMyTasks ? await getMyTasks() : await getAllTasks();
      setTasks(response.data);
    } catch (err) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleCreateTask = async (data) => {
    try {
      const res = await createTask(data);
      setTasks(prev => [...prev, res.data]);
      toast.success('Task created');
      return res.data;
    } catch (err) {
      toast.error('Failed to create task');
      throw err;
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      const res = await updateTaskStatus(id, status);
      setTasks(prev => prev.map(t => t.id === id ? res.data : t));
      toast.success('Task status updated');
    } catch (err) {
      toast.error('Failed to update status');
      throw err;
    }
  };
  
  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks(prev => prev.filter(t => t.id !== id));
      toast.success('Task deleted');
    } catch (err) {
      toast.error('Failed to delete task');
      throw err;
    }
  };

  return { tasks, loading, fetchTasks, handleCreateTask, handleUpdateStatus, handleDeleteTask };
};
