import { useState, useEffect } from "react";
import { X, Save, Trash2, Download } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { downloadCertificateHTML } from "../utils/certificateGenerator";

export default function CertificateManagementModal({
  certificate,
  isOpen,
  onClose,
  onSave,
  onDelete
}) {
  const [formData, setFormData] = useState({
    recipientName: "",
    recipientEmail: "",
    certificateType: "Completion",
    courseName: "",
    expiryDate: ""
  });
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (certificate) {
      setFormData({
        recipientName: certificate.recipientName || "",
        recipientEmail: certificate.recipientEmail || "",
        certificateType: certificate.certificateType || "Completion",
        courseName: certificate.courseName || "",
        expiryDate: certificate.expiryDate ? certificate.expiryDate.split('T')[0] : ""
      });
    } else {
      setFormData({
        recipientName: "",
        recipientEmail: "",
        certificateType: "Completion",
        courseName: "",
        expiryDate: ""
      });
    }
  }, [certificate, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.recipientName || !formData.recipientEmail || !formData.courseName) {
      alert("Please fill in all required fields");
      return;
    }
    onSave(formData);
  };

  const handleDownload = () => {
    if (!certificate) {
      alert("No certificate data available to download");
      return;
    }
    
    setIsDownloading(true);
    
    try {
      // Prepare certificate data for download
      const certificateData = {
        recipientName: certificate.recipientName || formData.recipientName,
        recipientEmail: certificate.recipientEmail || formData.recipientEmail,
        certificateType: certificate.certificateType || formData.certificateType,
        courseName: certificate.courseName || formData.courseName,
        certificateNumber: certificate.certificateNumber || 'TEMP-' + Date.now(),
        issueDate: certificate.issueDate || new Date().toISOString(),
        expiryDate: certificate.expiryDate || formData.expiryDate
      };
      
      // Generate and download certificate
      downloadCertificateHTML(certificateData);
      
      // Reset loading state after a short delay
      setTimeout(() => {
        setIsDownloading(false);
      }, 2000);
    } catch (error) {
      console.error("Error downloading certificate:", error);
      alert("Failed to download certificate. Please try again.");
      setIsDownloading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">
            {certificate ? "Edit Certificate" : "Generate New Certificate"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="recipientName" className="text-sm font-semibold">
                Recipient Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="recipientName"
                value={formData.recipientName}
                onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                className="mt-1"
                required
              />
            </div>

            <div>
              <Label htmlFor="recipientEmail" className="text-sm font-semibold">
                Recipient Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="recipientEmail"
                type="email"
                value={formData.recipientEmail}
                onChange={(e) => setFormData({ ...formData, recipientEmail: e.target.value })}
                className="mt-1"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="certificateType" className="text-sm font-semibold">
                Certificate Type
              </Label>
              <select
                id="certificateType"
                value={formData.certificateType}
                onChange={(e) => setFormData({ ...formData, certificateType: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="Completion">Completion</option>
                <option value="Achievement">Achievement</option>
                <option value="Participation">Participation</option>
                <option value="Excellence">Excellence</option>
              </select>
            </div>

            <div>
              <Label htmlFor="expiryDate" className="text-sm font-semibold">
                Expiry Date
              </Label>
              <Input
                id="expiryDate"
                type="date"
                value={formData.expiryDate}
                onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                className="mt-1"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="courseName" className="text-sm font-semibold">
              Course/Program Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="courseName"
              value={formData.courseName}
              onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
              className="mt-1"
              required
            />
          </div>

          {certificate && (
            <div className="bg-gray-50 p-4 rounded-md">
              <p className="text-sm text-gray-600 mb-2">
                <strong>Certificate Number:</strong> {certificate.certificateNumber}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Issue Date:</strong> {new Date(certificate.issueDate).toLocaleDateString()}
              </p>
            </div>
          )}

          <div className="flex items-center gap-3 pt-4 border-t">
            <Button
              type="submit"
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white"
            >
              <Save className="w-4 h-4" />
              {certificate ? "Update Certificate" : "Generate Certificate"}
            </Button>
            
            {certificate && (
              <>
                <Button
                  type="button"
                  onClick={handleDownload}
                  disabled={isDownloading}
                  variant="outline"
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white border-0 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Download className={`w-4 h-4 ${isDownloading ? 'animate-pulse' : ''}`} />
                  {isDownloading ? 'Downloading...' : 'Download Certificate'}
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    if (window.confirm("Are you sure you want to delete this certificate?")) {
                      onDelete();
                    }
                  }}
                  variant="outline"
                  className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </>
            )}
            
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="ml-auto"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

