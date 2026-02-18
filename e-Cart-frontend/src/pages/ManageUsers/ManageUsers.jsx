import React,{useState, useEffect} from 'react'
import './ManageUsers.css'
import UserForm from '../../components/UserForm/UserForm'
import UserList from '../../components/UserList/UserList'
import {fetchUsers} from '../../service/UserService';
import { toast } from 'react-hot-toast';



const ManageUsers = () => {

  const[users, setUsers] = useState([]);
  const[loading, setLoading] = useState(false);
  const[editingUser, setEditingUser] = useState(null);

  useEffect(() =>{
    async function loadUsers() {
      try {
        setLoading(true);
        const response = await fetchUsers();
        setUsers(response.data);
      } catch (error) {
        console.log(error);
        toast.error('Failed to fetch users');
      }finally{
        setLoading(false);
      }
    } loadUsers()
  }, [])

  return (
    <div className='users-container text-light'>
      <div className="left-column">
        <UserForm setUsers={setUsers} editingUser={editingUser} setEditingUser={setEditingUser}/>
      </div>
      <div className="right-column">
        <UserList users={users} setUsers={setUsers} setEditingUser={setEditingUser}/>
      </div>
    </div>
  )
}

export default ManageUsers