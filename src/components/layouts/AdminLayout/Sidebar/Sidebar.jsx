import React from "react"
import { useNavigate } from "react-router";

export const Sidebar = () => {
  const navigate = useNavigate();
 const handleLogout = () => {
  localStorage.removeItem("token");
  navigate("/admin/login");
 }

    return(
        <aside className="hidden md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 bg-white border-r">
          <div className="px-6 py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs tracking-widest text-gray-400">ADMIN PANEL</p>
                <h1 className="text-2xl font-bold tracking-tight">JAROTI</h1>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-gray-100 border">
                v1.0
              </span>
            </div>

            {/* Quick stats */}
          
          </div>

          <nav className="px-3 pb-6">
            <p className="px-3 text-xs font-semibold tracking-widest text-gray-400">
              MENU
            </p>

            <div className="mt-3 space-y-1">
              <a
                href="#"
                className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold bg-black text-white"
              >
                <span className="w-2 h-2 rounded-full bg-white" />
                Products
              </a>
               <button onClick = {handleLogout}  className = "text-red-500 flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-red-100 transition"
                href="#">
              
                <span className="text-red-500 w-2 h-2 rounded-full bg-gray-300 cursor-pointer" />
                Log out
              </button>
            </div>

          </nav>
        </aside>

      
  );
}


       
