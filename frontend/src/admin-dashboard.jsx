import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TopNav from "./components/topnav";
import Sidebar from "./components/sidebar";
import { useSidebar } from "./contexts/SidebarContext";
import "./index.css";
import CertificateManagementModal from "./components/CertificateManagementModal";
import { getUsers } from "./services/userService";
import { getCertificates, createCertificate, updateCertificate, deleteCertificate, searchCertificates } from "./services/certificateService";
import { generateResetLink, getResetLinks } from "./services/passwordResetService";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Award, Key, Plus, Edit, Search, Copy, CheckCircle, LogOut, Shield, Users, FileText, TrendingUp, Activity, Download, Filter, Clock } from "lucide-react";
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

  // Check if admin is logged in
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("loggedIn");
    const userRole = localStorage.getItem("userRole");
    if (!isLoggedIn || userRole !== "admin") {
      navigate("/admin-login");
    }
  }, [navigate]);

  // Load certificates
  useEffect(() => {
    loadCertificates();
    loadResetLinks();
  }, []);

  // Filter certificates based on search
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

  const handleGenerateResetLink = (userEmail, userRole) => {
    try {
      const resetLink = generateResetLink(userEmail, userRole);
      const updatedLinks = [...resetLinks, resetLink];
      setResetLinks(updatedLinks);
      setSelectedUserForReset({ email: userEmail, role: userRole, link: resetLink });
    } catch (error) {
      alert(error.message || "Error generating reset link");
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

  const getUsersForReset = () => {
    const users = getUsers();
    return users.filter(user => user.role === "employee" || user.role === "intern");
  };

  // Calculate stats
  const totalCertificates = certificates.length;
  const activeCertificates = certificates.filter(c => c.status === "Active").length;
  const totalUsers = getUsers().length;
  const totalResetLinks = resetLinks.length;
  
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
                  Admin Dashboard
                </h1>
                    <p className="text-sm text-gray-600 mt-1 flex items-center gap-2">
                      <Badge variant="outline" className="text-xs border-orange-300 text-orange-600">Admin Only</Badge>
                      Manage certificates and password resets
                    </p>
                  </div>
                </div>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200 hover:border-red-300 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
              <Card className="dashboard-stat-card border rounded-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Total Certificates</p>
                      <p className="text-3xl font-bold text-gray-900">{totalCertificates}</p>
                      <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        {activeCertificates} active
                      </p>
                    </div>
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                      <Award className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 card-hover bg-gradient-to-br from-white to-blue-50/50 border-blue-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Active Certificates</p>
                      <p className="text-3xl font-bold text-gray-900">{activeCertificates}</p>
                      <p className="text-xs text-blue-600 mt-1 flex items-center gap-1">
                        <Activity className="w-3 h-3" />
                        {totalCertificates > 0 ? Math.round((activeCertificates / totalCertificates) * 100) : 0}% of total
                      </p>
                    </div>
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                      <CheckCircle className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 card-hover bg-gradient-to-br from-white to-purple-50/50 border-purple-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Total Users</p>
                      <p className="text-3xl font-bold text-gray-900">{totalUsers}</p>
                      <p className="text-xs text-purple-600 mt-1 flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {getUsersForReset().length} eligible
                      </p>
                    </div>
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                      <Users className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 card-hover bg-gradient-to-br from-white to-green-50/50 border-green-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Reset Links</p>
                      <p className="text-3xl font-bold text-gray-900">{totalResetLinks}</p>
                      <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                        <Key className="w-3 h-3" />
                        Generated
                      </p>
                    </div>
                    <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30">
                      <Key className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Certificate Management - Admin Only */}
            <Card className="dashboard-card mb-6 border rounded-xl">
              <CardHeader className="dashboard-header pb-4 border-b">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-md shadow-orange-500/30">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    Certificate Management
                        <Badge variant="outline" className="text-xs border-orange-300 text-orange-600">Admin Only</Badge>
                  </CardTitle>
                      <p className="text-xs text-gray-500 mt-1">Manage and generate certificates for users</p>
                    </div>
                  </div>
                  <Button
                    onClick={handleAddCertificate}
                    className="flex items-center gap-2 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 hover:from-orange-600 hover:via-orange-700 hover:to-orange-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Plus className="w-4 h-4" />
                    Generate Certificate
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                {/* Enhanced Search Bar */}
                <div className="mb-6">
                  <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                    <Input
                      type="text"
                      placeholder="Search certificates by name, email, or certificate number..."
                      value={certificateSearchTerm}
                      onChange={(e) => setCertificateSearchTerm(e.target.value)}
                      className="pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 bg-white shadow-sm hover:shadow-md"
                    />
                    {certificateSearchTerm && (
                      <button
                        onClick={() => setCertificateSearchTerm("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>

                {filteredCertificates.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {certificateSearchTerm ? "No certificates found" : "No certificates yet"}
                    </h3>
                    <p className="text-sm text-gray-600 mb-6 max-w-md mx-auto">
                      {certificateSearchTerm 
                        ? "Try adjusting your search criteria or clear the search to see all certificates." 
                        : "Get started by generating your first certificate for a user."}
                    </p>
                    {!certificateSearchTerm && (
                      <Button
                        onClick={handleAddCertificate}
                        className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 hover:from-orange-600 hover:via-orange-700 hover:to-orange-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all duration-300"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Generate Your First Certificate
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                    <table className="dashboard-table w-full">
                      <thead>
                        <tr>
                          <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">Certificate #</th>
                          <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">Recipient</th>
                          <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">Course</th>
                          <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">Type</th>
                          <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">Issue Date</th>
                          <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
                          <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {filteredCertificates.map((cert, index) => (
                          <tr 
                            key={cert.id} 
                            className="hover:bg-gradient-to-r hover:from-orange-50/50 hover:to-white transition-all duration-200 group"
                          >
                            <td className="py-4 px-6">
                              <div className="text-sm font-bold text-gray-900 font-mono">{cert.certificateNumber}</div>
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center text-white font-semibold text-xs flex-shrink-0">
                                  {cert.recipientName.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-gray-900">{cert.recipientName}</div>
                              <div className="text-xs text-gray-500">{cert.recipientEmail}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              <div className="text-sm font-medium text-gray-900">{cert.courseName}</div>
                            </td>
                            <td className="py-4 px-6">
                              <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200 font-semibold">
                                {cert.certificateType}
                              </Badge>
                            </td>
                            <td className="py-4 px-6">
                              <div className="text-sm text-gray-600 font-medium">
                                {new Date(cert.issueDate).toLocaleDateString('en-US', { 
                                  month: 'short', 
                                  day: 'numeric', 
                                  year: 'numeric' 
                                })}
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              <Badge 
                                className={`font-semibold ${
                                cert.status === "Active" 
                                    ? "bg-green-100 text-green-700 border-green-200" 
                                    : "bg-gray-100 text-gray-700 border-gray-200"
                                }`}
                              >
                                {cert.status}
                              </Badge>
                            </td>
                            <td className="py-4 px-6">
                              <button
                                onClick={() => handleEditCertificate(cert)}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-50 text-orange-600 hover:bg-orange-100 hover:text-orange-700 font-medium text-sm transition-all duration-200 group-hover:shadow-sm"
                              >
                                <Edit className="w-4 h-4" />
                                Edit
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Password Reset Link Generation - Admin Only */}
            <Card className="dashboard-card mb-6 border rounded-xl">
              <CardHeader className="dashboard-header pb-4 border-b">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-500/30">
                    <Key className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  Password Reset Link Generation
                      <Badge variant="outline" className="text-xs border-blue-300 text-blue-600">Admin Only</Badge>
                </CardTitle>
                    <p className="text-xs text-gray-500 mt-1">Generate secure password reset links for employees and interns</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                {getUsersForReset().length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No users found</h3>
                    <p className="text-sm text-gray-600">Add employees or interns first to generate reset links.</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3 mb-6">
                      {getUsersForReset().map((user) => (
                        <Card 
                          key={user.id} 
                          className="border border-gray-200 rounded-xl hover:shadow-md transition-all duration-200 bg-gradient-to-r from-white to-gray-50/50"
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-md shadow-blue-500/30">
                                  {user.name.charAt(0).toUpperCase()}
                                </div>
                          <div>
                                  <div className="text-sm font-bold text-gray-900">{user.name}</div>
                                  <div className="text-xs text-gray-600 flex items-center gap-2 mt-1">
                                    <span>{user.email}</span>
                                    <span>•</span>
                                    <Badge variant="outline" className="text-xs border-gray-300 text-gray-700">
                                      {user.role}
                                    </Badge>
                                  </div>
                                </div>
                          </div>
                              <Button
                            onClick={() => handleGenerateResetLink(user.email, user.role)}
                                className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-500 hover:from-blue-600 hover:via-blue-700 hover:to-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300"
                          >
                                <Key className="w-4 h-4 mr-2" />
                            Generate Link
                              </Button>
                        </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {selectedUserForReset && (
                      <Card className="mt-6 border-2 border-green-200 bg-gradient-to-br from-green-50 to-white rounded-xl shadow-lg">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-md shadow-green-500/30">
                              <CheckCircle className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-green-800">Reset link generated successfully!</h4>
                              <p className="text-xs text-green-700 mt-1">For: {selectedUserForReset.email}</p>
                            </div>
                        </div>
                          <div className="flex items-center gap-3 mb-4">
                          <Input
                            value={selectedUserForReset.link.link}
                            readOnly
                              className="flex-1 text-sm font-mono bg-white border-2 border-green-200 rounded-xl focus:border-green-400"
                          />
                            <Button
                            onClick={() => handleCopyLink(selectedUserForReset.link.link)}
                              className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 ${
                                copiedLink === selectedUserForReset.link.link
                                  ? "bg-green-600 text-white shadow-lg shadow-green-500/30"
                                  : "bg-gradient-to-r from-green-500 via-green-600 to-green-500 hover:from-green-600 hover:via-green-700 hover:to-green-600 text-white shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 hover:-translate-y-0.5"
                              }`}
                          >
                            {copiedLink === selectedUserForReset.link.link ? (
                              <>
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                Copied!
                              </>
                            ) : (
                              <>
                                  <Copy className="w-4 h-4 mr-2" />
                                  Copy Link
                              </>
                            )}
                            </Button>
                        </div>
                          <div className="flex items-center gap-2 text-xs text-gray-600 bg-white/80 rounded-lg p-3 border border-gray-200">
                            <Clock className="w-4 h-4 text-gray-500" />
                            <span className="font-medium">Expires:</span>
                            <span>{new Date(selectedUserForReset.link.expiresAt).toLocaleString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}</span>
                      </div>
                        </CardContent>
                      </Card>
                    )}

                    {resetLinks.length > 0 && (
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                            <Activity className="w-4 h-4 text-blue-500" />
                            Recent Reset Links
                          </h4>
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-700">
                            {resetLinks.length} total
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          {resetLinks.slice(-5).reverse().map((link) => (
                            <Card 
                              key={link.id} 
                              className="border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200 bg-gradient-to-r from-white to-gray-50/50"
                            >
                              <CardContent className="p-3">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <div className={`w-2 h-2 rounded-full ${
                                      link.status === "active" ? "bg-green-500" : "bg-gray-400"
                                    }`}></div>
                                    <div>
                                      <div className="text-xs font-semibold text-gray-900">{link.userEmail}</div>
                                      <div className="text-xs text-gray-500 mt-0.5">
                                        {new Date(link.createdAt).toLocaleDateString('en-US', { 
                                          month: 'short', 
                                          day: 'numeric', 
                                          year: 'numeric',
                                          hour: '2-digit',
                                          minute: '2-digit'
                                        })}
                                      </div>
                                    </div>
                                  </div>
                                  <Badge 
                                    className={`text-xs font-semibold ${
                                      link.status === "active" 
                                        ? "bg-green-100 text-green-700 border-green-200" 
                                        : "bg-gray-100 text-gray-700 border-gray-200"
                                    }`}
                                  >
                                    {link.status}
                                  </Badge>
                            </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </main>
        </div>
      </div>

      {/* Certificate Management Modal */}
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
    </>
  );
}

