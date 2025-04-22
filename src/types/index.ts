
export enum UserRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  IT_ENGINEER = "IT_ENGINEER",
  DEPARTMENT_USER = "DEPARTMENT_USER"
}

export enum TicketStatus {
  OPEN = "OPEN",
  IN_PROGRESS = "IN_PROGRESS",
  PENDING = "PENDING",
  RESOLVED = "RESOLVED",
  CLOSED = "CLOSED"
}

export enum TicketPriority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  CRITICAL = "CRITICAL"
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  avatarUrl?: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: Date;
  updatedAt: Date;
  createdBy: User;
  assignedTo?: User;
  department: string;
  category: string;
}

export interface Comment {
  id: string;
  content: string;
  createdAt: Date;
  createdBy: User;
  ticketId: string;
}

export interface Department {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
}
