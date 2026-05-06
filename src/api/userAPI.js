import api from './axiosInstance';

export const getAllUsers = () => api.get('/users');
export const updateRole = (id, role) => api.patch("/users/" + id + "/role", { role });
export const deleteUser = (id) => api.delete("/users/" + id);
