import { useState, useCallback } from 'react';
import { getProjects, getProject, createProject, deleteProject } from '../api/projectAPI';
import toast from 'react-hot-toast';

export const useProjects = () => {
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getProjects();
      setProjects(res.data);
    } catch (err) {
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProject = useCallback(async (id) => {
    setLoading(true);
    try {
      const res = await getProject(id);
      setProject(res.data);
    } catch (err) {
      toast.error('Failed to load project details');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleCreateProject = async (data) => {
    try {
      const res = await createProject(data);
      setProjects(prev => [...prev, res.data]);
      toast.success('Project created');
      return res.data;
    } catch (err) {
      toast.error('Failed to create project');
      throw err;
    }
  };

  const handleDeleteProject = async (id) => {
    try {
      await deleteProject(id);
      setProjects(prev => prev.filter(p => p.id !== id));
      toast.success('Project deleted');
    } catch (err) {
      toast.error('Failed to delete project');
      throw err;
    }
  };

  return { projects, project, loading, fetchProjects, fetchProject, handleCreateProject, handleDeleteProject };
};
