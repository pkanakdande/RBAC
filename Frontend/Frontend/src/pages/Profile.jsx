
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/users/me");
        setProfile(response.data.user || response.data);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return <div className="p-6">Loading profile...</div>;
  }

  if (error) {
    return <div className="m-6 rounded bg-red-100 p-3 text-red-700">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-2 text-3xl font-bold text-gray-800">
        My Profile
      </h1>

      <p className="mb-6 text-gray-500">
        View your account information.
      </p>

      <div className="max-w-xl rounded-xl bg-white p-6 shadow">
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500">Name</p>
            <p className="font-semibold text-gray-800">
              {profile?.name || user?.name}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-semibold text-gray-800">
              {profile?.email || user?.email}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Role</p>
            <p className="font-semibold text-gray-800">
              {profile?.role?.name || user?.role || "N/A"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Status</p>
            <p className="font-semibold capitalize text-green-700">
              {profile?.status || "N/A"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
