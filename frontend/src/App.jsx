import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { SidebarProvider } from "./contexts/SidebarContext";
import Home from "./home";
import Dashboard from "./dashboard";
import Login from "./login";
import About from "./about";
import Services from "./services";
import Startups from "./startups";
import Contact from "./contact";
import Careers from "./careers";
import CMS from "./cms";
import Forms from "./forms";
import Clicks from "./clicks";
import SplitTesting from "./split-testing";
import AdminDashboard from "./admin-dashboard";
import SubAdminDashboard from "./subadmin-dashboard";
import EmployeeDashboard from "./employee-dashboard";
import InternDashboard from "./intern-dashboard";
  



export default function App() {
  return (
    <SidebarProvider>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/startups" element={<Startups />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/cms" element={<CMS />} />
      <Route path="/forms" element={<Forms />} />
      <Route path="/clicks" element={<Clicks />} />
      <Route path="/split-testing" element={<SplitTesting />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/subadmin-dashboard" element={<SubAdminDashboard />} />
      <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
      <Route path="/intern-dashboard" element={<InternDashboard />} />
    </Routes>
    </SidebarProvider>
  );
}

