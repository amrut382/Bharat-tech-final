import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TopNav from "./components/topnav";
import Sidebar from "./components/sidebar";
import { useSidebar } from "./contexts/SidebarContext";
import "./index.css";
import CertificateManagementModal from "./components/CertificateManagementModal";
import UserManagementModal from "./components/UserManagementModal";
import { getUsers, createUser, updateUser, deleteUser } from "./services/userService";
import {
  getCertificates,
  createCertificate,
  updateCertificate,
  deleteCertificate,
  searchCertificates
} from "./services/certificateService";

import {
  generateResetLink,
  getResetLinks
} from "./services/passwordResetService";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from "./components/ui/card";

import { Input } from "./components/ui/input";

import {
  Award,
  Key,
  Edit,
  Search,
  Copy,
  CheckCircle,
  LogOut,
  Shield,
  Users,
  Activity,
  Clock,
  MousePointer,
  FileText,
  ArrowUp,
  ArrowDown,
  Share2,
  User,
  Plus 
} from "lucide-react";

import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { sidebarOpen } = useSidebar();

  const [certificates, setCertificates] = useState([]);
  const [filteredCertificates, setFilteredCertificates] = useState([]);
  const [certificateSearchTerm, setCertificateSearchTerm] = useState("");
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);
  const [resetLinks, setResetLinks] = useState([]);
  const [selectedUserForReset, setSelectedUserForReset] = useState(null);
  const [copiedLink, setCopiedLink] = useState(null);
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);


  // Restrict access to admin only
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("loggedIn");
    const userRole = localStorage.getItem("userRole");
    if (!isLoggedIn || userRole !== "admin") {
      navigate("/admin-login");
    }
  }, [navigate]);

  // Load certificates + reset links initially
  useEffect(() => {
    loadCertificates();
    loadResetLinks();
  }, []);

  // Search filter logic
  useEffect(() => {
    if (certificateSearchTerm) {
      const filtered = searchCertificates(certificateSearchTerm);
      setFilteredCertificates(filtered);
    } else {
      setFilteredCertificates(certificates);
    }
  }, [certificateSearchTerm, certificates]);

  const loadCertificates = () => {
    try {
      const allCertificates = getCertificates();
      setCertificates(allCertificates);
      setFilteredCertificates(allCertificates);
    } catch (error) {
      console.error("Error loading certificates:", error);
    }
  };

  // initial load
  useEffect(() => {
    loadUsers();
  }, []);
  
  // search filtering
  useEffect(() => {
  if (searchTerm) {
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  } else {
    setFilteredUsers(users);
  }
}, [searchTerm, users]);


  const handleAddUser = () => {
      setSelectedUser(null);
      setIsModalOpen(true);
    };
  
    const handleEditUser = (user) => {
      setSelectedUser(user);
      setIsModalOpen(true);
    };
  
    const handleSaveUser = (userData) => {
      try {
        let resetLink = null;
        
        if (selectedUser) {
          // Updating existing user
          updateUser(selectedUser.id, userData);
        } else {
          // Creating new user - generate reset link automatically
          createUser(userData);
          // Generate reset link for the new user based on their role
          resetLink = generateResetLink(userData.email, userData.role);
          loadResetLinks(); // Refresh reset links list
        }
        
        loadUsers();
        
        // Don't close modal immediately if it's a new user with reset link
        // The modal will handle closing after showing the reset link
        if (!selectedUser && resetLink) {
          // Return the reset link so modal can display it
          return resetLink;
        } else {
        setIsModalOpen(false);
        setSelectedUser(null);
        }
      } catch (error) {
        alert(error.message || "Error saving user");
      }
    };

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
  
    const handleCloseModal = () => {
      setIsModalOpen(false);
      setSelectedUser(null);
    };

  const loadResetLinks = () => {
    try {
      const links = getResetLinks();
      setResetLinks(links);
    } catch (error) {
      console.error("Error loading reset links:", error);
    }
  };

  const handleAddCertificate = () => {
    setSelectedCertificate(null);
    setIsCertificateModalOpen(true);
  };

  const handleEditCertificate = (certificate) => {
    setSelectedCertificate(certificate);
    setIsCertificateModalOpen(true);
  };

  const handleSaveCertificate = (certificateData) => {
    try {
      if (selectedCertificate) {
        updateCertificate(selectedCertificate.id, certificateData);
      } else {
        createCertificate(certificateData);
      }
      loadCertificates();
      setIsCertificateModalOpen(false);
      setSelectedCertificate(null);
    } catch (error) {
      alert(error.message || "Error saving certificate");
    }
  };

  const handleDeleteCertificate = () => {
    try {
      deleteCertificate(selectedCertificate.id);
      loadCertificates();
      setIsCertificateModalOpen(false);
      setSelectedCertificate(null);
    } catch (error) {
      alert(error.message || "Error deleting certificate");
    }
  };

  const handleGenerateResetLink = (email, role) => {
    try {
      const resetLink = generateResetLink(email, role);
      loadResetLinks(); // Refresh reset links list
      setSelectedUserForReset({ email, role, link: resetLink });
      return resetLink; // Return the link so modal can display it
    } catch (error) {
      alert(error.message || "Error generating reset link");
      throw error; // Re-throw so modal can handle it
    }
  };

  const handleCopyLink = (link) => {
    navigator.clipboard.writeText(link);
    setCopiedLink(link);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  const totalCertificates = certificates.length;
  const activeCertificates = certificates.filter(c => c.status === "Active").length;
  const totalUsers = getUsers().length;
  const totalResetLinks = resetLinks.length;

  return (
    <>
      <TopNav />
      <Sidebar />

      <div
        className={`min-h-screen pt-[70px] transition-all duration-300 overflow-x-hidden ${
          sidebarOpen ? "lg:pl-[220px]" : "lg:pl-0"
        } bg-gray-50`}
      >
        <main className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-screen-xl mx-auto w-full">
                    {/* Page Title */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6 sm:mb-8">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">Manage certificates and password resets</p>
              </div>
            </div>

            <Button
              onClick={handleLogout}
              variant="outline"
              className="border border-red-300 text-red-600 hover:bg-red-50 flex items-center justify-center gap-2 px-4 w-full sm:w-auto"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>

          {/* ---------------- STAT CARDS (Clean LMS Style) ---------------- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">

            {/* Total Certificates */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 shadow-sm flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500 font-medium">Total Certificates</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{totalCertificates}</p>
              </div>
            </div>

            {/* Active Certificates */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 shadow-sm flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500 font-medium">Active Certificates</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{activeCertificates}</p>
              </div>
            </div>

            {/* Total Users */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 shadow-sm flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500 font-medium">Total Users</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{totalUsers}</p>
              </div>
            </div>

            {/* Reset Links */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 shadow-sm flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                <Key className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500 font-medium">Reset Links</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{totalResetLinks}</p>
              </div>
            </div>
          </div>

          {/* ---------------- CERTIFICATE MANAGEMENT ---------------- */}
          <Card className="bg-white border border-gray-200 rounded-xl shadow-sm mb-8">
            <CardHeader className="px-4 sm:px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <CardTitle className="text-base sm:text-lg font-bold text-gray-900">
                    Certificate Management
                  </CardTitle>
                  <p className="text-xs text-gray-500 mt-1">
                    Manage and generate certificates
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  onClick={handleAddCertificate}
                  className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg shadow-sm w-full sm:w-auto"
                >
                  + Generate Certificate
                </Button>
              </div>
            </CardHeader>

            <CardContent className="px-4 sm:px-6 py-4 sm:py-6">

              {/* Search bar */}
              <div className="mb-6 relative">
                <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />

                <Input
                  placeholder="Search certificates…"
                  value={certificateSearchTerm}
                  onChange={(e) => setCertificateSearchTerm(e.target.value)}
                  className="pl-10 sm:pl-12 border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 text-sm sm:text-base"
                />
              </div>

              {/* Empty State */}
              {filteredCertificates.length === 0 ? (
                <div className="text-center py-8 sm:py-12">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
                    No Certificates Found
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500">
                    Try clearing the search or generate a new certificate.
                  </p>
                </div>
              ) : (
                <>
                  {/* Desktop Table View */}
                  <div className="hidden md:block overflow-x-auto border border-gray-200 rounded-xl bg-white shadow-sm">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                          <th className="py-3 px-4 lg:px-6 text-left text-xs font-semibold text-gray-500">
                          Certificate #
                        </th>
                          <th className="py-3 px-4 lg:px-6 text-left text-xs font-semibold text-gray-500">
                          Recipient
                        </th>
                          <th className="py-3 px-4 lg:px-6 text-left text-xs font-semibold text-gray-500">
                          Course
                        </th>
                          <th className="py-3 px-4 lg:px-6 text-left text-xs font-semibold text-gray-500">
                          Type
                        </th>
                          <th className="py-3 px-4 lg:px-6 text-left text-xs font-semibold text-gray-500">
                          Issue Date
                        </th>
                          <th className="py-3 px-4 lg:px-6 text-left text-xs font-semibold text-gray-500">
                          Status
                        </th>
                          <th className="py-3 px-4 lg:px-6 text-left text-xs font-semibold text-gray-500">
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredCertificates.map((cert) => (
                        <tr
                          key={cert.id}
                          className="border-t hover:bg-gray-50"
                        >
                            <td className="py-4 px-4 lg:px-6 font-mono font-semibold text-gray-800 text-xs sm:text-sm">
                            {cert.certificateNumber}
                          </td>

                            <td className="py-4 px-4 lg:px-6">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-orange-200 flex items-center justify-center text-white font-bold flex-shrink-0">
                                {cert.recipientName.charAt(0).toUpperCase()}
                              </div>
                                <div className="min-w-0">
                                  <p className="font-medium text-gray-900 text-sm truncate">
                                  {cert.recipientName}
                                </p>
                                  <p className="text-xs text-gray-500 truncate">
                                  {cert.recipientEmail}
                                </p>
                              </div>
                            </div>
                          </td>

                            <td className="py-4 px-4 lg:px-6 text-gray-800 text-sm">
                            {cert.courseName}
                          </td>

                            <td className="py-4 px-4 lg:px-6">
                              <Badge className="bg-blue-100 text-blue-700 border border-blue-200 text-xs">
                              {cert.certificateType}
                            </Badge>
                          </td>

                            <td className="py-4 px-4 lg:px-6 text-gray-600 text-sm">
                            {new Date(cert.issueDate).toLocaleDateString()}
                          </td>

                            <td className="py-4 px-4 lg:px-6">
                            <Badge
                              className={
                                cert.status === "Active"
                                    ? "bg-green-100 text-green-700 border border-green-200 text-xs"
                                    : "bg-gray-100 text-gray-600 border border-gray-200 text-xs"
                              }
                            >
                              {cert.status}
                            </Badge>
                          </td>

                            <td className="py-4 px-4 lg:px-6">
                            <button
                              onClick={() => handleEditCertificate(cert)}
                                className="text-orange-600 hover:text-orange-700 font-medium text-sm flex items-center gap-1"
                            >
                                <Edit className="w-4 h-4" />
                                <span className="hidden lg:inline">Edit</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                  {/* Mobile Card View */}
                  <div className="md:hidden space-y-4">
                    {filteredCertificates.map((cert) => (
                      <div
                        key={cert.id}
                        className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="w-10 h-10 rounded-lg bg-orange-200 flex items-center justify-center text-white font-bold flex-shrink-0">
                              {cert.recipientName.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-semibold text-gray-900 text-sm truncate">
                                {cert.recipientName}
                              </p>
                              <p className="text-xs text-gray-500 truncate">
                                {cert.recipientEmail}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleEditCertificate(cert)}
                            className="text-orange-600 hover:text-orange-700 p-2 flex-shrink-0"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                        </div>
                        
                        <div className="space-y-2 pt-3 border-t border-gray-100">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">Certificate #</span>
                            <span className="text-xs font-mono font-semibold text-gray-800">
                              {cert.certificateNumber}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">Course</span>
                            <span className="text-xs font-medium text-gray-800">
                              {cert.courseName}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">Type</span>
                            <Badge className="bg-blue-100 text-blue-700 border border-blue-200 text-xs">
                              {cert.certificateType}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">Issue Date</span>
                            <span className="text-xs text-gray-600">
                              {new Date(cert.issueDate).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">Status</span>
                            <Badge
                              className={
                                cert.status === "Active"
                                  ? "bg-green-100 text-green-700 border border-green-200 text-xs"
                                  : "bg-gray-100 text-gray-600 border border-gray-200 text-xs"
                              }
                            >
                              {cert.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Manage Team card */}
          <Card className="mb-6 border border-gray-200 bg-white rounded-xl shadow-sm">
            <CardHeader className="px-6 py-4 border-b border-gray-100 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white border border-gray-200 rounded-lg flex items-center justify-center shadow-sm">
                  <Users className="w-5 h-5 text-gray-700" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold text-gray-900">Manage Team - Employees & Interns Only</CardTitle>
                  <p className="text-xs text-gray-500">(Cannot manage admins)</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleAddUser}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 text-white hover:bg-orange-700 text-sm font-semibold shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add User
                </button>
              </div>
            </CardHeader>

            <CardContent className="px-6 py-6">
              {/* Search */}
              <div className="mb-6 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search by name, email, or role..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Table / Empty */}
              {isLoading ? (
                <div className="text-center py-8 text-sm text-gray-500">Loading users...</div>
              ) : filteredUsers.length === 0 ? (
                <div className="text-center py-12 text-sm text-gray-500">
                  {searchTerm ? "No users found matching your search." : "No users found. Click 'Add User' to create one."}
                </div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="py-3 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                        <th className="py-3 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
                        <th className="py-3 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Email</th>
                        <th className="py-3 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="py-3 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredUsers.map((user) => (
                        <tr key={user.id} className="border-t hover:bg-gray-50 transition-colors">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3">
                              {/* icon circle */}
                              <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-semibold text-white ${
                                user.role === "employee" ? "bg-blue-600" : "bg-purple-600"
                              }`}>
                                {user.name?.charAt(0)?.toUpperCase() || "U"}
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                <div className="text-xs text-gray-500 sm:hidden">{user.email}</div>
                              </div>
                            </div>
                          </td>

                          <td className="py-4 px-6">
                            <span className={`text-xs px-3 py-1.5 rounded-full font-semibold border ${
                              user.role === "employee" ? "bg-blue-50 text-blue-700 border-blue-100" : "bg-purple-50 text-purple-700 border-purple-100"
                            }`}>
                              {user.role}
                            </span>
                          </td>

                          <td className="py-4 px-6 hidden sm:table-cell text-sm text-gray-600">{user.email}</td>

                          <td className="py-4 px-6">
                            <span className={`text-xs px-3 py-1.5 rounded-full font-semibold border ${
                              user.status === "Active" ? "bg-green-50 text-green-700 border-green-100" : "bg-gray-50 text-gray-600 border-gray-100"
                            }`}>
                              {user.status}
                            </span>
                          </td>

                          <td className="py-4 px-6">
                            <button
                              onClick={() => handleEditUser(user)}
                              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-900 hover:bg-gray-50 text-sm font-medium"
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

              <div className="mt-4 p-3 bg-white border border-blue-50 rounded-md text-xs text-blue-700">
                <strong>Note:</strong> You can only manage employees and interns. Admin accounts are not accessible.
              </div>
            </CardContent>
          </Card>
        </main>
      </div>

      <CertificateManagementModal
        certificate={selectedCertificate}
        isOpen={isCertificateModalOpen}
        onClose={() => {
          setIsCertificateModalOpen(false);
          setSelectedCertificate(null);
        }}
        onSave={handleSaveCertificate}
        onDelete={handleDeleteCertificate}
      />

      <UserManagementModal
        user={selectedUser}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveUser}
        onDelete={handleDeleteUser}
        onGenerateLink={handleGenerateResetLink}
      />
    </>
  );
}

