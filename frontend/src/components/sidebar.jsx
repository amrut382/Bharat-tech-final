// src/components/sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { useSidebar } from "../contexts/SidebarContext";
import {
  LayoutDashboard,
  Columns,
  FileText,
  MousePointer,
  GitMerge,
  BookOpen,
  GraduationCap,
  Clipboard,
  CheckCircle,
  Video,
  MessageCircle,
  Users,
  Folder,
  UserCircle,
  Globe,
  Hash,
  Type,
  Zap,
  Settings
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

/**
 * NOTE: use icon components by assigning to local `Icon` variable before rendering.
 * This prevents JSX from treating the icon as a lowercase tag.
 */

const MENU_TOP = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "CMS", icon: Columns, path: "/cms" },
  { label: "Forms", icon: FileText, path: "/forms" },
  { label: "Clicks", icon: MousePointer, path: "/clicks" },
  { label: "Split Testing", icon: GitMerge, path: "/split-testing" }
];

const MENU_LEARNING = [
  { label: "Courses", icon: BookOpen, path: "/courses" },
  { label: "My Learning", icon: GraduationCap, path: "/my-learning" },
  { label: "Assignments", icon: Clipboard, path: "/assignments" },
  { label: "Grades", icon: CheckCircle, path: "/grades" },
  { label: "Live Classes", icon: Video, path: "/live-classes" },
  { label: "Instructors", icon: UserCircle, path: "/instructors" }
];

const MENU_CHAT = [
  { label: "Chat", icon: MessageCircle, path: "/chat" },
  { label: "Discussions", icon: Users, path: "/discussions" }
];

const MENU_RESOURCES = [
  { label: "Resources", icon: Folder, path: "/resources" }
];

const MENU_APP = [
  { label: "Webflow", icon: Globe, path: "/webflow" },
  { label: "Framer", icon: Hash, path: "/framer" },
  { label: "Typeform", icon: Type, path: "/typeform" }
];

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useSidebar();
  
  // Close sidebar on mobile when a link is clicked
  const handleLinkClick = () => {
    if (window.innerWidth < 1024) { // lg breakpoint
      toggleSidebar();
    }
  };
  
  return (
    <>
      {/* Mobile backdrop overlay */}
      {sidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={toggleSidebar}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed
        flex
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        w-[220px] 
        h-full lg:h-[calc(100vh-70px)]
        left-0 
        top-0 lg:top-[70px]
        bg-white
        border-r border-gray-200 
        shadow-xl 
        flex-col z-50 lg:z-20 
        transition-transform duration-300 ease-in-out
      `}>
      {/* Enhanced Search Bar */}
      <div className="px-4 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50/50 to-white flex-shrink-0">
        <div className="relative group">
          <input
            type="text"
            placeholder="Search"
            className="w-full px-3 py-2.5 text-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-300 bg-white shadow-sm hover:shadow-md"
          />
          <span className="absolute right-3 top-2.5 text-gray-400 text-xs font-semibold">/</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 min-h-0">
        <p className="px-3 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">NAVIGATION</p>
        {/* Top section */}
        <div className="space-y-1">
          {MENU_TOP.map((item, idx) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={idx}
                to={item.path}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30" 
                      : "text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:text-orange-600"
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        <p className="px-3 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">LEARNING MANAGEMENT</p>

        <div className="space-y-1">
          {MENU_LEARNING.map((item, idx) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={idx}
                to={item.path}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30" 
                      : "text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:text-orange-600"
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        <p className="px-3 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">CHAT AND DISCUSSIONS</p>

        <div className="space-y-1">
          {MENU_CHAT.map((item, idx) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={idx}
                to={item.path}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30" 
                      : "text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:text-orange-600"
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        <p className="px-3 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">RESOURCES</p>

        <div className="space-y-1">
          {MENU_RESOURCES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={idx}
                to={item.path}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30" 
                      : "text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:text-orange-600"
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        <p className="px-3 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">APP</p>

        <div className="space-y-1">
          {MENU_APP.map((item, idx) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={idx}
                to={item.path}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30" 
                      : "text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:text-orange-600"
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* Enhanced Bottom Section */}
      <div className="px-4 pb-4 pt-4 space-y-3 border-t border-gray-200 bg-gradient-to-b from-white to-gray-50/50 flex-shrink-0">
        {/* View x Event Limit Card - Extra Compact Size */}
        <Card className="border-0 bg-gradient-to-br from-orange-500 via-orange-600 to-orange-500 rounded-md shadow-sm shadow-orange-500/20 overflow-hidden">
          <CardContent className="p-1.5 text-white">
            <div className="flex items-center justify-center mb-0.5">
              <div className="w-5 h-5 bg-white/20 backdrop-blur-sm rounded flex items-center justify-center">
                <Zap className="w-2.5 h-2.5 text-yellow-300" />
              </div>
          </div>
            <div className="text-[10px] font-bold mb-0.5 text-center leading-tight">View x Event Limit</div>
            <div className="text-[8px] opacity-90 mb-1 text-center font-medium leading-tight">2250/4500000000 • expires 3 days</div>
            <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-[8px] font-semibold py-0.5 px-1.5 rounded transition-all duration-300">
            Learn more
          </button>
          </CardContent>
        </Card>

        {/* Upgrade plan Button */}
        <Button
          variant="premium"
          className="w-full bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 hover:from-slate-800 hover:via-slate-700 hover:to-slate-800 text-white text-sm font-semibold py-3 px-4 rounded-xl shadow-lg shadow-slate-900/30 hover:shadow-xl hover:shadow-slate-900/40 hover:-translate-y-0.5 transition-all duration-300"
        >
          Upgrade plan <span className="ml-2">→</span>
        </Button>

        {/* Bottom Icons */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 shadow-md shadow-orange-500/30 cursor-pointer hover:scale-110 transition-transform duration-300"></div>
          <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200">
            <Settings className="w-5 h-5 text-gray-600 hover:text-orange-600 transition-colors" />
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
