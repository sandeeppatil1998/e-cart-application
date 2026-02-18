// UserService.js
import axios from "axios";

const authHeaders = () => {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('No auth token found');
  return { Authorization: `Bearer ${token}` };
};

export const addUser = async (user) => {
  return axios.post('http://localhost:8080/api/v1.0/admin/register', user, { headers: authHeaders() });
};

export const updateUser = async(userId, user) =>{
  if(!userId) throw new Error('updateUser called with undefined id');
  return axios.put(`http://localhost:8080/api/v1.0/admin/users/${userId}`, user, { headers: authHeaders() });
}

export const deleteUser = async (userId) => {
  if (!userId) throw new Error('deleteUser called with undefined id');
  return axios.delete(`http://localhost:8080/api/v1.0/admin/users/${userId}`, { headers: authHeaders() });
};

export const fetchUsers = async () => {
  return axios.get('http://localhost:8080/api/v1.0/admin/users', { headers: authHeaders() });
};
