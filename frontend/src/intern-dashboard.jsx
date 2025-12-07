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
  GraduationCap, 
  BookOpen, 
  CheckCircle, 
  Clock, 
  FileText, 
  Target,
  Calendar,
  Award,
  Upload,
  Send,
  LogOut,
  Plus,
  Edit,
  Key,
  AlertCircle
} from "lucide-react";
import { getTasks, createTask, updateTask, deleteTask, updateTaskStatus, formatDueDate, addTaskFile } from "./services/taskService";

export default function InternDashboard() {
  const navigate = useNavigate();
  const { sidebarOpen } = useSidebar();
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTaskForSubmission, setSelectedTaskForSubmission] = useState(null);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("internLoggedIn");
    const userRole = localStorage.getItem("userRole");
    if (!isLoggedIn || userRole !== "intern") {
      navigate("/intern-login");
    } else {
      const internEmail = localStorage.getItem("internEmail") || "intern@gmail.com";
      localStorage.setItem("internEmail", internEmail);
      loadTasksForIntern(internEmail);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  const loadTasksForIntern = (email) => {
    setIsLoading(true);
    try {
      const allTasks = getTasks();
      const myTasks = allTasks.filter(t => t.assignedTo === email);
      setTasks(myTasks);
    } catch (e) {
      console.error("Error loading tasks:", e);
    } finally {
      setIsLoading(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("internLoggedIn");
    localStorage.removeItem("userRole");
    localStorage.removeItem("internEmail");
    navigate("/login");
  };

  const handleAddTask = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (taskData) => {
    try {
      if (selectedTask) {
        updateTask(selectedTask.id, taskData);
      } else {
        createTask(taskData);
      }
      const internEmail = localStorage.getItem("internEmail");
      loadTasksForIntern(internEmail);
      setIsModalOpen(false);
      setSelectedTask(null);
    } catch (error) {
      alert(error.message || "Error saving task");
    }
  };

  const handleDeleteTask = () => {
    try {
      deleteTask(selectedTask.id);
      const internEmail = localStorage.getItem("internEmail");
      loadTasksForIntern(internEmail);
      setIsModalOpen(false);
      setSelectedTask(null);
    } catch (error) {
      alert(error.message || "Error deleting task");
    }
  };

  const handleStatusChange = (taskId, newStatus) => {
    try {
      updateTaskStatus(taskId, newStatus);
      const internEmail = localStorage.getItem("internEmail");
      loadTasksForIntern(internEmail);
    } catch (error) {
      alert(error.message || "Error updating task status");
    }
  };

  const handleFileUpload = (taskId, file) => {
    if (!file) return;
    const fileName = file.name;
    const fileUrl = URL.createObjectURL(file);
    try {
      addTaskFile(taskId, fileName, fileUrl);
      const internEmail = localStorage.getItem("internEmail");
      loadTasksForIntern(internEmail);
      setSelectedTaskForSubmission(null);
      alert("Assignment submitted successfully!");
    } catch (error) {
      alert(error.message || "Error submitting assignment");
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  // UI follows same structure as your original intern dashboard, but tasks list is now filtered
  return (
    <>
      <TopNav />
      <Sidebar />

      <div className={`dashboard-container min-h-screen pt-[86px] transition-all duration-300 ${
        sidebarOpen ? 'lg:pl-[220px]' : 'lg:pl-0'
      }`}>
        <div className="flex flex-col lg:flex-row lg:pr-6">
          <main className="flex-1 p-4 md:p-6 lg:p-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
              <div className="animate-fade-in-up">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                      Intern Dashboard
                    </h1>
                    <p className="text-sm text-gray-600 mt-1">View tasks assigned to you, submit assignments, and track progress</p>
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

            {/* Notice */}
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
                    <span><strong>Certificate Management:</strong> Only Admin can generate, edit, or delete certificates. Interns cannot access certificate features.</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Key className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                    <span><strong>Password Reset:</strong> Contact Admin to request a password reset link if needed.</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
              {internStats.map((stat, index) => {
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
                    No tasks assigned to you. Ask sub-admin to assign tasks.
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
                              <label className="text-green-500 hover:text-green-600 text-sm font-medium cursor-pointer" title="Submit Assignment">
                                <Send className="w-4 h-4" />
                                <input
                                  type="file"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                      setSelectedTaskForSubmission(task);
                                      handleFileUpload(task.id, file);
                                    }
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

            <TaskManagementModal
              task={selectedTask}
              isOpen={isModalOpen}
              onClose={handleCloseModal}
              onSave={handleSaveTask}
              onDelete={handleDeleteTask}
            />

            {/* Learning modules, recent submissions, etc. unchanged */}
          </main>
        </div>
      </div>
    </>
  );
}
