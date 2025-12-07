import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import { useSidebar } from "../contexts/SidebarContext";

export default function TopNav() {
  const { toggleSidebar } = useSidebar();
  const navigate = useNavigate();

  const handleSSOLogin = () => {
    navigate("/login");
  };

  return (
    <header className="
      fixed top-0 left-0 w-full z-30
      backdrop-blur-xl bg-white/70 
      shadow-[0_2px_20px_rgba(0,0,0,0.08)]
      border-b border-white/30
    ">
      <div className="max-w-screen-xl mx-auto px-3 sm:px-4 lg:px-6 h-[70px] flex items-center justify-between gap-2 sm:gap-4">

        {/* Left section */}
        <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
          {/* Sidebar toggle */}
          <button 
            onClick={toggleSidebar}
            className="p-1.5 sm:p-2 rounded-md hover:bg-gray-100 transition flex-shrink-0"
          >
            <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
          </button>

          {/* Logo + Brand */}
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <div className="
              w-8 h-8 sm:w-10 sm:h-10 rounded-lg 
              bg-gradient-to-br from-orange-500 to-orange-600 
              flex items-center justify-center shadow-md flex-shrink-0
            ">
              <span className="text-white font-bold text-sm sm:text-lg">BT</span>
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-lg font-semibold bg-gradient-to-r from-orange-600 to-purple-600 text-transparent bg-clip-text leading-tight truncate">
                Bharattech
              </h1>
              <p className="text-[10px] sm:text-[11px] text-gray-500 -mt-1 truncate hidden sm:block">Deep-Tech AI Solutions</p>
            </div>
          </div>
        </div>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <NavLink 
            to="/"
            className={({ isActive }) =>
              `pb-1 hover:text-gray-800 transition ${
                isActive 
                  ? "text-black border-b-2 border-orange-500" 
                  : "text-gray-600"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink 
            to="/about"
            className={({ isActive }) =>
              `pb-1 hover:text-gray-800 transition ${
                isActive 
                  ? "text-black border-b-2 border-orange-500" 
                  : "text-gray-600"
              }`
            }
          >
            About
          </NavLink>

          <NavLink 
            to="/services"
            className={({ isActive }) =>
              `pb-1 hover:text-gray-800 transition ${
                isActive 
                  ? "text-black border-b-2 border-orange-500" 
                  : "text-gray-600"
              }`
            }
          >
            Services
          </NavLink>

          <NavLink 
            to="/startups"
            className={({ isActive }) =>
              `pb-1 hover:text-gray-800 transition ${
                isActive 
                  ? "text-black border-b-2 border-orange-500" 
                  : "text-gray-600"
              }`
            }
          >
            Startups
          </NavLink>

          <NavLink 
            to="/contact"
            className={({ isActive }) =>
              `pb-1 hover:text-gray-800 transition ${
                isActive 
                  ? "text-black border-b-2 border-orange-500" 
                  : "text-gray-600"
              }`
            }
          >
            Contact
          </NavLink>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-1.5 sm:gap-2 md:gap-4 flex-shrink-0">

          {/* SSO Login Button */}
          <button
            onClick={handleSSOLogin}
            className="
              px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-white text-xs sm:text-sm font-semibold
              bg-gradient-to-r from-blue-500 to-purple-600
              shadow-md hover:shadow-lg transition
              whitespace-nowrap
            "
          >
            <span className="hidden sm:inline">SSO Login</span>
            <span className="sm:hidden">SSO</span>
          </button>
        </div>

      </div>
    </header>
  );
}
