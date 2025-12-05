// src/components/ui/sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Blocks,
  FileText,
  MousePointerClick,
  GitMerge,
  BookOpen,
  GraduationCap,
  ClipboardList,
  CheckCircle2,
  Video,
  MessageCircle,
  Users,
  Folder,
} from "lucide-react"; // ← All valid icons

export default function Sidebar() {
  return (
    <div className="w-[220px] h-screen fixed left-0 top-0 bg-white border-r shadow-sm flex flex-col">

      {/* Logo */}
      <div className="px-4 py-6 flex items-center gap-3 border-b">
        <div className="w-10 h-10 bg-orange-500 text-white font-bold rounded-lg flex items-center justify-center">
          BT
        </div>
        <span className="font-semibold text-lg">BharatTech</span>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">

        {/* TOP MENU */}
        <div className="space-y-1">
          <SidebarLink path="/dashboard" icon={LayoutDashboard} label="Dashboard" />
          <SidebarLink path="/cms" icon={Blocks} label="CMS" />
          <SidebarLink path="/forms" icon={FileText} label="Forms" />
          <SidebarLink path="/clicks" icon={MousePointerClick} label="Clicks" />
          <SidebarLink path="/split-testing" icon={GitMerge} label="Split Testing" />
        </div>

        {/* SECTION TITLE */}
        <SectionTitle title="LEARNING MANAGEMENT" />

        <div className="space-y-1">
          <SidebarLink path="/courses" icon={BookOpen} label="Courses" />
          <SidebarLink path="/my-learning" icon={GraduationCap} label="My Learning" />
          <SidebarLink path="/assignments" icon={ClipboardList} label="Assignments" />
          <SidebarLink path="/grades" icon={CheckCircle2} label="Grades" />
          <SidebarLink path="/live-classes" icon={Video} label="Live Classes" />
        </div>

        {/* SECTION TITLE */}
        <SectionTitle title="CHAT AND DISCUSSIONS" />

        <div className="space-y-1">
          <SidebarLink path="/chat" icon={MessageCircle} label="Chat" />
          <SidebarLink path="/discussions" icon={Users} label="Discussions" />
        </div>

        {/* SECTION TITLE */}
        <SectionTitle title="RESOURCES" />

        <div className="space-y-1">
          <SidebarLink path="/resources" icon={Folder} label="Resources" />
        </div>
      </div>

      {/* Bottom Box */}
      <div className="p-4 border-t bg-orange-50">
        <div className="font-semibold text-orange-700">Upgrade Plan</div>
        <p className="text-xs text-orange-600 mb-3">
          Unlock premium analytics & unlimited tools
        </p>
        <button className="w-full py-2 bg-orange-500 text-white rounded-md text-sm font-medium hover:bg-orange-600">
          Upgrade Now
        </button>
      </div>

    </div>
  );
}

function SidebarLink({ path, icon: Icon, label }) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `flex items-center gap-3 p-2 rounded-md text-sm transition-all
        ${isActive ? "bg-orange-500 text-white" : "text-gray-700 hover:bg-gray-100"}`
      }
    >
      <Icon className="w-4 h-4" />
      {label}
    </NavLink>
  );
}

function SectionTitle({ title }) {
  return <p className="px-2 text-xs text-gray-400">{title}</p>;
}
