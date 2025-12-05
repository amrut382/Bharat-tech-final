// User Service for managing employees and interns
// This service handles CRUD operations for users

// Initialize users in localStorage if not exists
const initializeUsers = () => {
  const existingUsers = localStorage.getItem('users');
  if (!existingUsers) {
    const defaultUsers = [
      { id: 1, name: "Mike Employee", role: "employee", email: "mike@example.com", status: "Active", createdAt: new Date().toISOString() },
      { id: 2, name: "Emma Intern", role: "intern", email: "emma@example.com", status: "Active", createdAt: new Date().toISOString() },
      { id: 3, name: "David Employee", role: "employee", email: "david@example.com", status: "Inactive", createdAt: new Date().toISOString() },
      { id: 4, name: "Sarah Employee", role: "employee", email: "sarah@example.com", status: "Active", createdAt: new Date().toISOString() },
      { id: 5, name: "John Intern", role: "intern", email: "john@example.com", status: "Active", createdAt: new Date().toISOString() }
    ];
    localStorage.setItem('users', JSON.stringify(defaultUsers));
  }
};

// Get all users (employees and interns only - no admins)
export const getUsers = () => {
  initializeUsers();
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  // Filter out admins and subadmins - only return employees and interns
  return users.filter(user => user.role === 'employee' || user.role === 'intern');
};

// Get user by ID
export const getUserById = (id) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  return users.find(user => user.id === parseInt(id));
};

// Create new user (employee or intern)
export const createUser = (userData) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const newUser = {
    id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
    ...userData,
    createdAt: new Date().toISOString(),
    status: userData.status || 'Active'
  };
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  return newUser;
};

// Update user
export const updateUser = (id, userData) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const index = users.findIndex(user => user.id === parseInt(id));
  
  if (index === -1) {
    throw new Error('User not found');
  }

  // Prevent updating role to admin or subadmin
  if (userData.role === 'admin' || userData.role === 'subadmin') {
    throw new Error('Cannot change role to admin or subadmin');
  }

  users[index] = {
    ...users[index],
    ...userData,
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem('users', JSON.stringify(users));
  return users[index];
};

// Delete user
export const deleteUser = (id) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const filteredUsers = users.filter(user => user.id !== parseInt(id));
  localStorage.setItem('users', JSON.stringify(filteredUsers));
  return true;
};

// Toggle user status
export const toggleUserStatus = (id) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const index = users.findIndex(user => user.id === parseInt(id));
  
  if (index === -1) {
    throw new Error('User not found');
  }

  users[index].status = users[index].status === 'Active' ? 'Inactive' : 'Active';
  users[index].updatedAt = new Date().toISOString();
  localStorage.setItem('users', JSON.stringify(users));
  return users[index];
};

// Search users
export const searchUsers = (searchTerm) => {
  const users = getUsers();
  if (!searchTerm) return users;
  
  const term = searchTerm.toLowerCase();
  return users.filter(user => 
    user.name.toLowerCase().includes(term) ||
    user.email.toLowerCase().includes(term) ||
    user.role.toLowerCase().includes(term)
  );
};

