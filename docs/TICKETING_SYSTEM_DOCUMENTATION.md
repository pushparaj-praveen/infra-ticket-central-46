# IT Support Ticketing System - Master Documentation

## Overview

The IT Support Ticketing System is a web-based application designed to streamline IT support requests within an organization. It provides a centralized platform for employees to submit support tickets and for IT engineers to manage and resolve them efficiently.

---

## Table of Contents

1. [User Roles](#user-roles)
2. [Features](#features)
3. [Getting Started](#getting-started)
4. [Using the System](#using-the-system)
5. [Demo Accounts](#demo-accounts)
6. [Ticket Workflow](#ticket-workflow)
7. [Technical Stack](#technical-stack)

---

## User Roles

### 1. Employee
- **Access Level**: Basic
- **Capabilities**:
  - Create new support tickets
  - View their own tickets
  - Add comments to their tickets
  - Track ticket status and updates

### 2. IT Engineer
- **Access Level**: Standard IT Staff
- **Capabilities**:
  - View all tickets in the system
  - Get tickets assigned to them
  - Update ticket status
  - Add comments and solutions
  - Access reports dashboard

### 3. Super Admin
- **Access Level**: Full Administrative
- **Capabilities**:
  - All IT Engineer capabilities
  - Manage users (view, create, edit, delete)
  - Access all reports and analytics
  - Configure system settings
  - Assign tickets to engineers

---

## Features

### For Employees
| Feature | Description |
|---------|-------------|
| **Create Ticket** | Submit new IT support requests with title, description, priority, department, and category |
| **My Tickets** | View all tickets you've created |
| **Ticket Details** | Track status, view comments, and see assigned engineer |
| **Add Comments** | Communicate with IT support through ticket comments |

### For IT Engineers
| Feature | Description |
|---------|-------------|
| **Dashboard** | Overview of ticket statistics and recent activity |
| **Ticket Management** | View, filter, and manage all support tickets |
| **Status Updates** | Change ticket status (Open → In Progress → Resolved → Closed) |
| **Reports** | Access analytics on ticket trends, resolution times, and workload |

### For Super Admins
| Feature | Description |
|---------|-------------|
| **User Management** | Add, edit, and remove system users |
| **Full Reports** | Comprehensive analytics and performance metrics |
| **System Settings** | Configure departments, categories, and system preferences |
| **Ticket Assignment** | Assign tickets to specific engineers |

---

## Getting Started

### Logging In

1. Navigate to the login page
2. Choose your login type:
   - **Employee Login**: For regular staff submitting tickets
   - **IT Support Login**: For IT engineers and administrators
3. Enter your email and password
4. Click "Sign In"

### First-Time Users
- Contact your IT administrator to get your account credentials
- Employees are automatically assigned the "Employee" role
- IT staff will be assigned "IT Engineer" or "Super Admin" roles as appropriate

---

## Using the System

### Creating a New Ticket (Employees)

1. Log in to the system
2. Click "Create Ticket" or navigate to **Tickets → New Ticket**
3. Fill in the required fields:
   - **Title**: Brief summary of the issue
   - **Description**: Detailed explanation of the problem
   - **Priority**: Low, Medium, High, or Critical
   - **Department**: Your department
   - **Category**: Type of issue (Hardware, Software, Network, etc.)
4. Click "Submit Ticket"
5. You'll receive a ticket ID for tracking

### Managing Tickets (IT Engineers)

1. Log in to the system
2. Navigate to **Tickets** to see all tickets
3. Use filters to find specific tickets:
   - By Status (Open, In Progress, Resolved, Closed)
   - By Priority
   - By Department
   - By Assigned Engineer
4. Click on a ticket to view details
5. Update status, add comments, or assign to another engineer

### Viewing Reports (IT Engineers & Admins)

1. Navigate to **Reports** from the sidebar
2. View key metrics:
   - Total tickets by status
   - Average resolution time
   - Tickets by priority/department
   - Engineer workload distribution

---

## Demo Accounts

For testing and demonstration purposes, the following accounts are available:

### Employee Accounts
| Email | Role | Department |
|-------|------|------------|
| john@example.com | Employee | Sales |
| jane@example.com | Employee | Marketing |

### IT Support Accounts
| Email | Role | Access |
|-------|------|--------|
| mike@example.com | IT Engineer | Standard IT Access |
| admin@example.com | Super Admin | Full System Access |

> **Note**: For demo purposes, any password will work with these accounts.

---

## Ticket Workflow

```
┌─────────────┐     ┌──────────────┐     ┌────────────┐     ┌────────────┐
│    OPEN     │ ──▶ │ IN PROGRESS  │ ──▶ │  RESOLVED  │ ──▶ │   CLOSED   │
└─────────────┘     └──────────────┘     └────────────┘     └────────────┘
      │                    │                   │
      │                    │                   │
      ▼                    ▼                   ▼
  New ticket          Engineer is         Issue fixed,      Ticket
  created by          working on          awaiting          archived
  employee            the issue           confirmation
```

### Status Definitions

| Status | Description |
|--------|-------------|
| **Open** | New ticket, not yet assigned or being worked on |
| **In Progress** | An engineer is actively working on the issue |
| **Resolved** | The issue has been fixed, pending confirmation |
| **Closed** | Ticket is complete and archived |

### Priority Levels

| Priority | Response Time | Description |
|----------|--------------|-------------|
| **Critical** | Immediate | System down, affecting multiple users |
| **High** | 2-4 hours | Major functionality impaired |
| **Medium** | 1 business day | Important but workaround exists |
| **Low** | 2-3 business days | Minor issues, enhancements |

---

## Technical Stack

This application is built using modern web technologies:

| Technology | Purpose |
|------------|---------|
| **React 18** | Frontend UI framework |
| **TypeScript** | Type-safe JavaScript |
| **Vite** | Build tool and dev server |
| **Tailwind CSS** | Utility-first styling |
| **shadcn/ui** | UI component library |
| **React Router** | Client-side routing |
| **React Query** | Data fetching and caching |
| **Lucide React** | Icon library |

---

## Support & Contact

For issues with this documentation or the ticketing system itself:

1. **Technical Issues**: Create a ticket in the system
2. **Account Issues**: Contact your IT administrator
3. **Feature Requests**: Submit through the ticketing system with "Enhancement" category

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | December 2024 | Initial release |

---

*Last Updated: December 2024*
