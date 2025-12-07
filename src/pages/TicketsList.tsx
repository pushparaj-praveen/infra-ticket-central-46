
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  TicketStatus, 
  TicketPriority, 
  Ticket, 
  UserRole 
} from '@/types';
import { getTickets, exportTicketsToCSV } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { 
  TicketIcon, 
  Search, 
  Filter, 
  ArrowUpDown, 
  MoreHorizontal,
  CheckCircle,
  AlertCircle,
  Clock,
  Download
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip";
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

const TicketsList = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all_statuses');
  const [priorityFilter, setPriorityFilter] = useState<string>('all_priorities');
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Ticket;
    direction: 'ascending' | 'descending';
  }>({ key: 'createdAt', direction: 'descending' });

  useEffect(() => {
    let filteredTickets: Ticket[] = [];
    
    const initialFilter = location.state?.filter;
    
    if (initialFilter === 'assigned' && (user?.role === UserRole.ENGINEER || user?.role === UserRole.SUPER_ADMIN)) {
      filteredTickets = getTickets(
        statusFilter && statusFilter !== 'all_statuses' ? statusFilter as TicketStatus : undefined,
        priorityFilter && priorityFilter !== 'all_priorities' ? priorityFilter as TicketPriority : undefined,
        undefined,
        user.id
      );
    } else if (initialFilter === 'created' && user?.role === UserRole.EMPLOYEE) {
      filteredTickets = getTickets(
        statusFilter && statusFilter !== 'all_statuses' ? statusFilter as TicketStatus : undefined,
        priorityFilter && priorityFilter !== 'all_priorities' ? priorityFilter as TicketPriority : undefined,
        undefined,
        undefined,
        user.id
      );
    } else if (user?.role === UserRole.EMPLOYEE) {
      filteredTickets = getTickets(
        statusFilter && statusFilter !== 'all_statuses' ? statusFilter as TicketStatus : undefined,
        priorityFilter && priorityFilter !== 'all_priorities' ? priorityFilter as TicketPriority : undefined,
        undefined,
        undefined,
        user.id
      );
    } else {
      filteredTickets = getTickets(
        statusFilter && statusFilter !== 'all_statuses' ? statusFilter as TicketStatus : undefined,
        priorityFilter && priorityFilter !== 'all_priorities' ? priorityFilter as TicketPriority : undefined
      );
    }
    
    if (searchQuery) {
      filteredTickets = filteredTickets.filter(ticket => 
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    const sortedTickets = [...filteredTickets].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
    
    setTickets(sortedTickets);
  }, [user, searchQuery, statusFilter, priorityFilter, sortConfig, location.state]);

  const handleSort = (key: keyof Ticket) => {
    setSortConfig({
      key,
      direction: 
        sortConfig.key === key && sortConfig.direction === 'ascending'
          ? 'descending'
          : 'ascending',
    });
  };

  const handleExportCSV = () => {
    const csv = exportTicketsToCSV(tickets);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tickets-export-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    toast({
      title: "Export successful",
      description: `${tickets.length} tickets exported to CSV.`,
    });
  };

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

  const getPriorityBadge = (priority: TicketPriority) => {
    switch (priority) {
      case TicketPriority.LOW:
        return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Low</Badge>;
      case TicketPriority.MEDIUM:
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Medium</Badge>;
      case TicketPriority.HIGH:
        return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">High</Badge>;
      case TicketPriority.CRITICAL:
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Critical</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const getPriorityIcon = (priority: TicketPriority) => {
    switch (priority) {
      case TicketPriority.HIGH:
      case TicketPriority.CRITICAL:
        return <AlertCircle className="h-4 w-4 text-orange-500" />;
      case TicketPriority.MEDIUM:
        return <Clock className="h-4 w-4 text-blue-500" />;
      case TicketPriority.LOW:
        return <CheckCircle className="h-4 w-4 text-emerald-500" />;
      default:
        return null;
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setStatusFilter('all_statuses');
    setPriorityFilter('all_priorities');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-2xl font-bold tracking-tight">Tickets</h1>
          <div className="flex gap-2">
            {(user?.role === UserRole.SUPER_ADMIN || user?.role === UserRole.ENGINEER) && (
              <Button variant="outline" onClick={handleExportCSV}>
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
            )}
            <Button onClick={() => navigate('/tickets/new')}>
              <TicketIcon className="mr-2 h-4 w-4" />
              New Ticket
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tickets..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="grid grid-cols-2 sm:flex gap-2 w-full sm:w-auto">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[130px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all_statuses">All Statuses</SelectItem>
                <SelectItem value={TicketStatus.OPEN}>Open</SelectItem>
                <SelectItem value={TicketStatus.IN_PROGRESS}>In Progress</SelectItem>
                <SelectItem value={TicketStatus.RESOLVED}>Resolved</SelectItem>
                <SelectItem value={TicketStatus.CLOSED}>Closed</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-full sm:w-[130px]">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all_priorities">All Priorities</SelectItem>
                <SelectItem value={TicketPriority.LOW}>Low</SelectItem>
                <SelectItem value={TicketPriority.MEDIUM}>Medium</SelectItem>
                <SelectItem value={TicketPriority.HIGH}>High</SelectItem>
                <SelectItem value={TicketPriority.CRITICAL}>Critical</SelectItem>
              </SelectContent>
            </Select>
            
            <Button 
              variant="outline" 
              size="icon" 
              onClick={clearFilters}
              className="ml-auto"
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">ID</TableHead>
                <TableHead onClick={() => handleSort('priority')} className="cursor-pointer">
                  <div className="flex items-center">
                    <span>Priority</span>
                    <ArrowUpDown className="ml-2 h-3 w-3" />
                  </div>
                </TableHead>
                <TableHead onClick={() => handleSort('title')} className="cursor-pointer">
                  <div className="flex items-center">
                    <span>Title</span>
                    <ArrowUpDown className="ml-2 h-3 w-3" />
                  </div>
                </TableHead>
                <TableHead onClick={() => handleSort('status')} className="cursor-pointer max-md:hidden">
                  <div className="flex items-center">
                    <span>Status</span>
                    <ArrowUpDown className="ml-2 h-3 w-3" />
                  </div>
                </TableHead>
                <TableHead className="max-md:hidden">Requester</TableHead>
                <TableHead onClick={() => handleSort('createdAt')} className="cursor-pointer max-lg:hidden">
                  <div className="flex items-center">
                    <span>Created</span>
                    <ArrowUpDown className="ml-2 h-3 w-3" />
                  </div>
                </TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No tickets found. Try clearing filters or create a new ticket.
                  </TableCell>
                </TableRow>
              ) : (
                tickets.map((ticket) => (
                  <TableRow key={ticket.id} className="group">
                    <TableCell className="font-mono text-sm text-muted-foreground">
                      {ticket.id}
                    </TableCell>
                    <TableCell>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="flex items-center gap-2">
                              {getPriorityIcon(ticket.priority)}
                              <span className="max-sm:hidden">
                                {getPriorityBadge(ticket.priority)}
                              </span>
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{ticket.priority} Priority</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </TableCell>
                    <TableCell 
                      className="font-medium cursor-pointer hover:text-primary"
                      onClick={() => navigate(`/tickets/${ticket.id}`)}
                    >
                      <div>
                        <div>{ticket.title}</div>
                        <div className="text-xs text-muted-foreground">{ticket.department} • {ticket.category}</div>
                      </div>
                    </TableCell>
                    <TableCell className="max-md:hidden">
                      {getStatusBadge(ticket.status)}
                    </TableCell>
                    <TableCell className="max-md:hidden">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs mr-2 overflow-hidden">
                          {ticket.createdBy.avatarUrl ? (
                            <img 
                              src={ticket.createdBy.avatarUrl} 
                              alt={ticket.createdBy.name} 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            ticket.createdBy.name.charAt(0)
                          )}
                        </div>
                        <span className="max-lg:hidden">{ticket.createdBy.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="max-lg:hidden">
                      {format(ticket.createdAt, 'MMM d, yyyy')}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => navigate(`/tickets/${ticket.id}`)}>
                            View details
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => {
                            navigator.clipboard.writeText(ticket.id);
                            toast({ title: "Copied", description: "Ticket ID copied to clipboard" });
                          }}>
                            Copy ticket ID
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TicketsList;
