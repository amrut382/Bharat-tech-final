import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import TopNav from "./components/topnav";
import Sidebar from "./components/sidebar";
import { useSidebar } from "./contexts/SidebarContext";
import "./index.css";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from "./components/ui/card";
import { Calendar } from "./components/ui/calendar";
import { ExternalLink, Users, MousePointer, FileText, ArrowUp, ArrowDown, Share2, User } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis } from "recharts";

const statsData = [
  { title: "Online Visitor", value: "9", subtitle: "Online Visitor" },
  { title: "Total Events", value: "2,231", subtitle: "Total Events" },
  { title: "Form Submissions", value: "2", subtitle: "Form Submissions" }
];

const chartData = [
  { name: "Jul", visitors: 300 },
  { name: "Aug", visitors: 400 },
  { name: "Sep", visitors: 827 }
];

const pageViewsData = [
  { name: "Jul", views: 800 },
  { name: "Aug", views: 700 },
  { name: "Sep", views: 645 }
];

const pageData = [
  { page: "/Home page", visitors: 532, percentage: 85 },
  { page: "/Pricing", visitors: 450, percentage: 60 },
  { page: "/Contact", visitors: 320, percentage: 40 },
  { page: "/News", visitors: 200, percentage: 25 },
  { page: "/About", visitors: 345, percentage: 45 }
];

const deviceData = [
  { device: "Total visitors", count: "2147", percentage: 100, change: "+2%" },
  { device: "Mac OS", count: "873", percentage: 41, change: "+1%" },
  { device: "Windows", count: "645", percentage: 30, change: "+3%" },
  { device: "iOS", count: "412", percentage: 19, change: "+2%" },
  { device: "Android", count: "217", percentage: 10, change: "+1%" }
];

export default function Dashboard() {
  const { sidebarOpen } = useSidebar();
  const navigate = useNavigate();
  const [isSharing, setIsSharing] = useState(false);
  
  const handleShareDashboard = async () => {
    setIsSharing(true);
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Bharattech Dashboard',
          text: 'Check out my dashboard',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Dashboard link copied to clipboard!');
    }
    setIsSharing(false);
  };
  
  const handleHRMSLogin = () => {
    // In a real app, this would redirect to HRMS system
    window.open('https://hrms.example.com', '_blank');
  };
  
  const handleViewDetails = (type) => {
    // Navigate to respective pages based on type
    if (type === 'visitors') navigate('/clicks');
    else if (type === 'events') navigate('/cms');
    else if (type === 'forms') navigate('/forms');
  };
  
  const handleTabChange = (tab) => {
    // Handle tab switching logic
    console.log('Switched to tab:', tab);
  };
  
  return (
    <>
      <TopNav />
      <Sidebar />

      <div className={`dashboard-container min-h-screen pt-[86px] transition-all duration-300 ${
        sidebarOpen ? 'lg:pl-[220px]' : 'lg:pl-0'
      }`}>
        <div className="flex flex-col lg:flex-row lg:pr-6">
          <main className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
              <div className="animate-fade-in-up">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                      Dashboard
                    </h1>
                    <p className="text-sm text-gray-600 mt-1">Analytics and insights overview</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 flex-1 lg:justify-end">
                <div className="w-full md:w-80">
                  <Calendar />
                </div>
                
                {/* Share Dashboard and Admin */}
                <div className="flex items-center gap-3">
                  <button 
                    onClick={handleShareDashboard}
                    disabled={isSharing}
                    className="dashboard-button-primary flex items-center gap-2 disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    <Share2 className="w-4 h-4" />
                    {isSharing ? 'Sharing...' : 'Share Dashboard'}
                  </button>
                  <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-gray-200">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-900 to-blue-800 flex items-center justify-center shadow-md">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-gray-700">admin</span>
                  </div>
                </div>
              </div>
            </div>

            {/* HRMS Access Card */}
            <Card className="dashboard-card mb-6 border rounded-xl">
              <CardHeader className="dashboard-header pb-4 border-b">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-500/30">
                    <ExternalLink className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">HRMS Access</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-sm font-medium text-gray-700 mb-1">Access your Human Resource Management System</p>
                <p className="text-sm text-gray-600 mb-4">Manage employee records, payroll, and HR processes</p>
                <div className="flex items-center justify-between">
                  <span className="inline-block bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 px-4 py-2 rounded-xl text-xs font-semibold border border-blue-200">HR Management</span>
                  <button 
                    onClick={handleHRMSLogin}
                    className="dashboard-button-secondary flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    HRMS Login
                  </button>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
              <Card className="dashboard-stat-card p-6 border rounded-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">{statsData[0].value}</div>
                    <div className="text-sm font-medium text-gray-600 mb-3">{statsData[0].subtitle}</div>
                    <button 
                      onClick={() => handleViewDetails('visitors')}
                      className="text-orange-600 text-sm font-semibold cursor-pointer hover:text-orange-700 transition-colors flex items-center gap-1"
                    >
                      View details <ArrowUp className="w-3 h-3 rotate-45" />
                    </button>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                </div>
              </Card>
              
              <Card className="dashboard-stat-card p-6 border rounded-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">{statsData[1].value}</div>
                    <div className="text-sm font-medium text-gray-600 mb-3">{statsData[1].subtitle}</div>
                    <button 
                      onClick={() => handleViewDetails('visitors')}
                      className="text-blue-600 text-sm font-semibold cursor-pointer hover:text-blue-700 transition-colors flex items-center gap-1"
                    >
                      View details <ArrowUp className="w-3 h-3 rotate-45" />
                    </button>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/30">
                    <MousePointer className="w-7 h-7 text-white" />
                  </div>
                </div>
              </Card>
              
              <Card className="dashboard-stat-card p-6 border rounded-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">{statsData[2].value}</div>
                    <div className="text-sm font-medium text-gray-600 mb-3">{statsData[2].subtitle}</div>
                    <button 
                      onClick={() => handleViewDetails('visitors')}
                      className="text-red-600 text-sm font-semibold cursor-pointer hover:text-red-700 transition-colors flex items-center gap-1"
                    >
                      View details <ArrowUp className="w-3 h-3 rotate-45" />
                    </button>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/30">
                    <FileText className="w-7 h-7 text-white" />
                  </div>
                </div>
              </Card>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              <Card className="dashboard-chart-card border rounded-xl">
                <CardHeader className="dashboard-header pb-4 border-b">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <CardTitle className="text-base font-bold text-gray-900">Unique Visitor</CardTitle>
                    <select className="text-xs border-2 border-gray-200 rounded-lg px-3 py-1.5 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all">
                      <option>Last 3 months</option>
                    </select>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">827 <span className="text-green-600 text-lg md:text-xl flex items-center gap-1"><ArrowUp className="w-4 h-4" /> 3%</span></div>
                  <div className="h-40 md:h-48 mt-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <XAxis dataKey="name" hide />
                        <YAxis hide />
                        <Line type="monotone" dataKey="visitors" stroke="#f97316" strokeWidth={3} dot={{ fill: '#f97316', r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="dashboard-chart-card border rounded-xl">
                <CardHeader className="dashboard-header pb-4 border-b">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <CardTitle className="text-base font-bold text-gray-900">Page Views</CardTitle>
                    <select className="text-xs border-2 border-gray-200 rounded-lg px-3 py-1.5 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all">
                      <option>Last 3 months</option>
                    </select>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">645 <span className="text-red-600 text-lg md:text-xl flex items-center gap-1"><ArrowDown className="w-4 h-4" /> 18%</span></div>
                  <div className="h-40 md:h-48 mt-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={pageViewsData}>
                        <XAxis dataKey="name" hide />
                        <YAxis hide />
                        <Line type="monotone" dataKey="views" stroke="#9333ea" strokeWidth={3} dot={{ fill: '#9333ea', r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500 via-orange-600 to-orange-500 text-white border-0 md:col-span-2 lg:col-span-1 rounded-xl shadow-xl shadow-orange-500/30 hover:shadow-2xl hover:shadow-orange-500/40 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="font-bold text-lg">Nolio</div>
                    <div className="text-xs opacity-90 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg">1 hour ago</div>
                  </div>
                  <div className="text-4xl md:text-5xl font-extrabold mb-4">32%</div>
                  <p className="text-sm opacity-95 mb-6 leading-relaxed">Insight summarized in this month. This is a success! Analyze and leverage your website...</p>
                  <div className="space-y-2">
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-xs border border-white/10">
                      <div className="font-semibold">• Link clicked • 1 hour ago</div>
                      <div className="mt-1 opacity-90">Page /</div>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-xs border border-white/10">
                      <div className="font-semibold">• Link clicked • 1 hour ago</div>
                      <div className="mt-1 opacity-90">Page /</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
              <Card className="lg:col-span-2 border rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 bg-white/95 backdrop-blur-sm">
                <CardHeader className="pb-4 border-b border-gray-100 bg-gradient-to-r from-gray-50/50 to-white">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 md:gap-4 flex-wrap">
                      <button 
                        onClick={() => handleTabChange('pages')}
                        className="font-bold border-b-2 border-orange-500 pb-2 text-sm text-gray-900 cursor-pointer hover:text-orange-600 transition-colors"
                      >
                        Pages
                      </button>
                      <button 
                        onClick={() => handleTabChange('entry')}
                        className="text-gray-600 text-sm font-medium cursor-pointer hover:text-orange-600 transition-colors"
                      >
                        Entry Pages
                      </button>
                      <button 
                        onClick={() => handleTabChange('exit')}
                        className="text-gray-600 text-sm font-medium cursor-pointer hover:text-orange-600 transition-colors"
                      >
                        Exit Pages
                      </button>
                    </div>
                    <select className="text-xs border-2 border-gray-200 rounded-lg px-3 py-1.5 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all">
                      <option>This month</option>
                    </select>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between text-xs font-semibold text-gray-600 mb-4 uppercase tracking-wide">
                      <span>Pages Name</span>
                      <span>Visitors</span>
                    </div>
                    {pageData.map((p, idx) => (
                      <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors" key={idx}>
                        <div className="flex-1 pr-6">
                          <div className="text-sm font-semibold text-gray-900 mb-2">{p.page}</div>
                          <div className="dashboard-progress-bar">
                            <div className="dashboard-progress-bar-fill" style={{ width: `${p.percentage}%` }} />
                          </div>
                        </div>
                        <div className="w-24 text-right text-sm font-bold text-gray-900">{p.visitors}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 bg-white/95 backdrop-blur-sm">
                <CardHeader className="pb-4 border-b border-gray-100 bg-gradient-to-r from-purple-50/50 to-white">
                  <div className="flex items-center justify-between">
                    <div className="text-base font-bold text-gray-900">Device users</div>
                    <select className="text-xs border-2 border-gray-200 rounded-lg px-3 py-1.5 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all">
                      <option>This month</option>
                    </select>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-5">
                    {deviceData.map((d, i) => (
                      <div key={i} className={i > 0 ? "pt-4 border-t border-gray-100" : ""}>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className={i === 0 ? "font-bold text-gray-900" : "font-medium text-gray-700"}>{d.device}</span>
                          <span className="text-green-600 text-xs font-semibold bg-green-50 px-2 py-0.5 rounded">{d.change}</span>
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <div className="text-xl font-bold text-gray-900">{d.count}</div>
                          <div className="text-xs font-semibold text-gray-600">{d.percentage}%</div>
                        </div>
                        {i < deviceData.length - 1 && (
                          <div className="dashboard-progress-bar mt-3">
                            <div className="dashboard-progress-bar-fill bg-gradient-to-r from-orange-500 via-purple-600 to-purple-900" style={{ width: `${d.percentage}%` }} />
                          </div>
                        )}
                      </div>
                    ))}
                    <div className="mt-6 pt-4 border-t border-gray-200">
                      <p className="text-xs text-gray-600 mb-3 font-medium">You almost reached your goals statistics</p>
                      <button 
                        onClick={() => navigate('/clicks')}
                        className="text-orange-600 text-sm font-semibold cursor-pointer hover:text-orange-700 transition-colors flex items-center gap-1"
                      >
                        View report <ArrowUp className="w-3 h-3 rotate-45" />
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
