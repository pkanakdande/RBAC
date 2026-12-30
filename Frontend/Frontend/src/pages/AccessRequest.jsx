
import { useEffect, useState } from "react";
import api from "../api/axios";

const AccessRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRequests = async () => {
    try {
      const response = await api.get("/access-requests/pending");
      setRequests(response.data.requests || []);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load access requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleReview = async (id, status) => {
    try {
      await api.patch(`/access-requests/${id}/review`, {
        status,
        reviewComment: "",
      });

      setRequests((previousRequests) =>
        previousRequests.filter((request) => request._id !== id)
      );
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to review request."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-2 text-3xl font-bold text-gray-800">
        Access Requests
      </h1>

      <p className="mb-6 text-gray-500">
        Review pending permission requests.
      </p>

      {loading && <p>Loading requests...</p>}

      {error && (
        <p className="mb-4 rounded bg-red-100 p-3 text-red-700">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="space-y-4">
          {requests.map((request) => (
            <div
              key={request._id}
              className="rounded-xl bg-white p-5 shadow"
            >
              <h2 className="font-bold text-gray-800">
                {request.user?.name || "Unknown User"}
              </h2>

              <p className="text-sm text-gray-500">
                {request.user?.email}
              </p>

              <p className="mt-3 text-sm">
                <strong>Requested permission:</strong>{" "}
                {request.requestedPermission}
              </p>

              <p className="mt-2 text-sm">
                <strong>Reason:</strong> {request.reason}
              </p>

              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => handleReview(request._id, "approved")}
                  className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                >
                  Approve
                </button>

                <button
                  onClick={() => handleReview(request._id, "rejected")}
                  className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}

          {requests.length === 0 && (
            <p className="rounded-xl bg-white p-6 text-center text-gray-500 shadow">
              No pending access requests.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default AccessRequests;
