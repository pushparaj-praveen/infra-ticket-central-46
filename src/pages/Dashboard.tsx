
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getTicketStats, getTickets } from '@/data/mockData';
import { TicketStatus, UserRole } from '@/types';
import { BarChart, XAxis, YAxis, Bar, ResponsiveContainer, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { TicketIcon, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const stats = getTicketStats();
  
  // Get tickets assigned to the current user if they're an IT engineer
  const myTickets = user?.role === UserRole.IT_ENGINEER 
    ? getTickets(undefined, undefined, undefined, user.id)
    : [];
  
  // Get tickets created by the current user if they're a department user
  const myRequestedTickets = user?.role === UserRole.DEPARTMENT_USER 
    ? getTickets(undefined, undefined, undefined, undefined, user.id)
    : [];
  
  // Colors for the chart
  const COLORS = ['#0ea5e9', '#f97316', '#84cc16', '#8b5cf6', '#ec4899', '#64748b'];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <Button onClick={() => navigate('/tickets/new')}>
            <TicketIcon className="mr-2 h-4 w-4" />
            New Ticket
          </Button>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
              <TicketIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalTickets}</div>
              <p className="text-xs text-muted-foreground">
                {stats.openTickets} open, {stats.inProgressTickets} in progress
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Resolution</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.inProgressTickets + stats.pendingTickets}</div>
              <p className="text-xs text-muted-foreground">
                {stats.highPriorityTickets} high priority tickets
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resolved Tickets</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.resolvedTickets + stats.closedTickets}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round(((stats.resolvedTickets + stats.closedTickets) / stats.totalTickets) * 100)}% resolution rate
              </p>
            </CardContent>
          </Card>
        </div>
        
        {user?.role === UserRole.IT_ENGINEER && (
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
                      className="p-3 border rounded-md hover:bg-slate-50 cursor-pointer flex justify-between items-center"
                      onClick={() => navigate(`/tickets/${ticket.id}`)}
                    >
                      <div>
                        <h3 className="font-medium">{ticket.title}</h3>
                        <div className="flex gap-2 mt-1">
                          <span className="text-xs bg-blue-100 text-blue-800 rounded-full px-2 py-0.5">
                            {ticket.department}
                          </span>
                          <span className="text-xs bg-purple-100 text-purple-800 rounded-full px-2 py-0.5">
                            {ticket.status}
                          </span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">View</Button>
                    </div>
                  ))}
                  {myTickets.length > 5 && (
                    <Button 
                      variant="outline" 
                      className="w-full mt-2"
                      onClick={() => navigate('/tickets', { state: { filter: 'assigned' } })}
                    >
                      View all {myTickets.length} tickets
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )}
        
        {user?.role === UserRole.DEPARTMENT_USER && (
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
                  {myRequestedTickets.slice(0, 5).map(ticket => (
                    <div 
                      key={ticket.id} 
                      className="p-3 border rounded-md hover:bg-slate-50 cursor-pointer flex justify-between items-center"
                      onClick={() => navigate(`/tickets/${ticket.id}`)}
                    >
                      <div>
                        <h3 className="font-medium">{ticket.title}</h3>
                        <div className="flex gap-2 mt-1">
                          <span className="text-xs bg-purple-100 text-purple-800 rounded-full px-2 py-0.5">
                            {ticket.status}
                          </span>
                          <span className="text-xs bg-green-100 text-green-800 rounded-full px-2 py-0.5">
                            {ticket.assignedTo ? 'Assigned' : 'Unassigned'}
                          </span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">View</Button>
                    </div>
                  ))}
                  {myRequestedTickets.length > 5 && (
                    <Button 
                      variant="outline" 
                      className="w-full mt-2"
                      onClick={() => navigate('/tickets', { state: { filter: 'created' } })}
                    >
                      View all {myRequestedTickets.length} tickets
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )}
        
        {(user?.role === UserRole.SUPER_ADMIN || user?.role === UserRole.IT_ENGINEER) && (
          <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Tickets by Department</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.ticketsPerDepartment}>
                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Tickets by Category</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.ticketsPerCategory}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="count"
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                      labelLine={false}
                    >
                      {stats.ticketsPerCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        )}
        
        {user?.role === UserRole.SUPER_ADMIN && (
          <Card>
            <CardHeader>
              <CardTitle>Tickets by Status</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={[
                    { name: "Open", count: stats.openTickets },
                    { name: "In Progress", count: stats.inProgressTickets },
                    { name: "Pending", count: stats.pendingTickets },
                    { name: "Resolved", count: stats.resolvedTickets },
                    { name: "Closed", count: stats.closedTickets }
                  ]}
                >
                  <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#f97316" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
