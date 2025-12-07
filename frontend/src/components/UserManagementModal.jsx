import React, { useState, useEffect } from "react";
import { X, Save, Trash2, UserCheck, Copy, CheckCircle, Clock, Key } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";

export default function UserManagementModal({ user, isOpen, onClose, onSave, onDelete, onGenerateLink }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "employee",
    status: "Active"
  });
  const [errors, setErrors] = useState({});
  const [generatedResetLink, setGeneratedResetLink] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        role: user.role || "employee",
        status: user.status || "Active"
      });
    } else {
      setFormData({
        name: "",
        email: "",
        role: "employee",
        status: "Active"
      });
    }
    setErrors({});
    setGeneratedResetLink(null);
    setCopiedLink(false);
  }, [user, isOpen]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.role || (formData.role !== "employee" && formData.role !== "intern")) {
      newErrors.role = "Role must be employee or intern";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const resetLink = onSave(formData);
      if (resetLink && !user) {
        // Only show reset link for new users
        setGeneratedResetLink(resetLink);
      }
    }
  };

  const handleCopyLink = (link) => {
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${formData.name}?`)) {
      onDelete();
    }
  };

  const handleGenerateLink = () => {
    if (onGenerateLink && formData.email && formData.role) {
      try {
        const resetLink = onGenerateLink(formData.email, formData.role);
        setGeneratedResetLink(resetLink);
      } catch (error) {
        alert(error.message || "Error generating reset link");
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex items-center justify-between pb-3">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-orange-500" />
            {user ? "Edit User" : "Add New User"}
          </CardTitle>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </CardHeader>
        <CardContent>
          {(!generatedResetLink || user) && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <Label htmlFor="name" className="text-sm font-medium mb-1 block">
                Name *
              </Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={errors.name ? "border-red-500" : ""}
                placeholder="Enter full name"
                required
              />
              {errors.name && (
                <p className="text-xs text-red-500 mt-1">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email" className="text-sm font-medium mb-1 block">
                Email *
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={errors.email ? "border-red-500" : ""}
                placeholder="user@example.com"
                required
              />
              {errors.email && (
                <p className="text-xs text-red-500 mt-1">{errors.email}</p>
              )}
            </div>

            {/* Role */}
            <div>
              <Label htmlFor="role" className="text-sm font-medium mb-1 block">
                Role *
              </Label>
              <select
                id="role"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                  errors.role ? "border-red-500" : "border-gray-300"
                }`}
                required
              >
                <option value="employee">Employee</option>
                <option value="intern">Intern</option>
              </select>
              {errors.role && (
                <p className="text-xs text-red-500 mt-1">{errors.role}</p>
              )}
            </div>

            {/* Status */}
            <div>
              <Label htmlFor="status" className="text-sm font-medium mb-1 block">
                Status *
              </Label>
              <select
                id="status"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {/* Generate Reset Link Button - Only show when editing */}
            {user && onGenerateLink && (
              <div className="pt-2">
                <Button
                  type="button"
                  onClick={handleGenerateLink}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center gap-2"
                >
                  <Key className="w-4 h-4" />
                  Generate Reset Link
                </Button>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-4">
              <Button
                type="submit"
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
              >
                <Save className="w-4 h-4 mr-2" />
                {user ? "Update User" : "Create User"}
              </Button>
              {user && (
                <Button
                  type="button"
                  onClick={handleDelete}
                  className="bg-red-500 hover:bg-red-600 text-white"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
              <Button
                type="button"
                onClick={onClose}
                className="bg-gray-500 hover:bg-gray-600"
              >
                Cancel
              </Button>
            </div>
          </form>
          )}

          {/* Reset Link Display - Show for both new users and when generated for existing users */}
          {generatedResetLink && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <h4 className="font-semibold text-green-700 text-sm">
                    Password Reset Link Generated
                  </h4>
                </div>
                
                <div className="mb-3">
                  <Label className="text-xs text-gray-600 mb-1 block">
                    Reset Link for {formData.role} ({formData.email})
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      value={generatedResetLink.link}
                      readOnly
                      className="flex-1 text-xs bg-white border-green-300"
                    />
                    <Button
                      type="button"
                      onClick={() => handleCopyLink(generatedResetLink.link)}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-2"
                    >
                      {copiedLink ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Clock className="w-3 h-3" />
                  <span>
                    Expires: {new Date(generatedResetLink.expiresAt).toLocaleString()}
                  </span>
                </div>

                <p className="text-xs text-gray-500 mt-2">
                  Share this link with the {formData.role} to allow them to set their password.
                </p>

                <div className="mt-4 pt-3 border-t border-green-200 flex gap-2">
                  <Button
                    type="button"
                    onClick={() => {
                      setGeneratedResetLink(null);
                      if (!user) {
                        // If it's a new user, close the modal after showing link
                        onClose();
                      }
                    }}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                  >
                    {user ? "Close" : "Done"}
                  </Button>
                  {user && (
                    <Button
                      type="button"
                      onClick={onClose}
                      className="flex-1 bg-gray-500 hover:bg-gray-600 text-white"
                    >
                      Close Modal
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

