
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const response = await api.get("/dashboard/stats");
        setStats(response.data.stats || response.data);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load dashboard."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  const cards = stats
    ? [
        { title: "Total Employees", value: stats.totalUsers ?? 0 },
        { title: "Active Users", value: stats.activeUsers ?? 0 },
        { title: "Inactive Users", value: stats.inactiveUsers ?? 0 },
        { title: "Admins", value: stats.adminCount ?? 0 },
        { title: "Managers", value: stats.managerCount ?? 0 },
        { title: "Employees", value: stats.employeeCount ?? 0 },
      ]
    : [];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-2 text-3xl font-bold text-gray-800">
        Dashboard
      </h1>

      <p className="mb-8 text-gray-600">
        Welcome, {user?.name || "User"}!
      </p>

      {loading && <p>Loading dashboard...</p>}

      {error && (
        <p className="rounded bg-red-100 p-3 text-red-700">{error}</p>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl bg-white p-6 shadow"
            >
              <p className="text-sm font-medium text-gray-500">
                {card.title}
              </p>
              <p className="mt-2 text-3xl font-bold text-gray-800">
                {card.value}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
