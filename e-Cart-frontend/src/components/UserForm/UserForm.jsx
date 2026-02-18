import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { addUser, updateUser } from "../../service/UserService";

const UserForm = ({ setUsers, editingUser, setEditingUser }) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "ROLE_USER",
  });

  useEffect(() => {
    if (editingUser) {
      setData({
        name: editingUser.name || "",
        email: editingUser.email || "",
        password: editingUser.password || "",
        role: editingUser.role || "ROLE_USER",
      });
    }
  }, [editingUser]);

  const onChangeHandler = (e) => {
    const value = e.target.value;
    const name = e.target.name;
    setData((data) => ({ ...data, [name]: value }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingUser) {

        const payload = { ...data }; 
        if (!payload.password || payload.password.trim() === "") { 
            delete payload.password; 
        }
        const response = await updateUser(editingUser.userId, payload);
        setUsers((prevUsers) =>
          prevUsers.map((user) =>
            user.userId === editingUser.userId ? response.data : user,
          ),
        );
        toast.success("User updated successfully");
        setEditingUser(null);
      } else {
        const response = await addUser(data);
        setUsers((prevUsers) => [...prevUsers, response.data]);
        toast.success("User added successfully");
      }
      setData({ name: "", email: "", password: "", role: "ROLE_USER" });
    } catch (error) {
      console.error(error);
      toast.error(editingUser ? "Failed to update user" : "Failed to add user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-2 mt-2">
      <div className="row">
        <div className="card col-md-12 form-container">
          <div className="card-body">
            <form onSubmit={onSubmitHandler}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  className="form-control"
                  placeholder="Sandeep Patil"
                  onChange={onChangeHandler}
                  value={data.name}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input
                  type="text"
                  name="email"
                  id="email"
                  className="form-control"
                  placeholder="yourname@example.com"
                  onChange={onChangeHandler}
                  value={data.email}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  className="form-control"
                  placeholder={editingUser ? "Leave blank to keep current password" : "*********"}
                  onChange={onChangeHandler}
                  value={data.password}
                />
              </div>

              <button
                type="submit"
                className="btn btn-outline-primary"
                disabled={loading}
              >
                {loading ? "Please wait..." : editingUser ? "Update User" : "Submit"}
              </button>
              {editingUser && (
                  <button type="button" className="btn btn-secondary ms-2" 
                    onClick={() => {
                        setEditingUser(null)
                        setData({ name:'', email:'', password:'', role:'ROLE_USRE' })
                    }}>
                    cancel
                  </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserForm;
