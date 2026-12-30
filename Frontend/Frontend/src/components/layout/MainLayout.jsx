
import { Outlet } from "react-router-dom";
import Sidebar from "./SideBar";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
