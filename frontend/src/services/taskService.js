// Task Service for managing employee tasks
// This service handles CRUD operations for tasks

// Initialize tasks in localStorage if not exists
const initializeTasks = () => {
  const existingTasks = localStorage.getItem('tasks');
  if (!existingTasks) {
    // Get current user email from localStorage (employee or intern)
    const userEmail = localStorage.getItem('employeeEmail') || 
                      localStorage.getItem('internEmail') || 
                      'employee@gmail.com';
    
    // Check if user is intern or employee to set appropriate default tasks
    const isIntern = userEmail.includes('intern') || localStorage.getItem('userRole') === 'intern';
    
    const defaultTasks = isIntern ? [
      { 
        id: 1, 
        title: "Complete React Component", 
        status: "In Progress", 
        dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
        assignedTo: userEmail,
        description: "Complete the React component assignment",
        priority: "High",
        createdAt: new Date().toISOString()
      },
      { 
        id: 2, 
        title: "Write API Documentation", 
        status: "Pending", 
        dueDate: getNextFriday(),
        assignedTo: userEmail,
        description: "Write documentation for the API endpoints",
        priority: "Medium",
        createdAt: new Date().toISOString()
      }
    ] : [
      { 
        id: 1, 
        title: "Complete project documentation", 
        status: "In Progress", 
        dueDate: new Date().toISOString().split('T')[0],
        assignedTo: userEmail,
        description: "Complete the project documentation for the new feature",
        priority: "High",
        createdAt: new Date().toISOString()
      },
      { 
        id: 2, 
        title: "Review code changes", 
        status: "Pending", 
        dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
        assignedTo: userEmail,
        description: "Review the code changes submitted by the team",
        priority: "Medium",
        createdAt: new Date().toISOString()
      },
      { 
        id: 3, 
        title: "Team meeting preparation", 
        status: "Completed", 
        dueDate: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Yesterday
        assignedTo: userEmail,
        description: "Prepare presentation for team meeting",
        priority: "High",
        completedAt: new Date().toISOString(),
        createdAt: new Date().toISOString()
      },
      { 
        id: 4, 
        title: "Submit weekly report", 
        status: "Pending", 
        dueDate: getNextFriday(),
        assignedTo: userEmail,
        description: "Submit the weekly progress report",
        priority: "Medium",
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem('tasks', JSON.stringify(defaultTasks));
  }
};

// Helper function to get next Friday
const getNextFriday = () => {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const daysUntilFriday = (5 - dayOfWeek + 7) % 7 || 7;
  const nextFriday = new Date(today);
  nextFriday.setDate(today.getDate() + daysUntilFriday);
  return nextFriday.toISOString().split('T')[0];
};

// Get all tasks for current user (employee or intern)
export const getTasks = () => {
  initializeTasks();
  // Check if user is employee or intern
  const userEmail = localStorage.getItem('employeeEmail') || 
                    localStorage.getItem('internEmail') || 
                    'employee@gmail.com';
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  return tasks.filter(task => task.assignedTo === userEmail);
};

// Get task by ID
export const getTaskById = (id) => {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  return tasks.find(task => task.id === parseInt(id));
};

// Create new task
export const createTask = (taskData) => {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  // Check if user is employee or intern, or if assignedTo is provided (sub-admin assignment)
  const userEmail = taskData.assignedTo || 
                    localStorage.getItem('employeeEmail') || 
                    localStorage.getItem('internEmail') || 
                    'employee@gmail.com';
  
  const newTask = {
    id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
    ...taskData,
    assignedTo: userEmail,
    status: taskData.status || 'Pending',
    createdAt: new Date().toISOString(),
    assignedBy: taskData.assignedBy || null // Track who assigned the task (sub-admin)
  };
  
  tasks.push(newTask);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  return newTask;
};

// Get all tasks (for sub-admin to see all tasks)
export const getAllTasks = () => {
  initializeTasks();
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  return tasks;
};

// Get tasks assigned to a specific user (for sub-admin)
export const getTasksByUser = (userEmail) => {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  return tasks.filter(task => task.assignedTo === userEmail);
};

// Update task
export const updateTask = (id, taskData) => {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  const index = tasks.findIndex(task => task.id === parseInt(id));
  
  if (index === -1) {
    throw new Error('Task not found');
  }

  // If status is being changed to Completed, add completedAt
  if (taskData.status === 'Completed' && tasks[index].status !== 'Completed') {
    taskData.completedAt = new Date().toISOString();
  }

  tasks[index] = {
    ...tasks[index],
    ...taskData,
    updatedAt: new Date().toISOString()
  };
  
  localStorage.setItem('tasks', JSON.stringify(tasks));
  return tasks[index];
};

// Delete task
export const deleteTask = (id) => {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  const filteredTasks = tasks.filter(task => task.id !== parseInt(id));
  localStorage.setItem('tasks', JSON.stringify(filteredTasks));
  return true;
};

// Update task status
export const updateTaskStatus = (id, status) => {
  return updateTask(id, { status });
};

// Add file/work to task
export const addTaskFile = (id, fileName, fileUrl) => {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  const index = tasks.findIndex(task => task.id === parseInt(id));
  
  if (index === -1) {
    throw new Error('Task not found');
  }

  if (!tasks[index].files) {
    tasks[index].files = [];
  }

  tasks[index].files.push({
    name: fileName,
    url: fileUrl,
    uploadedAt: new Date().toISOString()
  });

  tasks[index].updatedAt = new Date().toISOString();
  localStorage.setItem('tasks', JSON.stringify(tasks));
  return tasks[index];
};

// Get tasks by status
export const getTasksByStatus = (status) => {
  const tasks = getTasks();
  return tasks.filter(task => task.status === status);
};

// Search tasks
export const searchTasks = (searchTerm) => {
  const tasks = getTasks();
  if (!searchTerm) return tasks;
  
  const term = searchTerm.toLowerCase();
  return tasks.filter(task => 
    task.title.toLowerCase().includes(term) ||
    (task.description && task.description.toLowerCase().includes(term))
  );
};

// Format due date for display
export const formatDueDate = (dueDate) => {
  if (!dueDate) return 'No due date';
  
  const today = new Date();
  const due = new Date(dueDate);
  const diffTime = due - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return 'Overdue';
  } else if (diffDays === 0) {
    return 'Today';
  } else if (diffDays === 1) {
    return 'Tomorrow';
  } else if (diffDays < 7) {
    return `In ${diffDays} days`;
  } else {
    return due.toLocaleDateString();
  }
};

