import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import {
  FaBook,
  FaSignOutAlt,
  FaMicrophone,
  FaTachometerAlt,
  FaBible,
  FaGlobe,
  FaEnvelope,
} from "react-icons/fa";

export default function Dashboard() {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-[#0B3D91] to-[#C62828] text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-white/30">
          Admin Panel
        </div>
        <nav className="flex-1 p-4 space-y-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-3 px-4 py-2 rounded-lg w-full text-left hover:bg-white/20"
          >
            <FaTachometerAlt /> Overview
          </button>
          <button
            onClick={() => navigate("/dashboard/resources")}
            className="flex items-center gap-3 px-4 py-2 rounded-lg w-full text-left hover:bg-white/20"
          >
            <FaMicrophone /> Resources
          </button>
          <button
            onClick={() => navigate("/dashboard/verses")}
            className="flex items-center gap-3 px-4 py-2 rounded-lg w-full text-left hover:bg-white/20"
          >
            <FaBible /> Bible Verses
          </button>
          
          <button
            onClick={() => navigate("/dashboard/newsletter")}
            className="flex items-center gap-3 px-4 py-2 rounded-lg w-full text-left hover:bg-white/20"
          >
            <FaEnvelope /> Newsletter
          </button>
          <button
            onClick={() => navigate("/dashboard/events")}
            className="flex items-center gap-3 px-4 py-2 rounded-lg w-full text-left hover:bg-white/20"
          >
            <FaEnvelope /> Event Banner
          </button>
          <button
            onClick={() => navigate("/dashboard/prayer-request")}
            className="flex items-center gap-3 px-4 py-2 rounded-lg w-full text-left hover:bg-white/20"
          >
            <FaEnvelope /> Prayer Request
          </button>
          <button
            onClick={() => navigate("/dashboard/testimony")}
            className="flex items-center gap-3 px-4 py-2 rounded-lg w-full text-left hover:bg-white/20"
          >
            <FaEnvelope /> Testimonies
          </button>
        </nav>
        <div className="p-4 border-t border-white/30">
          <button
            onClick={() => auth.signOut()}
            className="flex items-center gap-3 px-4 py-2 w-full text-left rounded-lg hover:bg-white/20 transition"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-[#0B3D91]">Admin Dashboard</h1>
          <div className="text-gray-600">
            Welcome, <span className="font-semibold">{user.email}</span>
          </div>
        </header>

        {/* Outlet renders nested pages */}
        <div className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
