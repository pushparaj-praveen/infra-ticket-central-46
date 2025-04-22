
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getTicketStats } from '@/data/mockData';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Download, FileText, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const Reports = () => {
  const [activeTab, setActiveTab] = useState('departments');
  const stats = getTicketStats();
  
  // Colors for the chart
  const COLORS = ['#0ea5e9', '#f97316', '#84cc16', '#8b5cf6', '#ec4899', '#64748b'];
  
  const handleExportReport = () => {
    alert('Export functionality would be implemented here');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
            <p className="text-muted-foreground">
              Analyze ticket data and performance metrics
            </p>
          </div>
          
          <Button onClick={handleExportReport}>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
        
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
              <div>
                <CardTitle>Ticket Overview</CardTitle>
                <CardDescription>
                  Summary of all tickets in the system as of {format(new Date(), 'MMMM d, yyyy')}
                </CardDescription>
              </div>
              <div className="flex items-center mt-2 sm:mt-0">
                <Calendar className="mr-2 h-4 w-4" />
                <span className="text-sm text-muted-foreground">
                  Last 30 days
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="bg-muted/50 p-4 rounded-lg text-center">
                <h3 className="text-lg font-medium">Total Tickets</h3>
                <p className="text-3xl font-bold mt-2">{stats.totalTickets}</p>
              </div>
              
              <div className="bg-muted/50 p-4 rounded-lg text-center">
                <h3 className="text-lg font-medium">Open Tickets</h3>
                <p className="text-3xl font-bold mt-2">{stats.openTickets}</p>
              </div>
              
              <div className="bg-muted/50 p-4 rounded-lg text-center">
                <h3 className="text-lg font-medium">In Progress</h3>
                <p className="text-3xl font-bold mt-2">{stats.inProgressTickets}</p>
              </div>
              
              <div className="bg-muted/50 p-4 rounded-lg text-center">
                <h3 className="text-lg font-medium">Resolved</h3>
                <p className="text-3xl font-bold mt-2">{stats.resolvedTickets + stats.closedTickets}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Tabs defaultValue="departments" onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3 w-full max-w-md mb-4">
            <TabsTrigger value="departments">By Department</TabsTrigger>
            <TabsTrigger value="categories">By Category</TabsTrigger>
            <TabsTrigger value="engineers">By Engineer</TabsTrigger>
          </TabsList>
          
          <TabsContent value="departments">
            <Card>
              <CardHeader>
                <CardTitle>Tickets by Department</CardTitle>
                <CardDescription>
                  Distribution of tickets across different departments
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.ticketsPerDepartment} layout="vertical">
                    <XAxis type="number" />
                    <YAxis type="category" dataKey="name" width={120} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#0ea5e9" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="categories">
            <Card>
              <CardHeader>
                <CardTitle>Tickets by Category</CardTitle>
                <CardDescription>
                  Distribution of tickets by category type
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.ticketsPerCategory}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="count"
                    >
                      {stats.ticketsPerCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value, name, props) => [`${value} tickets`, props.payload.name]} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="engineers">
            <Card>
              <CardHeader>
                <CardTitle>Tickets Resolved by Engineers</CardTitle>
                <CardDescription>
                  Performance metrics for IT support engineers
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.ticketsPerEngineer}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        
        <Card>
          <CardHeader>
            <CardTitle>Status Distribution</CardTitle>
            <CardDescription>
              Current distribution of tickets by status
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: "Open", value: stats.openTickets },
                    { name: "In Progress", value: stats.inProgressTickets },
                    { name: "Pending", value: stats.pendingTickets },
                    { name: "Resolved", value: stats.resolvedTickets },
                    { name: "Closed", value: stats.closedTickets }
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {[
                    { name: "Open", value: stats.openTickets },
                    { name: "In Progress", value: stats.inProgressTickets },
                    { name: "Pending", value: stats.pendingTickets },
                    { name: "Resolved", value: stats.resolvedTickets },
                    { name: "Closed", value: stats.closedTickets }
                  ].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} tickets`, 'Count']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Reports;
