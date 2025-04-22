
import { 
  User, 
  Ticket, 
  Comment, 
  Department, 
  Category, 
  UserRole, 
  TicketStatus, 
  TicketPriority 
} from "../types";

// Mock Users
export const users: User[] = [
  {
    id: "1",
    name: "John Admin",
    email: "admin@example.com",
    role: UserRole.SUPER_ADMIN,
    avatarUrl: "https://ui-avatars.com/api/?name=John+Admin&background=0D8ABC&color=fff"
  },
  {
    id: "2",
    name: "Alice Engineer",
    email: "alice@example.com",
    role: UserRole.IT_ENGINEER,
    avatarUrl: "https://ui-avatars.com/api/?name=Alice+Engineer&background=0D8ABC&color=fff"
  },
  {
    id: "3",
    name: "Bob Engineer",
    email: "bob@example.com",
    role: UserRole.IT_ENGINEER,
    avatarUrl: "https://ui-avatars.com/api/?name=Bob+Engineer&background=0D8ABC&color=fff"
  },
  {
    id: "4",
    name: "Carol Marketing",
    email: "carol@example.com",
    role: UserRole.DEPARTMENT_USER,
    department: "Marketing",
    avatarUrl: "https://ui-avatars.com/api/?name=Carol+Marketing&background=0D8ABC&color=fff"
  },
  {
    id: "5",
    name: "Dave Finance",
    email: "dave@example.com",
    role: UserRole.DEPARTMENT_USER,
    department: "Finance",
    avatarUrl: "https://ui-avatars.com/api/?name=Dave+Finance&background=0D8ABC&color=fff"
  },
  {
    id: "6",
    name: "Eve HR",
    email: "eve@example.com",
    role: UserRole.DEPARTMENT_USER,
    department: "Human Resources",
    avatarUrl: "https://ui-avatars.com/api/?name=Eve+HR&background=0D8ABC&color=fff"
  }
];

// Mock Departments
export const departments: Department[] = [
  { id: "1", name: "Marketing" },
  { id: "2", name: "Finance" },
  { id: "3", name: "Human Resources" },
  { id: "4", name: "Operations" },
  { id: "5", name: "IT" },
  { id: "6", name: "Sales" }
];

// Mock Categories
export const categories: Category[] = [
  { id: "1", name: "Hardware" },
  { id: "2", name: "Software" },
  { id: "3", name: "Network" },
  { id: "4", name: "Email" },
  { id: "5", name: "Account" },
  { id: "6", name: "Other" }
];

// Generate a set of mock tickets
export const tickets: Ticket[] = [
  {
    id: "1",
    title: "Can't access my email",
    description: "I'm unable to login to my company email since this morning.",
    status: TicketStatus.OPEN,
    priority: TicketPriority.HIGH,
    createdAt: new Date(2023, 3, 15),
    updatedAt: new Date(2023, 3, 15),
    createdBy: users[3], // Carol from Marketing
    department: "Marketing",
    category: "Email"
  },
  {
    id: "2",
    title: "Need new monitor",
    description: "My current monitor has a crack and needs replacement.",
    status: TicketStatus.IN_PROGRESS,
    priority: TicketPriority.MEDIUM,
    createdAt: new Date(2023, 3, 10),
    updatedAt: new Date(2023, 3, 16),
    createdBy: users[4], // Dave from Finance
    assignedTo: users[1], // Alice Engineer
    department: "Finance",
    category: "Hardware"
  },
  {
    id: "3",
    title: "Software installation request",
    description: "Need Adobe Creative Suite installed on my machine.",
    status: TicketStatus.RESOLVED,
    priority: TicketPriority.LOW,
    createdAt: new Date(2023, 3, 5),
    updatedAt: new Date(2023, 3, 12),
    createdBy: users[3], // Carol from Marketing
    assignedTo: users[2], // Bob Engineer
    department: "Marketing",
    category: "Software"
  },
  {
    id: "4",
    title: "VPN not connecting",
    description: "Unable to connect to the company VPN when working remotely.",
    status: TicketStatus.PENDING,
    priority: TicketPriority.HIGH,
    createdAt: new Date(2023, 3, 14),
    updatedAt: new Date(2023, 3, 15),
    createdBy: users[5], // Eve from HR
    assignedTo: users[2], // Bob Engineer
    department: "Human Resources",
    category: "Network"
  },
  {
    id: "5",
    title: "Password reset",
    description: "Forgot my password to the HR portal.",
    status: TicketStatus.CLOSED,
    priority: TicketPriority.MEDIUM,
    createdAt: new Date(2023, 3, 8),
    updatedAt: new Date(2023, 3, 9),
    createdBy: users[5], // Eve from HR
    assignedTo: users[1], // Alice Engineer
    department: "Human Resources",
    category: "Account"
  },
  {
    id: "6",
    title: "Printer not working",
    description: "The shared printer on the 2nd floor is not responding.",
    status: TicketStatus.OPEN,
    priority: TicketPriority.LOW,
    createdAt: new Date(2023, 3, 16),
    updatedAt: new Date(2023, 3, 16),
    createdBy: users[4], // Dave from Finance
    department: "Finance",
    category: "Hardware"
  },
  {
    id: "7",
    title: "New employee setup",
    description: "New marketing associate starting Monday needs full system setup.",
    status: TicketStatus.IN_PROGRESS,
    priority: TicketPriority.HIGH,
    createdAt: new Date(2023, 3, 12),
    updatedAt: new Date(2023, 3, 15),
    createdBy: users[3], // Carol from Marketing
    assignedTo: users[1], // Alice Engineer
    department: "Marketing",
    category: "Other"
  },
  {
    id: "8",
    title: "File server access",
    description: "Need access to the department file server.",
    status: TicketStatus.CLOSED,
    priority: TicketPriority.MEDIUM,
    createdAt: new Date(2023, 3, 1),
    updatedAt: new Date(2023, 3, 3),
    createdBy: users[5], // Eve from HR
    assignedTo: users[2], // Bob Engineer
    department: "Human Resources",
    category: "Account"
  }
];

// Generate mock comments
export const comments: Comment[] = [
  {
    id: "1",
    content: "I've assigned this to Alice for investigation.",
    createdAt: new Date(2023, 3, 15, 10, 30),
    createdBy: users[0], // John Admin
    ticketId: "1"
  },
  {
    id: "2",
    content: "I'm looking into this issue. Will update soon.",
    createdAt: new Date(2023, 3, 15, 11, 45),
    createdBy: users[1], // Alice Engineer
    ticketId: "1"
  },
  {
    id: "3",
    content: "Ordered a new monitor. Should arrive by Friday.",
    createdAt: new Date(2023, 3, 16, 9, 15),
    createdBy: users[1], // Alice Engineer
    ticketId: "2"
  },
  {
    id: "4",
    content: "Installation completed. Please verify it works for you.",
    createdAt: new Date(2023, 3, 12, 14, 20),
    createdBy: users[2], // Bob Engineer
    ticketId: "3"
  },
  {
    id: "5",
    content: "I've checked and it's working fine now. Thanks!",
    createdAt: new Date(2023, 3, 12, 16, 5),
    createdBy: users[3], // Carol Marketing
    ticketId: "3"
  },
  {
    id: "6",
    content: "There seems to be an issue with the VPN server. Working on it.",
    createdAt: new Date(2023, 3, 15, 13, 10),
    createdBy: users[2], // Bob Engineer
    ticketId: "4"
  },
  {
    id: "7",
    content: "Waiting for IT security approval to reset your password.",
    createdAt: new Date(2023, 3, 8, 15, 30),
    createdBy: users[1], // Alice Engineer
    ticketId: "5"
  },
  {
    id: "8",
    content: "Password has been reset. Check your email for instructions.",
    createdAt: new Date(2023, 3, 9, 10, 0),
    createdBy: users[1], // Alice Engineer
    ticketId: "5"
  }
];

// Current logged in user (for demo purposes)
export let currentUser: User | null = null;

// Function to simulate login
export const loginUser = (email: string, password: string): User | null => {
  // For demo, any password will work
  const user = users.find(u => u.email === email);
  if (user) {
    currentUser = user;
    return user;
  }
  return null;
};

// Function to log out
export const logoutUser = () => {
  currentUser = null;
};

// Function to get current user
export const getCurrentUser = (): User | null => {
  return currentUser;
};

// Function to get all tickets (with filtering options)
export const getTickets = (
  status?: TicketStatus, 
  priority?: TicketPriority,
  department?: string,
  assignedToId?: string,
  createdById?: string
): Ticket[] => {
  let filteredTickets = [...tickets];
  
  if (status) {
    filteredTickets = filteredTickets.filter(t => t.status === status);
  }
  
  if (priority) {
    filteredTickets = filteredTickets.filter(t => t.priority === priority);
  }
  
  if (department) {
    filteredTickets = filteredTickets.filter(t => t.department === department);
  }
  
  if (assignedToId) {
    filteredTickets = filteredTickets.filter(t => t.assignedTo?.id === assignedToId);
  }
  
  if (createdById) {
    filteredTickets = filteredTickets.filter(t => t.createdBy.id === createdById);
  }
  
  return filteredTickets;
};

// Function to get a ticket by ID
export const getTicketById = (id: string): Ticket | undefined => {
  return tickets.find(t => t.id === id);
};

// Function to create a new ticket
export const createTicket = (
  title: string,
  description: string,
  priority: TicketPriority,
  department: string,
  category: string,
  createdById: string
): Ticket => {
  const createdBy = users.find(u => u.id === createdById);
  if (!createdBy) throw new Error("User not found");
  
  const newTicket: Ticket = {
    id: (tickets.length + 1).toString(),
    title,
    description,
    status: TicketStatus.OPEN,
    priority,
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy,
    department,
    category
  };
  
  tickets.push(newTicket);
  return newTicket;
};

// Function to update a ticket
export const updateTicket = (
  id: string,
  updates: Partial<Ticket>
): Ticket => {
  const ticketIndex = tickets.findIndex(t => t.id === id);
  if (ticketIndex === -1) throw new Error("Ticket not found");
  
  const updatedTicket = {
    ...tickets[ticketIndex],
    ...updates,
    updatedAt: new Date()
  };
  
  tickets[ticketIndex] = updatedTicket;
  return updatedTicket;
};

// Function to assign a ticket
export const assignTicket = (
  ticketId: string,
  engineerId: string
): Ticket => {
  const engineer = users.find(u => u.id === engineerId && u.role === UserRole.IT_ENGINEER);
  if (!engineer) throw new Error("Engineer not found");
  
  return updateTicket(ticketId, {
    assignedTo: engineer,
    status: TicketStatus.IN_PROGRESS
  });
};

// Function to change ticket status
export const changeTicketStatus = (
  ticketId: string,
  status: TicketStatus
): Ticket => {
  return updateTicket(ticketId, { status });
};

// Function to get comments for a ticket
export const getTicketComments = (ticketId: string): Comment[] => {
  return comments.filter(c => c.ticketId === ticketId)
    .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
};

// Function to add a comment to a ticket
export const addComment = (
  ticketId: string,
  content: string,
  userId: string
): Comment => {
  const user = users.find(u => u.id === userId);
  if (!user) throw new Error("User not found");
  
  const newComment: Comment = {
    id: (comments.length + 1).toString(),
    content,
    createdAt: new Date(),
    createdBy: user,
    ticketId
  };
  
  comments.push(newComment);
  return newComment;
};

// Function to get ticket statistics
export const getTicketStats = () => {
  const totalTickets = tickets.length;
  const openTickets = tickets.filter(t => t.status === TicketStatus.OPEN).length;
  const inProgressTickets = tickets.filter(t => t.status === TicketStatus.IN_PROGRESS).length;
  const pendingTickets = tickets.filter(t => t.status === TicketStatus.PENDING).length;
  const resolvedTickets = tickets.filter(t => t.status === TicketStatus.RESOLVED).length;
  const closedTickets = tickets.filter(t => t.status === TicketStatus.CLOSED).length;
  
  const highPriorityTickets = tickets.filter(t => t.priority === TicketPriority.HIGH || t.priority === TicketPriority.CRITICAL).length;
  
  // Get tickets per department
  const ticketsPerDepartment = departments.map(dept => ({
    name: dept.name,
    count: tickets.filter(t => t.department === dept.name).length
  }));
  
  // Get tickets per category
  const ticketsPerCategory = categories.map(cat => ({
    name: cat.name,
    count: tickets.filter(t => t.category === cat.name).length
  }));
  
  // Get tickets resolved by each engineer
  const engineers = users.filter(u => u.role === UserRole.IT_ENGINEER);
  const ticketsPerEngineer = engineers.map(eng => ({
    name: eng.name,
    count: tickets.filter(t => 
      t.assignedTo?.id === eng.id && 
      (t.status === TicketStatus.RESOLVED || t.status === TicketStatus.CLOSED)
    ).length
  }));
  
  return {
    totalTickets,
    openTickets,
    inProgressTickets,
    pendingTickets,
    resolvedTickets,
    closedTickets,
    highPriorityTickets,
    ticketsPerDepartment,
    ticketsPerCategory,
    ticketsPerEngineer
  };
};
