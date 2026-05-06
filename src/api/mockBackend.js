// Initialize mock data in localStorage
const initializeData = () => {
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([
      { id: '1', name: 'Admin User', email: 'admin@test.com', password: 'password', role: 'admin', joinedAt: new Date().toISOString() },
      { id: '2', name: 'Member User', email: 'member@test.com', password: 'password', role: 'member', joinedAt: new Date().toISOString() }
    ]));
  }
  if (!localStorage.getItem('projects')) {
    localStorage.setItem('projects', JSON.stringify([
      { id: '1', name: 'Website Redesign', description: 'Redesign the corporate website with new branding.', members: ['1', '2'], createdAt: new Date().toISOString() },
      { id: '2', name: 'Mobile App V2', description: 'Develop the next version of the mobile application.', members: ['1'], createdAt: new Date().toISOString() }
    ]));
  }
  if (!localStorage.getItem('tasks')) {
    const today = new Date();
    const overdue = new Date(today);
    overdue.setDate(today.getDate() - 2);
    
    const future = new Date(today);
    future.setDate(today.getDate() + 5);

    localStorage.setItem('tasks', JSON.stringify([
      { id: '1', title: 'Design Homepage', description: 'Create wireframes and high fidelity designs for the homepage.', projectId: '1', assigneeId: '2', priority: 'High', status: 'In Progress', dueDate: future.toISOString(), createdAt: new Date().toISOString() },
      { id: '2', title: 'Update dependencies', description: 'Update all npm packages to latest versions.', projectId: '1', assigneeId: '1', priority: 'Low', status: 'Completed', dueDate: overdue.toISOString(), createdAt: new Date().toISOString() },
      { id: '3', title: 'Fix login bug', description: 'Users are occasionally logged out unexpectedly.', projectId: '2', assigneeId: '2', priority: 'High', status: 'Todo', dueDate: overdue.toISOString(), createdAt: new Date().toISOString() }
    ]));
  }
};

initializeData();

const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

const getDb = (key) => JSON.parse(localStorage.getItem(key) || '[]');
const setDb = (key, data) => localStorage.setItem(key, JSON.stringify(data));
const generateId = () => Math.random().toString(36).substr(2, 9);

export const mockBackend = {
  login: async (email, password) => {
    await delay();
    const users = getDb('users');
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) throw { response: { status: 401, data: { message: 'Invalid credentials' } } };
    
    const { password: _, ...userWithoutPassword } = user;
    return { data: { user: userWithoutPassword, token: 'mock-jwt-token-' + user.id } };
  },
  
  register: async (data) => {
    await delay();
    const users = getDb('users');
    if (users.find(u => u.email === data.email)) {
      throw { response: { status: 400, data: { message: 'Email already exists' } } };
    }
    const newUser = {
      id: generateId(),
      name: data.name,
      email: data.email,
      password: data.password,
      role: 'member',
      joinedAt: new Date().toISOString()
    };
    users.push(newUser);
    setDb('users', users);
    const { password: _, ...userWithoutPassword } = newUser;
    return { data: { user: userWithoutPassword, token: 'mock-jwt-token-' + newUser.id } };
  },

  getUsers: async () => {
    await delay();
    const users = getDb('users').map(({ password, ...u }) => u);
    return { data: users };
  },

  updateUserRole: async (id, role) => {
    await delay();
    const users = getDb('users');
    const user = users.find(u => u.id === id);
    if (user) {
      user.role = role;
      setDb('users', users);
    }
    return { data: user };
  },
  
  deleteUser: async (id) => {
    await delay();
    const users = getDb('users').filter(u => u.id !== id);
    setDb('users', users);
    return { data: { success: true } };
  },

  getProjects: async () => {
    await delay();
    return { data: getDb('projects') };
  },

  getProject: async (id) => {
    await delay();
    const project = getDb('projects').find(p => p.id === id);
    if (!project) throw { response: { status: 404, data: { message: 'Not found' } } };
    return { data: project };
  },

  createProject: async (data) => {
    await delay();
    const projects = getDb('projects');
    const newProject = {
      id: generateId(),
      ...data,
      createdAt: new Date().toISOString()
    };
    projects.push(newProject);
    setDb('projects', projects);
    return { data: newProject };
  },

  deleteProject: async (id) => {
    await delay();
    const projects = getDb('projects').filter(p => p.id !== id);
    setDb('projects', projects);
    return { data: { success: true } };
  },

  getTasks: async () => {
    await delay();
    return { data: getDb('tasks') };
  },

  getMyTasks: async (userId) => {
    await delay();
    const tasks = getDb('tasks').filter(t => t.assigneeId === userId);
    return { data: tasks };
  },

  createTask: async (data) => {
    await delay();
    const tasks = getDb('tasks');
    const newTask = {
      id: generateId(),
      ...data,
      status: 'Todo',
      createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    setDb('tasks', tasks);
    return { data: newTask };
  },

  updateTaskStatus: async (id, status) => {
    await delay();
    const tasks = getDb('tasks');
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.status = status;
      setDb('tasks', tasks);
    }
    return { data: task };
  },
  
  deleteTask: async (id) => {
    await delay();
    const tasks = getDb('tasks').filter(t => t.id !== id);
    setDb('tasks', tasks);
    return { data: { success: true } };
  }
};
