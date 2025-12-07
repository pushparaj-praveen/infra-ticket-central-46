
import { 
  User, 
  Ticket, 
  Comment, 
  Department, 
  Category, 
  UserRole, 
  TicketStatus, 
  TicketPriority,
  CloseReason,
  StatusHistoryItem
} from "../types";

// Mock Users - Per MVP: 2 Super Admins (hardcoded fallback for all assignments)
export const users: User[] = [
  {
    id: "1",
    name: "Super Admin A",
    email: "admin.a@example.com",
    role: UserRole.SUPER_ADMIN,
    avatarUrl: "https://ui-avatars.com/api/?name=Super+Admin+A&background=8B5CF6&color=fff"
  },
  {
    id: "2",
    name: "Super Admin B",
    email: "admin.b@example.com",
    role: UserRole.SUPER_ADMIN,
    avatarUrl: "https://ui-avatars.com/api/?name=Super+Admin+B&background=8B5CF6&color=fff"
  },
  {
    id: "3",
    name: "Alice Engineer",
    email: "alice@example.com",
    role: UserRole.ENGINEER,
    avatarUrl: "https://ui-avatars.com/api/?name=Alice+Engineer&background=0EA5E9&color=fff"
  },
  {
    id: "4",
    name: "Bob Engineer",
    email: "bob@example.com",
    role: UserRole.ENGINEER,
    avatarUrl: "https://ui-avatars.com/api/?name=Bob+Engineer&background=0EA5E9&color=fff"
  },
  {
    id: "5",
    name: "Carol Marketing",
    email: "carol@example.com",
    role: UserRole.EMPLOYEE,
    department: "Marketing",
    avatarUrl: "https://ui-avatars.com/api/?name=Carol+Marketing&background=10B981&color=fff"
  },
  {
    id: "6",
    name: "Dave Finance",
    email: "dave@example.com",
    role: UserRole.EMPLOYEE,
    department: "Finance",
    avatarUrl: "https://ui-avatars.com/api/?name=Dave+Finance&background=10B981&color=fff"
  },
  {
    id: "7",
    name: "Eve HR",
    email: "eve@example.com",
    role: UserRole.EMPLOYEE,
    department: "Human Resources",
    avatarUrl: "https://ui-avatars.com/api/?name=Eve+HR&background=10B981&color=fff"
  }
];

// Get Super Admins for auto-assignment (per MVP spec)
export const getSuperAdmins = (): User[] => {
  return users.filter(u => u.role === UserRole.SUPER_ADMIN);
};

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

// Generate a set of mock tickets with status history
export const tickets: Ticket[] = [
  {
    id: "TKT-001",
    title: "Can't access my email",
    description: "I'm unable to login to my company email since this morning. The error says 'Invalid credentials' but I'm sure my password is correct.",
    status: TicketStatus.OPEN,
    priority: TicketPriority.HIGH,
    createdAt: new Date(2024, 11, 1, 9, 30),
    updatedAt: new Date(2024, 11, 1, 9, 30),
    createdBy: users[4],
    assignedTo: users[0], // Auto-assigned to Super Admin A
    department: "Marketing",
    category: "Email",
    statusHistory: [
      { status: TicketStatus.OPEN, changedAt: new Date(2024, 11, 1, 9, 30), changedBy: users[4] }
    ]
  },
  {
    id: "TKT-002",
    title: "Need new monitor",
    description: "My current monitor has a crack and needs replacement. The crack is affecting visibility of text.",
    status: TicketStatus.IN_PROGRESS,
    priority: TicketPriority.MEDIUM,
    createdAt: new Date(2024, 10, 28, 14, 0),
    updatedAt: new Date(2024, 10, 29, 10, 15),
    createdBy: users[5],
    assignedTo: users[2],
    department: "Finance",
    category: "Hardware",
    statusHistory: [
      { status: TicketStatus.OPEN, changedAt: new Date(2024, 10, 28, 14, 0), changedBy: users[5] },
      { status: TicketStatus.IN_PROGRESS, changedAt: new Date(2024, 10, 29, 10, 15), changedBy: users[2] }
    ]
  },
  {
    id: "TKT-003",
    title: "Software installation request",
    description: "Need Adobe Creative Suite installed on my machine for the upcoming campaign projects.",
    status: TicketStatus.RESOLVED,
    priority: TicketPriority.LOW,
    createdAt: new Date(2024, 10, 20, 11, 0),
    updatedAt: new Date(2024, 10, 25, 16, 30),
    resolvedAt: new Date(2024, 10, 25, 16, 30),
    createdBy: users[4],
    assignedTo: users[3],
    department: "Marketing",
    category: "Software",
    statusHistory: [
      { status: TicketStatus.OPEN, changedAt: new Date(2024, 10, 20, 11, 0), changedBy: users[4] },
      { status: TicketStatus.IN_PROGRESS, changedAt: new Date(2024, 10, 22, 9, 0), changedBy: users[3] },
      { status: TicketStatus.RESOLVED, changedAt: new Date(2024, 10, 25, 16, 30), changedBy: users[3], reason: "Installation completed successfully" }
    ]
  },
  {
    id: "TKT-004",
    title: "VPN not connecting",
    description: "Unable to connect to the company VPN when working remotely. Getting timeout errors.",
    status: TicketStatus.IN_PROGRESS,
    priority: TicketPriority.HIGH,
    createdAt: new Date(2024, 11, 2, 8, 45),
    updatedAt: new Date(2024, 11, 2, 11, 0),
    createdBy: users[6],
    assignedTo: users[3],
    department: "Human Resources",
    category: "Network",
    statusHistory: [
      { status: TicketStatus.OPEN, changedAt: new Date(2024, 11, 2, 8, 45), changedBy: users[6] },
      { status: TicketStatus.IN_PROGRESS, changedAt: new Date(2024, 11, 2, 11, 0), changedBy: users[3] }
    ]
  },
  {
    id: "TKT-005",
    title: "Password reset",
    description: "Forgot my password to the HR portal and need it reset.",
    status: TicketStatus.CLOSED,
    priority: TicketPriority.MEDIUM,
    createdAt: new Date(2024, 10, 15, 10, 0),
    updatedAt: new Date(2024, 10, 16, 14, 0),
    resolvedAt: new Date(2024, 10, 15, 16, 0),
    closedAt: new Date(2024, 10, 16, 14, 0),
    closeReason: CloseReason.APPROVED,
    createdBy: users[6],
    assignedTo: users[2],
    department: "Human Resources",
    category: "Account",
    statusHistory: [
      { status: TicketStatus.OPEN, changedAt: new Date(2024, 10, 15, 10, 0), changedBy: users[6] },
      { status: TicketStatus.IN_PROGRESS, changedAt: new Date(2024, 10, 15, 11, 0), changedBy: users[2] },
      { status: TicketStatus.RESOLVED, changedAt: new Date(2024, 10, 15, 16, 0), changedBy: users[2], reason: "Password reset completed" },
      { status: TicketStatus.CLOSED, changedAt: new Date(2024, 10, 16, 14, 0), changedBy: users[6], reason: "Approved by requester" }
    ]
  },
  {
    id: "TKT-006",
    title: "Printer not working",
    description: "The shared printer on the 2nd floor is not responding. Tried restarting but no luck.",
    status: TicketStatus.OPEN,
    priority: TicketPriority.LOW,
    createdAt: new Date(2024, 11, 3, 13, 30),
    updatedAt: new Date(2024, 11, 3, 13, 30),
    createdBy: users[5],
    assignedTo: users[1], // Auto-assigned to Super Admin B
    department: "Finance",
    category: "Hardware",
    statusHistory: [
      { status: TicketStatus.OPEN, changedAt: new Date(2024, 11, 3, 13, 30), changedBy: users[5] }
    ]
  },
  {
    id: "TKT-007",
    title: "New employee setup",
    description: "New marketing associate starting Monday needs full system setup including email, software, and hardware.",
    status: TicketStatus.IN_PROGRESS,
    priority: TicketPriority.HIGH,
    createdAt: new Date(2024, 11, 1, 15, 0),
    updatedAt: new Date(2024, 11, 2, 9, 0),
    createdBy: users[4],
    assignedTo: users[2],
    department: "Marketing",
    category: "Other",
    statusHistory: [
      { status: TicketStatus.OPEN, changedAt: new Date(2024, 11, 1, 15, 0), changedBy: users[4] },
      { status: TicketStatus.IN_PROGRESS, changedAt: new Date(2024, 11, 2, 9, 0), changedBy: users[2] }
    ]
  },
  {
    id: "TKT-008",
    title: "File server access",
    description: "Need access to the department file server for quarterly reports.",
    status: TicketStatus.CLOSED,
    priority: TicketPriority.MEDIUM,
    createdAt: new Date(2024, 10, 10, 9, 0),
    updatedAt: new Date(2024, 10, 14, 9, 0),
    resolvedAt: new Date(2024, 10, 11, 14, 0),
    closedAt: new Date(2024, 10, 14, 9, 0),
    closeReason: CloseReason.AUTO_TIMEOUT,
    createdBy: users[6],
    assignedTo: users[3],
    department: "Human Resources",
    category: "Account",
    statusHistory: [
      { status: TicketStatus.OPEN, changedAt: new Date(2024, 10, 10, 9, 0), changedBy: users[6] },
      { status: TicketStatus.IN_PROGRESS, changedAt: new Date(2024, 10, 10, 11, 0), changedBy: users[3] },
      { status: TicketStatus.RESOLVED, changedAt: new Date(2024, 10, 11, 14, 0), changedBy: users[3] },
      { status: TicketStatus.CLOSED, changedAt: new Date(2024, 10, 14, 9, 0), changedBy: users[0], reason: "Auto-closed due to inactivity" }
    ]
  },
  {
    id: "TKT-009",
    title: "Slow internet connection",
    description: "My internet has been very slow for the past 2 days. Affecting my ability to attend video calls.",
    status: TicketStatus.RESOLVED,
    priority: TicketPriority.CRITICAL,
    createdAt: new Date(2024, 11, 4, 8, 0),
    updatedAt: new Date(2024, 11, 5, 10, 0),
    resolvedAt: new Date(2024, 11, 5, 10, 0),
    createdBy: users[5],
    assignedTo: users[2],
    department: "Finance",
    category: "Network",
    statusHistory: [
      { status: TicketStatus.OPEN, changedAt: new Date(2024, 11, 4, 8, 0), changedBy: users[5] },
      { status: TicketStatus.IN_PROGRESS, changedAt: new Date(2024, 11, 4, 9, 30), changedBy: users[2] },
      { status: TicketStatus.RESOLVED, changedAt: new Date(2024, 11, 5, 10, 0), changedBy: users[2], reason: "Network cable replaced, issue resolved" }
    ]
  }
];

// Generate mock comments
export const comments: Comment[] = [
  {
    id: "1",
    content: "I've assigned this to Alice for investigation. Will prioritize since it's affecting work.",
    createdAt: new Date(2024, 11, 1, 10, 0),
    createdBy: users[0],
    ticketId: "TKT-001"
  },
  {
    id: "2",
    content: "I'm looking into this issue. Can you confirm if other email clients work?",
    createdAt: new Date(2024, 11, 1, 10, 30),
    createdBy: users[2],
    ticketId: "TKT-001"
  },
  {
    id: "3",
    content: "Ordered a new monitor. Should arrive by Friday. Will schedule installation.",
    createdAt: new Date(2024, 10, 29, 11, 0),
    createdBy: users[2],
    ticketId: "TKT-002"
  },
  {
    id: "4",
    content: "Installation completed. Adobe Creative Suite is now available. Please verify it works for you.",
    createdAt: new Date(2024, 10, 25, 16, 0),
    createdBy: users[3],
    ticketId: "TKT-003"
  },
  {
    id: "5",
    content: "I've checked and it's working fine now. All apps launch correctly. Thanks!",
    createdAt: new Date(2024, 10, 25, 16, 45),
    createdBy: users[4],
    ticketId: "TKT-003"
  },
  {
    id: "6",
    content: "There seems to be an issue with the VPN server configuration. Working on it with the network team.",
    createdAt: new Date(2024, 11, 2, 12, 0),
    createdBy: users[3],
    ticketId: "TKT-004"
  },
  {
    id: "7",
    content: "Password has been reset. Check your email for the temporary password and instructions to set a new one.",
    createdAt: new Date(2024, 10, 15, 15, 30),
    createdBy: users[2],
    ticketId: "TKT-005"
  },
  {
    id: "8",
    content: "Working! Thanks for the quick turnaround.",
    createdAt: new Date(2024, 10, 16, 9, 0),
    createdBy: users[6],
    ticketId: "TKT-005"
  },
  {
    id: "9",
    content: "Network cable was faulty. Replaced with a new one. Please confirm if the speed is better now.",
    createdAt: new Date(2024, 11, 5, 10, 0),
    createdBy: users[2],
    ticketId: "TKT-009"
  }
];

// Current logged in user (for demo purposes)
export let currentUser: User | null = null;

// Function to simulate login
export const loginUser = (email: string, password: string): User | null => {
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

// Function to create a new ticket - Per MVP: Auto-assigns to both Super Admins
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
  
  const superAdmins = getSuperAdmins();
  const assignedAdmin = superAdmins[0]; // Assign to Super Admin A by default
  
  const newTicket: Ticket = {
    id: `TKT-${String(tickets.length + 1).padStart(3, '0')}`,
    title,
    description,
    status: TicketStatus.OPEN,
    priority,
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy,
    assignedTo: assignedAdmin, // Auto-assign to Super Admin
    department,
    category,
    statusHistory: [
      { status: TicketStatus.OPEN, changedAt: new Date(), changedBy: createdBy }
    ]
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
  assigneeId: string
): Ticket => {
  const assignee = users.find(u => u.id === assigneeId);
  if (!assignee) throw new Error("User not found");
  
  return updateTicket(ticketId, {
    assignedTo: assignee
  });
};

// Function to change ticket status with proper workflow enforcement
export const changeTicketStatus = (
  ticketId: string,
  status: TicketStatus,
  changedBy: User,
  reason?: string
): Ticket => {
  const ticket = getTicketById(ticketId);
  if (!ticket) throw new Error("Ticket not found");
  
  const historyItem: StatusHistoryItem = {
    status,
    changedAt: new Date(),
    changedBy,
    reason
  };
  
  const updates: Partial<Ticket> = {
    status,
    statusHistory: [...ticket.statusHistory, historyItem]
  };
  
  // Set resolvedAt if moving to RESOLVED
  if (status === TicketStatus.RESOLVED) {
    updates.resolvedAt = new Date();
  }
  
  // Set closedAt and closeReason if moving to CLOSED
  if (status === TicketStatus.CLOSED) {
    updates.closedAt = new Date();
    updates.closeReason = reason === "Auto-closed due to inactivity" 
      ? CloseReason.AUTO_TIMEOUT 
      : CloseReason.APPROVED;
  }
  
  return updateTicket(ticketId, updates);
};

// Function to approve a resolved ticket (raiser action)
export const approveTicket = (ticketId: string, raiserId: string): Ticket => {
  const raiser = users.find(u => u.id === raiserId);
  if (!raiser) throw new Error("User not found");
  
  return changeTicketStatus(ticketId, TicketStatus.CLOSED, raiser, "Approved by requester");
};

// Function to reject a resolved ticket (raiser action)
export const rejectTicket = (ticketId: string, raiserId: string): Ticket => {
  const raiser = users.find(u => u.id === raiserId);
  if (!raiser) throw new Error("User not found");
  
  return changeTicketStatus(ticketId, TicketStatus.IN_PROGRESS, raiser, "Rejected by requester - reopened");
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
  const resolvedTickets = tickets.filter(t => t.status === TicketStatus.RESOLVED).length;
  const closedTickets = tickets.filter(t => t.status === TicketStatus.CLOSED).length;
  
  const highPriorityTickets = tickets.filter(t => 
    t.priority === TicketPriority.HIGH || t.priority === TicketPriority.CRITICAL
  ).length;
  
  // Tickets by status for donut chart
  const ticketsByStatus = [
    { name: "Open", count: openTickets, color: "#3B82F6" },
    { name: "In Progress", count: inProgressTickets, color: "#F59E0B" },
    { name: "Resolved", count: resolvedTickets, color: "#10B981" },
    { name: "Closed", count: closedTickets, color: "#6B7280" }
  ];
  
  // Tickets by priority for bar chart
  const ticketsByPriority = [
    { name: "Low", count: tickets.filter(t => t.priority === TicketPriority.LOW).length, color: "#10B981" },
    { name: "Medium", count: tickets.filter(t => t.priority === TicketPriority.MEDIUM).length, color: "#3B82F6" },
    { name: "High", count: tickets.filter(t => t.priority === TicketPriority.HIGH).length, color: "#F97316" },
    { name: "Critical", count: tickets.filter(t => t.priority === TicketPriority.CRITICAL).length, color: "#EF4444" }
  ];
  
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
  
  // Get tickets resolved by each engineer (for Engineer Activity table)
  const engineers = users.filter(u => u.role === UserRole.ENGINEER);
  const engineerActivity = engineers.map(eng => {
    const assignedTickets = tickets.filter(t => t.assignedTo?.id === eng.id);
    const resolvedThisMonth = assignedTickets.filter(t => 
      (t.status === TicketStatus.RESOLVED || t.status === TicketStatus.CLOSED) &&
      t.resolvedAt && 
      t.resolvedAt.getMonth() === new Date().getMonth()
    ).length;
    const totalResolved = assignedTickets.filter(t => 
      t.status === TicketStatus.RESOLVED || t.status === TicketStatus.CLOSED
    ).length;
    const inProgress = assignedTickets.filter(t => t.status === TicketStatus.IN_PROGRESS).length;
    
    return {
      id: eng.id,
      name: eng.name,
      avatarUrl: eng.avatarUrl,
      resolvedThisMonth,
      totalResolved,
      inProgress,
      totalAssigned: assignedTickets.length
    };
  });
  
  return {
    totalTickets,
    openTickets,
    inProgressTickets,
    resolvedTickets,
    closedTickets,
    highPriorityTickets,
    ticketsByStatus,
    ticketsByPriority,
    ticketsPerDepartment,
    ticketsPerCategory,
    engineerActivity
  };
};

// Export tickets to CSV
export const exportTicketsToCSV = (ticketsToExport: Ticket[]): string => {
  const headers = [
    'Ticket ID',
    'Title',
    'Status',
    'Priority',
    'Department',
    'Category',
    'Created By',
    'Assigned To',
    'Created At',
    'Resolved At',
    'Closed At',
    'Close Reason'
  ];
  
  const rows = ticketsToExport.map(t => [
    t.id,
    `"${t.title.replace(/"/g, '""')}"`,
    t.status,
    t.priority,
    t.department,
    t.category,
    t.createdBy.name,
    t.assignedTo?.name || 'Unassigned',
    t.createdAt.toISOString(),
    t.resolvedAt?.toISOString() || '',
    t.closedAt?.toISOString() || '',
    t.closeReason || ''
  ]);
  
  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
};
