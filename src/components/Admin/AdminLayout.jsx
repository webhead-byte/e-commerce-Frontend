// components/admin/AdminLayout.jsx
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";

const AdminLayout = () => {
  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: "#faf9f7", fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
    >
      <AdminSidebar />
      {/* Main content — offset by sidebar width */}
      <main className="flex-1 min-h-screen overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;