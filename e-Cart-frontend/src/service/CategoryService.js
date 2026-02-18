import axios from "axios"

const authHeaders = () => {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('No auth token found');
  return { Authorization: `Bearer ${token}` };
};


export const addCategory = async(category) => {
    return await axios.post('http://localhost:8080/api/v1.0/admin/categories', category, { headers: authHeaders() });
}

export const deleteCategory = async(categoryId) =>{
    return await axios.delete(`http://localhost:8080/api/v1.0/admin/categories/${categoryId}` , { headers: authHeaders() });
}

export const fetchCategories = async() =>{
    return await axios.get('http://localhost:8080/api/v1.0/categories', { headers: authHeaders() });
}