
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./components/layout/MainLayout";
import RequestAccess from "./pages/RequestAccess";
import Login from "./pages/login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Roles from "./pages/Roles";
import AccessRequests from "./pages/AccessRequest";
import Profile from "./pages/Profile";

const App = () => {
  const { isAuthenticated } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated
              ? <Navigate to="/dashboard" replace />
              : <Login />
          }
        />

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route element={<ProtectedRoute permission="dashboard.view" />}>
              <Route path="/dashboard" element={<Dashboard />} />
            </Route>
          <Route
            path="request-access"
            element={
              <ProtectedRoute permission="accessRequests.create" />
            }
          >
            <Route index element={<RequestAccess />} />
          </Route>
            <Route element={<ProtectedRoute permission="users.view" />}>
              <Route path="/users" element={<Users />} />
            </Route>

            <Route element={<ProtectedRoute permission="roles.manage" />}>
              <Route path="/roles" element={<Roles />} />
            </Route>

            <Route element={<ProtectedRoute permission="accessRequests.review" />}>
              <Route path="/access-requests" element={<AccessRequests />} />
            </Route>

            <Route element={<ProtectedRoute permission="profile.view" />}>
              <Route path="/profile" element={<Profile />} />
            </Route>
          </Route>
        </Route>

        <Route
          path="/"
          element={
            <Navigate
              to={isAuthenticated ? "/dashboard" : "/login"}
              replace
            />
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
