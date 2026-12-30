
import { useEffect, useState } from "react";
import api from "../api/axios";

const Roles = () => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await api.get("/roles");
        setRoles(response.data.roles || []);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load roles."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRoles();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-2 text-3xl font-bold text-gray-800">
        Role Management
      </h1>

      <p className="mb-6 text-gray-500">
        View roles and their assigned permissions.
      </p>

      {loading && <p>Loading roles...</p>}

      {error && (
        <p className="rounded bg-red-100 p-3 text-red-700">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {roles.map((role) => (
            <div
              key={role._id}
              className="rounded-xl bg-white p-6 shadow"
            >
              <h2 className="mb-4 text-xl font-bold text-gray-800">
                {role.name}
              </h2>

              <p className="mb-3 text-sm font-medium text-gray-500">
                Permissions ({role.permissions?.length || 0})
              </p>

              <div className="flex flex-wrap gap-2">
                {role.permissions?.map((permission) => (
                  <span
                    key={permission}
                    className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700"
                  >
                    {permission}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {roles.length === 0 && (
            <p className="text-gray-500">No roles found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Roles;
