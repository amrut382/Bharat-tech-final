import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TopNav from "./components/topnav";
import Sidebar from "./components/sidebar";
import { useSidebar } from "./contexts/SidebarContext";
import "./index.css";
import UserManagementModal from "./components/UserManagementModal";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from "./components/ui/card";
import { Input } from "./components/ui/input";
import { 
  Users, 
  Shield, 
  BarChart3, 
  UserCheck, 
  FileText, 
  CheckCircle,
  TrendingUp,
  LogOut,
  Edit,
  Plus,
  Search,
  Award,
  Key,
  AlertCircle
} from "lucide-react";
import { getUsers, createUser, updateUser, deleteUser, searchUsers } from "./services/userService";
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";

export default function SubAdminDashboard() {
  const navigate = useNavigate();
  const { sidebarOpen } = useSidebar();
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Check if subadmin is logged in
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("subadminLoggedIn");
    const userRole = localStorage.getItem("userRole");
    if (!isLoggedIn || userRole !== "subadmin") {
      navigate("/subadmin-login");
    }
  }, [navigate]);

  // Load users on component mount
  useEffect(() => {
    loadUsers();
  }, []);

  // Filter users based on search term
  useEffect(() => {
    if (searchTerm) {
      const filtered = searchUsers(searchTerm);
      setFilteredUsers(filtered);
    } else {
      setFilteredUsers(users);
    }
  }, [searchTerm, users]);

  // Load users from service
  const loadUsers = () => {
    setIsLoading(true);
    try {
      const allUsers = getUsers();
      setUsers(allUsers);
      setFilteredUsers(allUsers);
    } catch (error) {
      console.error("Error loading users:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("subadminLoggedIn");
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  // Open modal for adding new user
  const handleAddUser = () => {
    setSelectedUser(null);
    setIsModalOpen(true);
  };

  // Open modal for editing user
  const handleEditUser = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  // Save user (create or update)
  const handleSaveUser = (userData) => {
    try {
      if (selectedUser) {
        updateUser(selectedUser.id, userData);
      } else {
        createUser(userData);
      }
      loadUsers();
      setIsModalOpen(false);
      setSelectedUser(null);
    } catch (error) {
      alert(error.message || "Error saving user");
    }
  };

  // Delete user
  const handleDeleteUser = () => {
    try {
      deleteUser(selectedUser.id);
      loadUsers();
      setIsModalOpen(false);
      setSelectedUser(null);
    } catch (error) {
      alert(error.message || "Error deleting user");
    }
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  // Calculate stats from actual user data
  const subAdminStats = [
    { title: "Team Members", value: users.length.toString(), icon: Users, color: "bg-orange-500" },
    { title: "Active Users", value: users.filter(u => u.status === "Active").length.toString(), icon: CheckCircle, color: "bg-green-500" },
    { title: "Employees", value: users.filter(u => u.role === "employee").length.toString(), icon: UserCheck, color: "bg-blue-900" },
    { title: "Interns", value: users.filter(u => u.role === "intern").length.toString(), icon: TrendingUp, color: "bg-purple-600" }
  ];

  // Chart data - Team Growth Over Time
  const teamGrowthData = [
    { month: "Jan", employees: 15, interns: 8 },
    { month: "Feb", employees: 18, interns: 10 },
    { month: "Mar", employees: 22, interns: 12 },
    { month: "Apr", employees: 25, interns: 13 },
    { month: "May", employees: 28, interns: 15 },
    { month: "Jun", employees: users.filter(u => u.role === "employee").length, interns: users.filter(u => u.role === "intern").length }
  ];

  // Chart data - Status Distribution
  const statusData = [
    { name: "Active", value: users.filter(u => u.status === "Active").length, fill: "#10b981" },
    { name: "Inactive", value: users.filter(u => u.status === "Inactive").length, fill: "#6b7280" }
  ];

  // Chart data - Role Distribution
  const roleData = [
    { name: "Employees", value: users.filter(u => u.role === "employee").length, fill: "#3b82f6" },
    { name: "Interns", value: users.filter(u => u.role === "intern").length, fill: "#a855f7" }
  ];

  return (
    <>
      <TopNav />
      <Sidebar />

      <div className={`dashboard-container min-h-screen pt-[86px] transition-all duration-300 ${
        sidebarOpen ? 'lg:pl-[220px]' : 'lg:pl-0'
      }`}>
        <div className="flex flex-col lg:flex-row lg:pr-6">
          <main className="flex-1 p-4 md:p-6 lg:p-8">
            {/* Enhanced Header */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
              <div className="animate-fade-in-up">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
              <div>
                    <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                  Sub-Admin Dashboard
                </h1>
                    <p className="text-sm text-gray-600 mt-1 flex items-center gap-2">
                      Manage employees & interns only (Cannot manage admins)
                    </p>
                  </div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-500 via-red-600 to-red-500 hover:from-red-600 hover:via-red-700 hover:to-red-600 text-white text-sm font-semibold shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>

            {/* Restricted Features Notice */}
            <Card className="mb-6 border-orange-200 bg-orange-50/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base sm:text-lg font-semibold flex items-center gap-2 text-orange-700">
                  <AlertCircle className="w-5 h-5" />
                  Admin-Only Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-gray-700">
                  <p className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                    <span><strong>Certificate Management:</strong> Only Admin can generate, edit, or delete certificates. Sub-Admins cannot access certificate features.</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Key className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                    <span><strong>Password Reset Links:</strong> Only Admin can generate password reset links for employees and interns.</span>
                  </p>
                  <p className="text-xs text-gray-600 mt-3 pt-3 border-t border-orange-200">
                    To access certificate management and password reset features, please contact an Admin.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Sub Admin Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
              {subAdminStats.map((stat, index) => {
                const Icon = stat.icon;
                const gradientColors = {
                  "bg-orange-500": "from-orange-500 to-orange-600",
                  "bg-green-500": "from-green-500 to-green-600",
                  "bg-blue-900": "from-blue-900 to-blue-800",
                  "bg-purple-600": "from-purple-600 to-purple-700"
                };
                return (
                  <Card key={index} className="dashboard-stat-card p-6 border rounded-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                        <div className="text-sm font-medium text-gray-600">{stat.title}</div>
                      </div>
                      <div className={`w-14 h-14 bg-gradient-to-br ${gradientColors[stat.color]} rounded-xl flex items-center justify-center shadow-lg`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Enhanced Manage Employees & Interns Only */}
            <Card className="dashboard-card mb-6 border rounded-xl">
              <CardHeader className="dashboard-header pb-4 border-b">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-md shadow-orange-500/30">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        Manage Team - Employees & Interns Only
                    <span className="text-xs text-gray-500 font-normal">(Cannot manage admins)</span>
                  </CardTitle>
                    </div>
                  </div>
                  <button
                    onClick={handleAddUser}
                    className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 hover:from-orange-600 hover:via-orange-700 hover:to-orange-600 text-white text-sm font-semibold shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto"
                  >
                    <Plus className="w-4 h-4" />
                    Add User
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Enhanced Search Bar */}
                <div className="mb-6">
                  <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                    <Input
                      type="text"
                      placeholder="Search by name, email, or role..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 bg-white shadow-sm hover:shadow-md text-sm"
                    />
                    {searchTerm && (
                      <button
                        onClick={() => setSearchTerm("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>

                {isLoading ? (
                  <div className="text-center py-8 text-sm text-gray-500">Loading users...</div>
                ) : filteredUsers.length === 0 ? (
                  <div className="text-center py-8 text-xs sm:text-sm text-gray-500 px-4">
                    {searchTerm ? "No users found matching your search." : "No users found. Click 'Add User' to create one."}
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                    <table className="dashboard-table w-full">
                      <thead>
                        <tr>
                          <th className="px-4 sm:px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Name</th>
                          <th className="px-4 sm:px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Role</th>
                          <th className="px-4 sm:px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider hidden sm:table-cell">Email</th>
                          <th className="px-4 sm:px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
                          <th className="px-4 sm:px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {filteredUsers.map((user) => (
                          <tr key={user.id} className="hover:bg-gradient-to-r hover:from-orange-50/50 hover:to-white transition-all duration-200 group">
                            <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-semibold text-xs flex-shrink-0 ${
                                  user.role === "employee" ? "bg-gradient-to-br from-green-400 to-green-600" : "bg-gradient-to-br from-purple-400 to-purple-600"
                                }`}>
                                  {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-gray-900">{user.name}</div>
                              <div className="text-xs text-gray-500 sm:hidden">{user.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                              <span className={`text-xs px-3 py-1.5 rounded-full font-semibold border ${
                                user.role === "employee" 
                                  ? "bg-green-100 text-green-700 border-green-200" 
                                  : "bg-purple-100 text-purple-700 border-purple-200"
                              }`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden sm:table-cell font-medium">{user.email}</td>
                            <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                              <span className={`text-xs px-3 py-1.5 rounded-full font-semibold border ${
                                user.status === "Active" 
                                  ? "bg-green-100 text-green-700 border-green-200" 
                                  : "bg-gray-100 text-gray-700 border-gray-200"
                              }`}>
                                {user.status}
                              </span>
                            </td>
                            <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                              <button
                                onClick={() => handleEditUser(user)}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-50 text-orange-600 hover:bg-orange-100 hover:text-orange-700 font-medium text-sm transition-all duration-200 group-hover:shadow-sm"
                              >
                                <Edit className="w-4 h-4" />
                                <span className="hidden sm:inline">Manage</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                  <p className="text-xs text-blue-700">
                    <strong>Note:</strong> You can only manage employees and interns. Admin accounts are not accessible.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
              {/* Team Growth Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base sm:text-lg font-semibold flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
                    Team Growth Over Time
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-48 sm:h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={teamGrowthData}>
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                        <Line 
                          type="monotone" 
                          dataKey="employees" 
                          stroke="#3b82f6" 
                          strokeWidth={2} 
                          name="Employees"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="interns" 
                          stroke="#a855f7" 
                          strokeWidth={2} 
                          name="Interns"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Status Distribution Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base sm:text-lg font-semibold flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                    User Status Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-48 sm:h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={statusData}>
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span className="text-xs sm:text-sm text-gray-600">Active: {statusData[0]?.value || 0}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                      <span className="text-xs sm:text-sm text-gray-600">Inactive: {statusData[1]?.value || 0}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Role Distribution Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base sm:text-lg font-semibold flex items-center gap-2">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5 text-blue-900" />
                    Role Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-48 sm:h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={roleData}>
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span className="text-xs sm:text-sm text-gray-600">Employees: {roleData[0]?.value || 0}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                      <span className="text-xs sm:text-sm text-gray-600">Interns: {roleData[1]?.value || 0}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* User Management Modal */}
            <UserManagementModal
              user={selectedUser}
              isOpen={isModalOpen}
              onClose={handleCloseModal}
              onSave={handleSaveUser}
              onDelete={handleDeleteUser}
            />
          </main>
        </div>
      </div>
    </>
  );
}
