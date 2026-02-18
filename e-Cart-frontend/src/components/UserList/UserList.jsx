import React, { useState } from 'react';
import { deleteUser } from '../../service/UserService';
import toast from 'react-hot-toast';

const UserList = ({ users = [], setUsers, setEditingUser }) => {
  const [searchItem, setSearchItem] = useState('');

  const filteredUsers = (users || []).filter((user) =>
    (user.name || '').toLowerCase().includes(searchItem.toLowerCase())
  );

  // Use the exact property names your backend returns. Prefer userId (lowercase d).
  const getUserId = (user) => user?.userId ?? user?.userID ?? user?.id ?? user?.user_id;

  const deleteByUserId = async (id) => {
    console.log('Deleting user id:', id);
    if (!id) {
      toast.error('Invalid user id');
      return;
    }
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => getUserId(u) !== id));
      toast.success('User deleted successfully');
    } catch (error) {
      console.error('Delete user error', error);
      if (error.response && error.response.status === 403) {
        toast.error('Not authorized to delete user');
      } else {
        toast.error('Failed to delete user');
      }
    }
  };
  

  return (
    <div className='category-list-container' style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
      <div className="row pe-2">
        <div className="input-group mb-2">
          <input
            type="text"
            name="keyword"
            id="keyword"
            placeholder='search by keyword'
            className='form-control'
            onChange={(e) => setSearchItem(e.target.value)}
            value={searchItem}
          />
          <span className="input-group-text"><i className="bi bi-search"></i></span>
        </div>
      </div>

      <div className="row g-3 pe-2">
        {filteredUsers.map((user) => {
          const id = getUserId(user);
          return (
            <div key={id ?? user.email} className='col-12'>
              <div className="card p-3 bg-dark">
                <div className="d-flex align-items-center">
                  <div className="flex-grow-1">
                    <h5 className="mb-1 text-white">{user.name}</h5>
                    <p className="mb-0 text-white">{user.email}</p>
                  </div>
                  <div>
                    <button className="btn btn-warning btn-sm me-2" onClick={() => setEditingUser(user)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteByUserId(getUserId(user))} // compute id at click time
                      disabled={!id}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                    
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UserList;
