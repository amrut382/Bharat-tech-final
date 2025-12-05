// Certificate Service - Admin only
const CERTIFICATES_KEY = "certificates";

// Initialize default certificates if none exist
const initializeCertificates = () => {
  const existing = localStorage.getItem(CERTIFICATES_KEY);
  if (!existing) {
    const defaultCertificates = [
      {
        id: "1",
        recipientName: "John Doe",
        recipientEmail: "john@example.com",
        certificateType: "Completion",
        courseName: "React Development",
        issueDate: new Date().toISOString(),
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        certificateNumber: "CERT-2024-001",
        status: "Active",
        createdBy: "admin"
      },
      {
        id: "2",
        recipientName: "Jane Smith",
        recipientEmail: "jane@example.com",
        certificateType: "Achievement",
        courseName: "Full Stack Development",
        issueDate: new Date().toISOString(),
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        certificateNumber: "CERT-2024-002",
        status: "Active",
        createdBy: "admin"
      }
    ];
    localStorage.setItem(CERTIFICATES_KEY, JSON.stringify(defaultCertificates));
    return defaultCertificates;
  }
  return JSON.parse(existing);
};

// Get all certificates
export const getCertificates = () => {
  try {
    const certificates = localStorage.getItem(CERTIFICATES_KEY);
    if (!certificates) {
      return initializeCertificates();
    }
    return JSON.parse(certificates);
  } catch (error) {
    console.error("Error loading certificates:", error);
    return [];
  }
};

// Create a new certificate
export const createCertificate = (certificateData) => {
  try {
    const certificates = getCertificates();
    const newCertificate = {
      id: Date.now().toString(),
      ...certificateData,
      certificateNumber: `CERT-${new Date().getFullYear()}-${String(certificates.length + 1).padStart(3, '0')}`,
      issueDate: new Date().toISOString(),
      status: "Active",
      createdBy: "admin"
    };
    certificates.push(newCertificate);
    localStorage.setItem(CERTIFICATES_KEY, JSON.stringify(certificates));
    return newCertificate;
  } catch (error) {
    throw new Error("Failed to create certificate: " + error.message);
  }
};

// Update a certificate
export const updateCertificate = (id, certificateData) => {
  try {
    const certificates = getCertificates();
    const index = certificates.findIndex(cert => cert.id === id);
    if (index === -1) {
      throw new Error("Certificate not found");
    }
    certificates[index] = {
      ...certificates[index],
      ...certificateData,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(CERTIFICATES_KEY, JSON.stringify(certificates));
    return certificates[index];
  } catch (error) {
    throw new Error("Failed to update certificate: " + error.message);
  }
};

// Delete a certificate
export const deleteCertificate = (id) => {
  try {
    const certificates = getCertificates();
    const filtered = certificates.filter(cert => cert.id !== id);
    localStorage.setItem(CERTIFICATES_KEY, JSON.stringify(filtered));
  } catch (error) {
    throw new Error("Failed to delete certificate: " + error.message);
  }
};

// Search certificates
export const searchCertificates = (searchTerm) => {
  const certificates = getCertificates();
  if (!searchTerm) return certificates;
  
  const term = searchTerm.toLowerCase();
  return certificates.filter(cert =>
    cert.recipientName.toLowerCase().includes(term) ||
    cert.recipientEmail.toLowerCase().includes(term) ||
    cert.certificateNumber.toLowerCase().includes(term) ||
    cert.courseName.toLowerCase().includes(term)
  );
};

