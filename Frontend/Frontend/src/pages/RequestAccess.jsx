
import { useEffect, useState } from "react";
import api from "../api/axios";

const RequestAccess = () => {
  const [permissions, setPermissions] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    requestedPermission: "",
    reason: "",
  });

  // Fetch available permissions
  const fetchPermissions = async () => {
    try {
      const response = await api.get("/permissions");
      setPermissions(response.data.permissions || []);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load permissions."
      );
    }
  };

  // Fetch logged-in user's access requests
  const fetchMyRequests = async () => {
    try {
      const response = await api.get("/access-requests/my-requests");
      setMyRequests(response.data.requests || []);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load your requests."
      );
    } finally {
      setLoading(false);
    }
  };

  // Handle form changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit access request
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await api.post("/access-requests", formData);

      setSuccess("Access request submitted successfully!");

      setFormData({
        requestedPermission: "",
        reason: "",
      });

      await fetchMyRequests();
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to submit access request."
      );
    }
  };

  // Load data when page opens
  useEffect(() => {
    fetchPermissions();
    fetchMyRequests();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800">
        Request Access
      </h1>

      <p className="mt-2 text-gray-500">
        Request additional permissions from the Admin.
      </p>

      {/* Error message */}
      {error && (
        <p className="mt-4 rounded bg-red-100 p-3 text-red-700">
          {error}
        </p>
      )}

      {/* Success message */}
      {success && (
        <p className="mt-4 rounded bg-green-100 p-3 text-green-700">
          {success}
        </p>
      )}

      {/* Request form */}
      <form
        onSubmit={handleSubmit}
        className="mt-6 max-w-xl space-y-4 rounded-xl bg-white p-6 shadow"
      >
        <h2 className="text-xl font-bold text-gray-800">
          Request New Permission
        </h2>

        <select
          name="requestedPermission"
          value={formData.requestedPermission}
          onChange={handleChange}
          required
          className="w-full rounded-lg border p-3"
        >
          <option value="">Select Permission</option>

          {permissions.map((permission) => (
            <option key={permission._id} value={permission.key}>
              {permission.key} - {permission.description}
            </option>
          ))}
        </select>

        <textarea
          name="reason"
          value={formData.reason}
          onChange={handleChange}
          placeholder="Explain why you need this permission..."
          required
          rows={4}
          className="w-full rounded-lg border p-3"
        />

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Submit Access Request
        </button>
      </form>

      {/* My Access Requests */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold text-gray-800">
          My Access Requests
        </h2>

        {loading ? (
          <p>Loading requests...</p>
        ) : myRequests.length === 0 ? (
          <p className="text-gray-500">
            You haven't submitted any requests yet.
          </p>
        ) : (
          <div className="space-y-4">
            {myRequests.map((request) => (
              <div
                key={request._id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
              >
                <div>
                  <p className="font-semibold text-gray-800">
                    {request.requestedPermission}
                  </p>

                  <p className="text-sm text-gray-500">
                    {request.reason}
                  </p>
                </div>

                <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium capitalize">
                  {request.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestAccess;
