
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getTicketStats, getTickets } from '@/data/mockData';
import { TicketStatus, UserRole } from '@/types';
import { 
  BarChart, 
  XAxis, 
  YAxis, 
  Bar, 
  ResponsiveContainer, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { 
  TicketIcon, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const stats = getTicketStats();
  
  // Get tickets for the current user based on role
  const myTickets = user?.role === UserRole.ENGINEER || user?.role === UserRole.SUPER_ADMIN
    ? getTickets(undefined, undefined, undefined, user.id)
    : [];
  
  const myRequestedTickets = user?.role === UserRole.EMPLOYEE 
    ? getTickets(undefined, undefined, undefined, undefined, user.id)
    : [];
  
  // Tickets awaiting approval (resolved tickets created by this employee)
  const awaitingApproval = myRequestedTickets.filter(t => t.status === TicketStatus.RESOLVED);

  const getStatusBadge = (status: TicketStatus) => {
    switch (status) {
      case TicketStatus.OPEN:
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Open</Badge>;
      case TicketStatus.IN_PROGRESS:
        return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">In Progress</Badge>;
      case TicketStatus.RESOLVED:
        return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Resolved</Badge>;
      case TicketStatus.CLOSED:
        return <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">Closed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user?.name}</p>
          </div>
          <Button onClick={() => navigate('/tickets/new')}>
            <TicketIcon className="mr-2 h-4 w-4" />
            New Ticket
          </Button>
        </div>
        
        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
              <TicketIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalTickets}</div>
              <p className="text-xs text-muted-foreground">
                All time tickets in system
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
              <AlertCircle className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.openTickets}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting assignment
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
              <Clock className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.inProgressTickets}</div>
              <p className="text-xs text-muted-foreground">
                Currently being worked on
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resolved</CardTitle>
              <CheckCircle className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.resolvedTickets + stats.closedTickets}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round(((stats.resolvedTickets + stats.closedTickets) / stats.totalTickets) * 100)}% resolution rate
              </p>
            </CardContent>
          </Card>
        </div>
        
        {/* Awaiting Approval Section for Employees */}
        {user?.role === UserRole.EMPLOYEE && awaitingApproval.length > 0 && (
          <Card className="border-emerald-200 bg-emerald-50/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-600" />
                Tickets Awaiting Your Approval
              </CardTitle>
              <CardDescription>
                These tickets have been resolved. Please approve or reject the resolution.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {awaitingApproval.map(ticket => (
                  <div 
                    key={ticket.id} 
                    className="p-4 bg-background border rounded-lg hover:shadow-md cursor-pointer transition-shadow flex justify-between items-center"
                    onClick={() => navigate(`/tickets/${ticket.id}`)}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm text-muted-foreground">{ticket.id}</span>
                        <h3 className="font-medium">{ticket.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Resolved by {ticket.assignedTo?.name}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-emerald-600 border-emerald-200 hover:bg-emerald-100">
                        Approve
                      </Button>
                      <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-100">
                        Reject
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
        
        {/* Engineer/Admin View - Assigned Tickets */}
        {(user?.role === UserRole.ENGINEER || user?.role === UserRole.SUPER_ADMIN) && (
          <Card>
            <CardHeader>
              <CardTitle>My Assigned Tickets</CardTitle>
              <CardDescription>
                Tickets currently assigned to you
              </CardDescription>
            </CardHeader>
            <CardContent>
              {myTickets.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">
                  No tickets currently assigned to you
                </p>
              ) : (
                <div className="space-y-2">
                  {myTickets.slice(0, 5).map(ticket => (
                    <div 
                      key={ticket.id} 
                      className="p-3 border rounded-md hover:bg-muted/50 cursor-pointer flex justify-between items-center transition-colors"
                      onClick={() => navigate(`/tickets/${ticket.id}`)}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm text-muted-foreground">{ticket.id}</span>
                          <h3 className="font-medium">{ticket.title}</h3>
                        </div>
                        <div className="flex gap-2 mt-1">
                          <span className="text-xs text-muted-foreground">{ticket.department}</span>
                          {getStatusBadge(ticket.status)}
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">View</Button>
                    </div>
                  ))}
                  {myTickets.length > 5 && (
                    <Button 
                      variant="outline" 
                      className="w-full mt-2"
                      onClick={() => navigate('/tickets')}
                    >
                      View all {myTickets.length} tickets
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )}
        
        {/* Employee View - My Requests */}
        {user?.role === UserRole.EMPLOYEE && (
          <Card>
            <CardHeader>
              <CardTitle>My Ticket Requests</CardTitle>
              <CardDescription>
                Tickets you have created
              </CardDescription>
            </CardHeader>
            <CardContent>
              {myRequestedTickets.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">
                  You haven't created any tickets yet
                </p>
              ) : (
                <div className="space-y-2">
                  {myRequestedTickets.filter(t => t.status !== TicketStatus.RESOLVED).slice(0, 5).map(ticket => (
                    <div 
                      key={ticket.id} 
                      className="p-3 border rounded-md hover:bg-muted/50 cursor-pointer flex justify-between items-center transition-colors"
                      onClick={() => navigate(`/tickets/${ticket.id}`)}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm text-muted-foreground">{ticket.id}</span>
                          <h3 className="font-medium">{ticket.title}</h3>
                        </div>
                        <div className="flex gap-2 mt-1">
                          {getStatusBadge(ticket.status)}
                          <span className="text-xs text-muted-foreground">
                            {ticket.assignedTo ? `Assigned to ${ticket.assignedTo.name}` : 'Unassigned'}
                          </span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">View</Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}
        
        {/* Charts - Admin/Engineer View */}
        {(user?.role === UserRole.SUPER_ADMIN || user?.role === UserRole.ENGINEER) && (
          <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
            {/* Donut Chart - Tickets by Status */}
            <Card>
              <CardHeader>
                <CardTitle>Tickets by Status</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.ticketsByStatus}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={3}
                      dataKey="count"
                    >
                      {stats.ticketsByStatus.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            {/* Bar Chart - Tickets by Priority */}
            <Card>
              <CardHeader>
                <CardTitle>Tickets by Priority</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.ticketsByPriority}>
                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {stats.ticketsByPriority.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        )}
        
        {/* Engineer Activity Table - Admin Only */}
        {user?.role === UserRole.SUPER_ADMIN && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Engineer Activity
              </CardTitle>
              <CardDescription>
                Tickets resolved this month by each engineer
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Engineer</TableHead>
                    <TableHead className="text-center">Resolved This Month</TableHead>
                    <TableHead className="text-center">Total Resolved</TableHead>
                    <TableHead className="text-center">In Progress</TableHead>
                    <TableHead className="text-center">Total Assigned</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stats.engineerActivity.map((engineer) => (
                    <TableRow key={engineer.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={engineer.avatarUrl} />
                            <AvatarFallback>{engineer.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{engineer.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant="secondary">{engineer.resolvedThisMonth}</Badge>
                      </TableCell>
                      <TableCell className="text-center">{engineer.totalResolved}</TableCell>
                      <TableCell className="text-center">{engineer.inProgress}</TableCell>
                      <TableCell className="text-center">{engineer.totalAssigned}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
