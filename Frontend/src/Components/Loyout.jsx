import { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import api from "../api/api.js";

function Layout() {
  const navigate = useNavigate();

  let [user, setUser] = useState(
    JSON.parse(localStorage.getItem("loginUser"))
  );

  console.log(user, "from layout");

  const handleLogout = async () => {
    try {
      await api.post("/logout");

      localStorage.removeItem("loginUser");

      setUser(null);

      navigate("/Login");
    } catch (error) {
      console.log("Logout Error:", error);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Sidebar start */}
      <div className="w-64 bg-slate-900 text-white flex flex-col shadow-xl">

        {/* Logo */}
        <div className="px-6 py-7 border-b border-slate-700">
          <h1 className="text-2xl font-bold tracking-wide text-white">
            Shop<span className="text-blue-400">Admin</span>
          </h1>
          <p className="text-xs text-slate-400 mt-2">
            Management Dashboard
          </p>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-6 space-y-2">

          <p className="text-xs uppercase tracking-widest text-slate-500 px-4 mb-4">
            Main Menu
          </p>

          <Link
            to="/product"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-blue-600 hover:text-white transition-all duration-300"
          >
            <span className="text-xl">📦</span>
            <span className="font-medium">Products</span>
          </Link>

          <Link
            to="/categories"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-blue-600 hover:text-white transition-all duration-300"
          >
            <span className="text-xl">📂</span>
            <span className="font-medium">Categories</span>
          </Link>

          {user?.role === "admin" && (
            <Link
              to="/user"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-blue-600 hover:text-white transition-all duration-300"
            >
              <span className="text-xl">👥</span>
              <span className="font-medium">Users</span>
            </Link>
          )}

        </div>

        {/* Sidebar Bottom */}
        <div className="p-4 border-t border-slate-700">

          <div className="flex items-center gap-3 px-3 py-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-lg font-bold">
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>

            <div>
              <p className="text-sm font-semibold text-white">
                {user?.name || "Admin"}
              </p>
              <p className="text-xs text-slate-400">
                {user?.role || "Administrator"}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300"
          >
            <span className="text-xl">↪</span>
            <span className="font-medium">Logout</span>
          </button>

        </div>
      </div>
      {/* Sidebar end */}

      {/* Main area */}
      <div className="flex-1 min-w-0">

        {/* Top Navbar */}
        <div className="h-20 bg-white shadow-sm border-b border-slate-200 flex items-center justify-between px-8">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Admin Dashboard
            </h2>
            <p className="text-sm text-slate-500">
              Manage your shop efficiently
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500">
              Welcome back
            </span>

            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold border border-blue-200">
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>
          </div>

        </div>

        {/* Page Content */}
        <div className="p-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 min-h-[calc(100vh-140px)]">
            <Outlet />
          </div>
        </div>

      </div>

    </div>
  );
}

export default Layout;