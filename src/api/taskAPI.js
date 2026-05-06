import api from './axiosInstance';

export const getMyTasks = () => api.get('/tasks/my');
export const getAllTasks = () => api.get('/tasks');
export const createTask = (data) => api.post('/tasks', data);
export const updateTaskStatus = (id, status) => api.patch("/tasks/" + id + "/status", { status });
export const deleteTask = (id) => api.delete("/tasks/" + id);
