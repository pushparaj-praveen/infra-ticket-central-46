
export enum UserRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  ENGINEER = "ENGINEER",
  EMPLOYEE = "EMPLOYEE"
}

export enum TicketStatus {
  OPEN = "OPEN",
  IN_PROGRESS = "IN_PROGRESS",
  RESOLVED = "RESOLVED",
  CLOSED = "CLOSED"
}

export enum TicketPriority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  CRITICAL = "CRITICAL"
}

export enum CloseReason {
  APPROVED = "APPROVED",
  AUTO_TIMEOUT = "AUTO_TIMEOUT"
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  avatarUrl?: string;
}

export interface StatusHistoryItem {
  status: TicketStatus;
  changedAt: Date;
  changedBy: User;
  reason?: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
  closedAt?: Date;
  closeReason?: CloseReason;
  createdBy: User;
  assignedTo?: User;
  department: string;
  category: string;
  statusHistory: StatusHistoryItem[];
  attachments?: Attachment[];
}

export interface Comment {
  id: string;
  content: string;
  createdAt: Date;
  createdBy: User;
  ticketId: string;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  size: number;
  type: string;
  uploadedAt: Date;
}

export interface Department {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
}
