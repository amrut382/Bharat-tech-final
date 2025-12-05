// Password Reset Service - Admin only
const RESET_LINKS_KEY = "passwordResetLinks";

// Generate a password reset link
export const generateResetLink = (userEmail, userRole) => {
  try {
    const resetLinks = getResetLinks();
    const resetToken = generateToken();
    const resetLink = {
      id: Date.now().toString(),
      userEmail,
      userRole,
      resetToken,
      link: `${window.location.origin}/reset-password?token=${resetToken}&email=${encodeURIComponent(userEmail)}`,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours
      status: "Pending",
      used: false,
      generatedBy: "admin"
    };
    
    resetLinks.push(resetLink);
    localStorage.setItem(RESET_LINKS_KEY, JSON.stringify(resetLinks));
    return resetLink;
  } catch (error) {
    throw new Error("Failed to generate reset link: " + error.message);
  }
};

// Get all reset links
export const getResetLinks = () => {
  try {
    const links = localStorage.getItem(RESET_LINKS_KEY);
    return links ? JSON.parse(links) : [];
  } catch (error) {
    console.error("Error loading reset links:", error);
    return [];
  }
};

// Generate a random token
const generateToken = () => {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15) + 
         Date.now().toString(36);
};

// Mark reset link as used
export const markResetLinkAsUsed = (token) => {
  try {
    const links = getResetLinks();
    const link = links.find(l => l.resetToken === token);
    if (link) {
      link.used = true;
      link.status = "Used";
      link.usedAt = new Date().toISOString();
      localStorage.setItem(RESET_LINKS_KEY, JSON.stringify(links));
    }
  } catch (error) {
    console.error("Error updating reset link:", error);
  }
};

// Get reset link by token
export const getResetLinkByToken = (token) => {
  const links = getResetLinks();
  return links.find(link => link.resetToken === token && !link.used);
};

