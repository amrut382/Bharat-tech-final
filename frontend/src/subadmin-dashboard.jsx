// src/subadmin-dashboard.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TopNav from "./components/topnav";
import Sidebar from "./components/sidebar";
import { useSidebar } from "./contexts/SidebarContext";
import "./index.css";
import UserManagementModal from "./components/UserManagementModal";
import TaskManagementModal from "./components/TaskManagementModal";
import { getUsers } from "./services/userService";
import { getAllTasks, createTask, updateTask, deleteTask, formatDueDate } from "./services/taskService";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import {
  Users,
  Shield,
  UserCheck,
  CheckCircle,
  TrendingUp,
  LogOut,
  Edit,
  Plus,
  Search,
  Award,
  Key,
  AlertCircle,
  Target,
  Calendar,
  Trash2
} from "lucide-react";
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";

export default function SubAdminDashboard() {
  const navigate = useNavigate();
  const { sidebarOpen } = useSidebar();
  
  // Task management state
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskSearchTerm, setTaskSearchTerm] = useState("");
  const [users, setUsers] = useState([]);

  // auth guard for subadmin
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("subadminLoggedIn");
    const userRole = localStorage.getItem("userRole");
    if (!isLoggedIn || userRole !== "subadmin") {
      navigate("/subadmin-login");
    } else {
      loadUsers();
      loadTasks();
    }
  }, [navigate]);

  // Load users for task assignment
  const loadUsers = () => {
    try {
      const allUsers = getUsers();
      setUsers(allUsers);
    } catch (error) {
      console.error("Error loading users:", error);
    }
  };

  // Load all tasks
  const loadTasks = () => {
    try {
      const allTasks = getAllTasks();
      setTasks(allTasks);
      setFilteredTasks(allTasks);
    } catch (error) {
      console.error("Error loading tasks:", error);
    }
  };

  // Search filter for tasks
  useEffect(() => {
    if (taskSearchTerm) {
      const filtered = tasks.filter(task =>
        task.title.toLowerCase().includes(taskSearchTerm.toLowerCase()) ||
        (task.description && task.description.toLowerCase().includes(taskSearchTerm.toLowerCase())) ||
        task.assignedTo.toLowerCase().includes(taskSearchTerm.toLowerCase())
      );
      setFilteredTasks(filtered);
    } else {
      setFilteredTasks(tasks);
    }
  }, [taskSearchTerm, tasks]);

  const handleLogout = () => {
    localStorage.removeItem("subadminLoggedIn");
    localStorage.removeItem("userRole");
    navigate("/subadmin-login");
  };

  // Task management handlers
  const handleAddTask = () => {
    setSelectedTask(null);
    setIsTaskModalOpen(true);
  };

  const handleEditTask = (task) => {
    setSelectedTask(task);
    setIsTaskModalOpen(true);
  };

  const handleSaveTask = (taskData) => {
    try {
      if (selectedTask) {
        updateTask(selectedTask.id, taskData);
      } else {
        // Add assignedBy for sub-admin
        createTask({
          ...taskData,
          assignedBy: "subadmin"
        });
      }
      loadTasks();
      setIsTaskModalOpen(false);
      setSelectedTask(null);
    } catch (error) {
      alert(error.message || "Error saving task");
    }
  };

  const handleDeleteTask = () => {
    try {
      deleteTask(selectedTask.id);
      loadTasks();
      setIsTaskModalOpen(false);
      setSelectedTask(null);
    } catch (error) {
      alert(error.message || "Error deleting task");
    }
  };

  const handleCloseTaskModal = () => {
    setIsTaskModalOpen(false);
    setSelectedTask(null);
  };

  // Get user name by email
  const getUserName = (email) => {
    const user = users.find(u => u.email === email);
    return user ? user.name : email;
  };

  // Stats mapping — use Admin color mapping:
  // orange (general), blue (active), purple (users), green (links) — but adapted to subadmin semantics
  const subAdminStats = [
    { title: "Team Members", value: "0", icon: Users, color: "orange" },
    { title: "Active Users", value: "0", icon: CheckCircle, color: "blue" },
    { title: "Employees", value: "0", icon: UserCheck, color: "purple" },
    { title: "Interns", value: "0", icon: TrendingUp, color: "green" }
  ];

  const teamGrowthData = [
    { month: "Jan", employees: 15, interns: 8 },
    { month: "Feb", employees: 18, interns: 10 },
    { month: "Mar", employees: 22, interns: 12 },
    { month: "Apr", employees: 25, interns: 13 },
    { month: "May", employees: 28, interns: 15 },
    { month: "Jun", employees: 0, interns: 0 }
  ];

  const statusData = [
    { name: "Active", value: 0, fill: "#10b981" },
    { name: "Inactive", value: 0, fill: "#6b7280" }
  ];

  const roleData = [
    { name: "Employees", value: 0, fill: "#3b82f6" },
    { name: "Interns", value: 0, fill: "#a855f7" }
  ];

  // helper to select icon bg based on chosen Admin color mapping
  const iconBgClass = (colorKey) => {
    switch (colorKey) {
      case "orange":
        return "bg-orange-100 text-orange-600";
      case "blue":
        return "bg-blue-100 text-blue-600";
      case "purple":
        return "bg-purple-100 text-purple-600";
      case "green":
        return "bg-green-100 text-green-600";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <>
      <TopNav />
      <Sidebar />

      <div className={`min-h-screen pt-[86px] transition-all duration-300 ${sidebarOpen ? "lg:pl-[220px]" : "lg:pl-0"} bg-gray-50`}>
        <main className="p-4 md:p-6 lg:p-8 max-w-screen-xl mx-auto">

          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white border border-gray-200 rounded-xl flex items-center justify-center shadow-sm">
                <Shield className="w-6 h-6 text-gray-700" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">Sub-Admin Dashboard</h1>
                <p className="text-sm text-gray-500 mt-1">Manage employees & interns only (Cannot manage admins)</p>
              </div>
            </div>

            <div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-red-200 text-red-600 bg-white hover:bg-red-50 text-sm font-semibold shadow-sm"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>

          {/* Admin-only notice card */}
          <Card className="mb-6 border border-orange-100 bg-white rounded-xl shadow-sm">
            <CardHeader className="px-6 py-4 border-b border-gray-100">
              <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                  <AlertCircle className="w-5 h-5" />
                </div>
                Admin-Only Features
              </CardTitle>
            </CardHeader>
            <CardContent className="px-6 py-5">
              <div className="space-y-3 text-sm text-gray-700">
                <p className="flex items-start gap-3">
                  <div className="mt-0.5">
                    <Award className="w-4 h-4 text-orange-500" />
                  </div>
                  <span><strong>Certificate Management:</strong> Only Admin can generate, edit, or delete certificates. Sub-Admins cannot access certificate features.</span>
                </p>

                <p className="flex items-start gap-3">
                  <div className="mt-0.5">
                    <Key className="w-4 h-4 text-orange-500" />
                  </div>
                  <span><strong>Password Reset Links:</strong> Only Admin can generate password reset links for employees and interns.</span>
                </p>

                <p className="text-xs text-gray-500 mt-3 pt-3 border-t border-gray-100">
                  To access certificate management and password reset features, please contact an Admin.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {subAdminStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${iconBgClass(stat.color)}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Task Management Section */}
          <Card className="mb-6 border border-gray-200 bg-white rounded-xl shadow-sm">
            <CardHeader className="px-6 py-4 border-b border-gray-100 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white border border-gray-200 rounded-lg flex items-center justify-center shadow-sm">
                  <Target className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold text-gray-900">Task Management</CardTitle>
                  <p className="text-xs text-gray-500">Assign and manage tasks for employees & interns</p>
                </div>
              </div>

              <Button
                onClick={handleAddTask}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 text-white hover:bg-orange-700 text-sm font-semibold shadow-sm"
              >
                <Plus className="w-4 h-4" />
                Add Task
              </Button>
            </CardHeader>

            <CardContent className="px-6 py-6">
              {/* Search */}
              <div className="mb-6 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search tasks by title, description, or assigned user..."
                  value={taskSearchTerm}
                  onChange={(e) => setTaskSearchTerm(e.target.value)}
                  className="pl-12 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500"
                />
                {taskSearchTerm && (
                  <button
                    onClick={() => setTaskSearchTerm("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Tasks List */}
              {filteredTasks.length === 0 ? (
                <div className="text-center py-12 text-sm text-gray-500">
                  {taskSearchTerm ? "No tasks found matching your search." : "No tasks found. Click 'Add Task' to create one."}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredTasks.map((task) => (
                    <div
                      key={task.id}
                      className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <h3 className="text-base font-semibold text-gray-900">{task.title}</h3>
                            <Badge
                              className={
                                task.status === "Completed"
                                  ? "bg-green-100 text-green-700 border border-green-200 text-xs"
                                  : task.status === "In Progress"
                                  ? "bg-blue-100 text-blue-700 border border-blue-200 text-xs"
                                  : "bg-orange-100 text-orange-700 border border-orange-200 text-xs"
                              }
                            >
                              {task.status}
                            </Badge>
                            {task.priority && (
                              <Badge
                                className={
                                  task.priority === "High"
                                    ? "bg-red-100 text-red-700 border border-red-200 text-xs"
                                    : task.priority === "Medium"
                                    ? "bg-yellow-100 text-yellow-700 border border-yellow-200 text-xs"
                                    : "bg-gray-100 text-gray-700 border border-gray-200 text-xs"
                                }
                              >
                                {task.priority}
                              </Badge>
                            )}
                          </div>

                          {task.description && (
                            <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                          )}

                          <div className="flex items-center gap-4 text-xs text-gray-500 flex-wrap">
                            <div className="flex items-center gap-1">
                              <UserCheck className="w-3 h-3" />
                              <span>Assigned to: {getUserName(task.assignedTo)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              <span>Due: {formatDueDate(task.dueDate)}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 flex-shrink-0">
                          <Button
                            onClick={() => handleEditTask(task)}
                            className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-900 hover:bg-gray-50 text-sm font-medium"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => {
                              setSelectedTask(task);
                              if (window.confirm(`Are you sure you want to delete "${task.title}"?`)) {
                                handleDeleteTask();
                              }
                            }}
                            className="px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 text-sm font-medium"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
            <Card className="bg-white border border-gray-200 rounded-xl shadow-sm">
              <CardHeader className="px-5 py-4 border-b border-gray-100">
                <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-orange-500" />
                  Team Growth Over Time
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5">
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={teamGrowthData}>
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Line type="monotone" dataKey="employees" stroke="#3b82f6" strokeWidth={2} name="Employees" />
                      <Line type="monotone" dataKey="interns" stroke="#a855f7" strokeWidth={2} name="Interns" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border border-gray-200 rounded-xl shadow-sm">
              <CardHeader className="px-5 py-4 border-b border-gray-100">
                <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  User Status Distribution
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5">
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={statusData}>
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="text-xs text-gray-600">Active: {statusData[0]?.value || 0}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-gray-500" />
                    <span className="text-xs text-gray-600">Inactive: {statusData[1]?.value || 0}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border border-gray-200 rounded-xl shadow-sm lg:col-span-2">
              <CardHeader className="px-5 py-4 border-b border-gray-100">
                <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-700" />
                  Role Distribution
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5">
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={roleData}>
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#6d28d9" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="text-xs text-gray-600">Employees: {roleData[0]?.value || 0}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-purple-500" />
                    <span className="text-xs text-gray-600">Interns: {roleData[1]?.value || 0}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      <TaskManagementModal
        task={selectedTask}
        isOpen={isTaskModalOpen}
        onClose={handleCloseTaskModal}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
        users={users}
        isSubAdmin={true}
      />
    </>
  );
}
