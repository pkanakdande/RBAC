
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Users = () => {
  const { user } = useAuth();

  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deleteUserId, setDeleteUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Employee",
  });

  const canCreateUser = user?.permissions?.includes("users.create");
const canEditUser = user?.permissions?.includes("users.edit");
const canDeleteUser = user?.permissions?.includes("users.delete");
const isAdmin = user?.role === "Admin";
  const fetchUsers = async () => {
    try {
      const response = await api.get("/users");
      setUsers(response.data.users || []);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await api.post("/users", formData);

      setSuccess("User created successfully!");

      setFormData({
        name: "",
        email: "",
        password: "",
        role: "Employee",
      });

      setShowForm(false);
      await fetchUsers();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to create user.");
    }
  };
  const handleEditUser = (item) => {
  setEditingUser(item);

  setFormData({
    name: item.name,
    email: item.email,
    password: "",
    role: item.role?.name || "Employee",
  });

  setShowForm(true);
};
const handleUpdateUser = async (e) => {
  e.preventDefault();
  setError("");
  setSuccess("");

  try {
    await api.patch(`/users/${editingUser._id}`, {
      name: formData.name,
      email: formData.email,
      role: formData.role,
    });

    setSuccess("User updated successfully!");

    setEditingUser(null);
    setShowForm(false);

    setFormData({
      name: "",
      email: "",
      password: "",
      role: "Employee",
    });

    await fetchUsers();
  } catch (error) {
    setError(error.response?.data?.message || "Failed to update user.");
  }
};
const handleDeleteUser = async (id) => {
  setError("");
  setSuccess("");

  try {
    await api.delete(`/users/${id}`);

    setSuccess("User deleted successfully!");
    setDeleteUserId(null);

    await fetchUsers();
  } catch (error) {
    setError(error.response?.data?.message || "Failed to delete user.");
  }
};

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            User Management
          </h1>
          <p className="mt-2 text-gray-500">
            View and manage system users.
          </p>
        </div>

        {canCreateUser && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            {showForm ? "Cancel" : "+ Create User"}
          </button>
        )}
      </div>

      {error && (
        <p className="mb-4 rounded bg-red-100 p-3 text-red-700">
          {error}
        </p>
      )}

      {success && (
        <p className="mb-4 rounded bg-green-100 p-3 text-green-700">
          {success}
        </p>
      )}
{deleteUserId && (
  <div className="mb-6 rounded-xl bg-white p-6 shadow">
    <h2 className="text-lg font-bold text-gray-800">
      Confirm Delete
    </h2>

    <p className="my-3 text-gray-600">
      Are you sure you want to delete this employee?
    </p>

    <div className="flex gap-3">
      <button
        onClick={() => handleDeleteUser(deleteUserId)}
        className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
      >
        Yes, Delete
      </button>

      <button
        onClick={() => setDeleteUserId(null)}
        className="rounded-lg bg-gray-200 px-5 py-2 text-gray-700 hover:bg-gray-300"
      >
        Cancel
      </button>
    </div>
  </div>
)}
      {showForm && (
        <form
          onSubmit={editingUser ? handleUpdateUser : handleCreateUser}
          className="mb-6 max-w-xl space-y-4 rounded-xl bg-white p-6 shadow"
        >
          <h2 className="text-xl font-bold text-gray-800">
             {editingUser ? "Edit User" : "Create New User"}
          </h2>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Temporary Password (minimum 8 characters)"
            minLength={8}
            required={!editingUser}
            className="w-full rounded-lg border p-3"
          />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="Employee">Employee</option>
            <option value="Manager">Manager</option>
          </select>

          <button
            type="submit"
            className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white hover:bg-green-700"
          >
            {editingUser ? "Update User" : "Create User"}
          </button>
        </form>
      )}

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white shadow">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-sm text-gray-600">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((item) => (
                <tr key={item._id} className="border-t">
                  <td className="p-4 font-medium">{item.name}</td>
                  <td className="p-4">{item.email}</td>
                  <td className="p-4">{item.role?.name || "N/A"}</td>
                  <td className="p-4">{item.status}</td>
                  <td className="p-4 space-x-3">
                {canEditUser && (isAdmin || item.role?.name !== "Admin") && (
                    <button
                    onClick={() => handleEditUser(item)}
                    className="text-blue-600 hover:text-blue-800"
                    >
                    Edit
                    </button>
                )}

                {canDeleteUser && (isAdmin || item.role?.name !== "Admin") && (
                    <button
                    onClick={() => setDeleteUserId(item._id)}
                    className="text-red-600 hover:text-red-800"
                    >
                    Delete
                    </button>
                )}
                </td>
                </tr>
              ))}
                
              {users.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-gray-500">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Users;
