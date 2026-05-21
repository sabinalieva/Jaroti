import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar/Sidebar";

export const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="flex">
        <Sidebar />

        {/* ✅ Sağ tərəf */}
        <main className="flex-1 min-w-0 md:ml-72">
          <Outlet />
        </main>
      </div>
    </div>
  );
};