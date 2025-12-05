import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TopNav from "./components/topnav";
import Sidebar from "./components/sidebar";
import { useSidebar } from "./contexts/SidebarContext";
import "./index.css";
import TaskManagementModal from "./components/TaskManagementModal";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from "./components/ui/card";
import { 
  Briefcase, 
  Clock, 
  CheckCircle, 
  Calendar, 
  FileText, 
  Target,
  User,
  TrendingUp,
  Award,
  Upload,
  Eye,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Key,
  AlertCircle
} from "lucide-react";
import { getTasks, createTask, updateTask, deleteTask, updateTaskStatus, formatDueDate, addTaskFile } from "./services/taskService";

export default function EmployeeDashboard() {
  const navigate = useNavigate();
  const { sidebarOpen } = useSidebar();
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Check if employee is logged in
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("employeeLoggedIn");
    const userRole = localStorage.getItem("userRole");
    if (!isLoggedIn || userRole !== "employee") {
      navigate("/employee-login");
    } else {
      const employeeEmail = localStorage.getItem("employeeEmail") || "employee@gmail.com";
      localStorage.setItem("employeeEmail", employeeEmail);
      loadTasks();
    }
  }, [navigate]);

  // Load tasks from service
  const loadTasks = () => {
    setIsLoading(true);
    try {
      const allTasks = getTasks();
      setTasks(allTasks);
    } catch (error) {
      console.error("Error loading tasks:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("employeeLoggedIn");
    localStorage.removeItem("userRole");
    localStorage.removeItem("employeeEmail");
    navigate("/login");
  };

  // Calculate stats from actual task data
  const employeeStats = [
    { title: "My Tasks", value: tasks.length.toString(), icon: Briefcase, color: "bg-orange-500" },
    { title: "Completed", value: tasks.filter(t => t.status === "Completed").length.toString(), icon: CheckCircle, color: "bg-green-500" },
    { title: "In Progress", value: tasks.filter(t => t.status === "In Progress").length.toString(), icon: Clock, color: "bg-blue-900" },
    { title: "Performance", value: tasks.length > 0 ? Math.round((tasks.filter(t => t.status === "Completed").length / tasks.length) * 100).toString() + "%" : "0%", icon: TrendingUp, color: "bg-purple-600" }
  ];

  // Open modal for adding new task
  const handleAddTask = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  // Open modal for editing task
  const handleEditTask = (task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  // Save task (create or update)
  const handleSaveTask = (taskData) => {
    try {
      if (selectedTask) {
        updateTask(selectedTask.id, taskData);
      } else {
        createTask(taskData);
      }
      loadTasks();
      setIsModalOpen(false);
      setSelectedTask(null);
    } catch (error) {
      alert(error.message || "Error saving task");
    }
  };

  // Delete task
  const handleDeleteTask = () => {
    try {
      deleteTask(selectedTask.id);
      loadTasks();
      setIsModalOpen(false);
      setSelectedTask(null);
    } catch (error) {
      alert(error.message || "Error deleting task");
    }
  };

  // Update task status
  const handleStatusChange = (taskId, newStatus) => {
    try {
      updateTaskStatus(taskId, newStatus);
      loadTasks();
    } catch (error) {
      alert(error.message || "Error updating task status");
    }
  };

  // Handle file upload
  const handleFileUpload = (taskId, file) => {
    if (!file) return;
    
    const fileName = file.name;
    const fileUrl = URL.createObjectURL(file);
    
    try {
      addTaskFile(taskId, fileName, fileUrl);
      loadTasks();
      alert("File uploaded successfully!");
    } catch (error) {
      alert(error.message || "Error uploading file");
    }
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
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
            {/* Enhanced Header */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
              <div className="animate-fade-in-up">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                    <User className="w-6 h-6 text-white" />
                  </div>
              <div>
                    <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                  Employee Dashboard
                </h1>
                <p className="text-sm text-gray-600 mt-1">View tasks, upload work, and check progress (No admin access)</p>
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
                    <span><strong>Certificate Management:</strong> Only Admin can generate, edit, or delete certificates. Employees cannot access certificate features.</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Key className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                    <span><strong>Password Reset:</strong> Contact Admin to request a password reset link if needed.</span>
                  </p>
                  <p className="text-xs text-gray-600 mt-3 pt-3 border-t border-orange-200">
                    Certificate generation and management are restricted to Admin access only.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Employee Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
              {employeeStats.map((stat, index) => {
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

            {/* My Tasks */}
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Target className="w-5 h-5 text-orange-500" />
                    My Tasks
                  </CardTitle>
                  <button
                    onClick={handleAddTask}
                    className="flex items-center gap-2 px-4 py-2 rounded-md bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add Task
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="text-center py-8 text-gray-500">Loading tasks...</div>
                ) : tasks.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No tasks found. Click "Add Task" to create one.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {tasks.map((task) => (
                      <div key={task.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-md hover:bg-gray-100 transition-colors">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <span className="text-sm font-medium">{task.title}</span>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              task.status === "Completed" ? "bg-green-100 text-green-700" :
                              task.status === "In Progress" ? "bg-blue-100 text-blue-700" :
                              "bg-orange-100 text-orange-700"
                            }`}>
                              {task.status}
                            </span>
                            {task.priority && (
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                task.priority === "High" ? "bg-red-100 text-red-700" :
                                task.priority === "Medium" ? "bg-yellow-100 text-yellow-700" :
                                "bg-gray-100 text-gray-700"
                              }`}>
                                {task.priority}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-gray-500">Due: {formatDueDate(task.dueDate)}</div>
                          {task.description && (
                            <div className="text-xs text-gray-400 mt-1">{task.description}</div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => handleEditTask(task)}
                            className="text-orange-500 hover:text-orange-600 text-sm font-medium"
                            title="Edit Task"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          {task.status !== "Completed" && (
                            <>
                              <label className="text-green-500 hover:text-green-600 text-sm font-medium cursor-pointer" title="Upload Work">
                                <Upload className="w-4 h-4" />
                                <input
                                  type="file"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) handleFileUpload(task.id, file);
                                  }}
                                />
                              </label>
                              <button
                                onClick={() => handleStatusChange(task.id, "Completed")}
                                className="text-green-600 hover:text-green-700 text-sm font-medium"
                                title="Mark as Completed"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Task Management Modal */}
            <TaskManagementModal
              task={selectedTask}
              isOpen={isModalOpen}
              onClose={handleCloseModal}
              onSave={handleSaveTask}
              onDelete={handleDeleteTask}
            />

            {/* Upload Work Section */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Upload className="w-5 h-5 text-orange-500" />
                  Upload Work
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-orange-500 transition-colors">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-600 mb-2">Drag and drop files here or</p>
                  <label className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors text-sm font-medium cursor-pointer inline-block">
                    Browse Files
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          alert(`File "${file.name}" selected. Please select a task to upload it to.`);
                        }
                      }}
                    />
                  </label>
                  <p className="text-xs text-gray-500 mt-2">Supported formats: PDF, DOCX, ZIP (Max 10MB)</p>
                </div>
                {/* Show uploaded files from tasks */}
                {tasks.some(t => t.files && t.files.length > 0) && (
                  <div className="mt-4 space-y-2">
                    <p className="text-sm font-medium mb-2">Recent Uploads:</p>
                    {tasks.map(task => 
                      task.files && task.files.map((file, idx) => (
                        <div key={`${task.id}-${idx}`} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-gray-400" />
                            <div>
                              <span className="text-sm">{file.name}</span>
                              <p className="text-xs text-gray-500">Task: {task.title}</p>
                            </div>
                          </div>
                          <span className="text-xs text-green-600">Uploaded</span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Employee Features */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-blue-900" />
                    Upcoming Events
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div>
                        <span className="text-sm font-medium">Team Standup</span>
                        <p className="text-xs text-gray-500">Today, 10:00 AM</p>
                      </div>
                      <Clock className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div>
                        <span className="text-sm font-medium">Project Review</span>
                        <p className="text-xs text-gray-500">Tomorrow, 2:00 PM</p>
                      </div>
                      <Clock className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                    Progress & Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-gray-50 rounded-md">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Task Completion</span>
                        <span className="text-sm font-semibold">
                          {tasks.length > 0 
                            ? Math.round((tasks.filter(t => t.status === "Completed").length / tasks.length) * 100)
                            : 0}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full" 
                          style={{ 
                            width: tasks.length > 0 
                              ? `${(tasks.filter(t => t.status === "Completed").length / tasks.length) * 100}%`
                              : "0%"
                          }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-md">
                      <Award className="w-5 h-5 text-yellow-500" />
                      <div>
                        <span className="text-sm font-medium">Top Performer</span>
                        <p className="text-xs text-gray-500">This month</p>
                      </div>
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
