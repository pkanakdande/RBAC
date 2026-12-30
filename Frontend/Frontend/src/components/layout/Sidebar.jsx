
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  ClipboardList,
  UserCircle,
  LogOut,
  KeyRound
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const permissions = user?.permissions || [];

  const menuItems = [

    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
      permission: "dashboard.view",
    },
    {
      name: "Users",
      path: "/users",
      icon: Users,
      permission: "users.view",
    },
    {
      name: "Roles",
      path: "/roles",
      icon: ShieldCheck,
      permission: "roles.manage",
    },
    {
      name: "Access Requests",
      path: "/access-requests",
      icon: ClipboardList,
      permission: "accessRequests.review",
    },
    {
      name: "My Profile",
      path: "/profile",
      icon: UserCircle,
      permission: "profile.view",
    },
    {
  name: "Request Access",
  path: "/request-access",
  icon: KeyRound,
  permission: "accessRequests.create",
},
  ];

  const visibleMenuItems = menuItems.filter((item) =>
    permissions.includes(item.permission)
  );

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="flex min-h-screen w-64 flex-col bg-gray-900 p-5 text-white">
      <h2 className="mb-8 text-xl font-bold">RBAC System</h2>

      <div className="mb-6 border-b border-gray-700 pb-5">
        <p className="font-semibold">{user?.name}</p>
        <p className="text-sm text-gray-400">
          {typeof user?.role === "string"
            ? user.role
            : user?.role?.name}
        </p>
      </div>

      <nav className="flex-1 space-y-2">
        {visibleMenuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-gray-800"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-6 flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-red-600 hover:text-white"
      >
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
