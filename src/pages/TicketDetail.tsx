
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft, 
  MessageSquare, 
  Clock, 
  Calendar, 
  User, 
  Send,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { 
  TicketStatus, 
  UserRole, 
  TicketPriority,
  Comment 
} from '@/types';
import { 
  getTicketById, 
  getTicketComments, 
  addComment, 
  changeTicketStatus, 
  assignTicket, 
  users 
} from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { format } from 'date-fns';

const TicketDetail = () => {
  const { ticketId } = useParams<{ ticketId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [ticket, setTicket] = useState(getTicketById(ticketId || ''));
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<TicketStatus | ''>('');
  const [selectedEngineer, setSelectedEngineer] = useState<string>('unassigned');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  
  // Get IT Engineers for assignment
  const itEngineers = users.filter(u => u.role === UserRole.IT_ENGINEER);
  
  useEffect(() => {
    if (!ticketId) {
      navigate('/tickets');
      return;
    }
    
    const fetchedTicket = getTicketById(ticketId);
    if (!fetchedTicket) {
      toast({
        title: "Ticket not found",
        description: "The ticket you're looking for doesn't exist",
        variant: "destructive",
      });
      navigate('/tickets');
      return;
    }
    
    setTicket(fetchedTicket);
    setSelectedStatus(fetchedTicket.status);
    setSelectedEngineer(fetchedTicket.assignedTo?.id || 'unassigned');
    
    // Get comments
    const fetchedComments = getTicketComments(ticketId);
    setComments(fetchedComments);
  }, [ticketId, navigate, toast]);
  
  const handleAddComment = () => {
    if (!newComment.trim() || !user || !ticketId) return;
    
    setIsSubmittingComment(true);
    
    try {
      const comment = addComment(ticketId, newComment, user.id);
      setComments([...comments, comment]);
      setNewComment('');
      
      toast({
        title: "Comment added",
        description: "Your comment has been added to the ticket.",
      });
    } catch (error) {
      console.error('Error adding comment:', error);
      toast({
        title: "Error",
        description: "Failed to add comment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmittingComment(false);
    }
  };
  
  const handleStatusChange = (status: TicketStatus) => {
    if (!ticketId || !ticket) return;
    
    try {
      const updatedTicket = changeTicketStatus(ticketId, status);
      setTicket(updatedTicket);
      setSelectedStatus(status);
      
      toast({
        title: "Status updated",
        description: `Ticket status has been updated to ${status}.`,
      });
      
      // Add automatic comment for status change
      if (user) {
        const statusComment = addComment(
          ticketId, 
          `Changed ticket status to ${status}`, 
          user.id
        );
        setComments([...comments, statusComment]);
      }
    } catch (error) {
      console.error('Error changing status:', error);
      toast({
        title: "Error",
        description: "Failed to update status. Please try again.",
        variant: "destructive",
      });
    }
  };
  
  const handleAssignEngineer = (engineerId: string) => {
    if (!ticketId || !ticket) return;
    
    try {
      const updatedTicket = assignTicket(ticketId, engineerId);
      setTicket(updatedTicket);
      setSelectedEngineer(engineerId);
      
      const engineer = users.find(u => u.id === engineerId);
      if (engineer) {
        toast({
          title: "Engineer assigned",
          description: `Ticket has been assigned to ${engineer.name}.`,
        });
        
        // Add automatic comment for assignment
        if (user) {
          const assignmentComment = addComment(
            ticketId, 
            `Assigned ticket to ${engineer.name}`, 
            user.id
          );
          setComments([...comments, assignmentComment]);
        }
      }
    } catch (error) {
      console.error('Error assigning engineer:', error);
      toast({
        title: "Error",
        description: "Failed to assign engineer. Please try again.",
        variant: "destructive",
      });
    }
  };
  
  const getStatusBadge = (status: TicketStatus) => {
    switch (status) {
      case TicketStatus.OPEN:
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Open</Badge>;
      case TicketStatus.IN_PROGRESS:
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">In Progress</Badge>;
      case TicketStatus.PENDING:
        return <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">Pending</Badge>;
      case TicketStatus.RESOLVED:
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Resolved</Badge>;
      case TicketStatus.CLOSED:
        return <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">Closed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };
  
  const getPriorityBadge = (priority: TicketPriority) => {
    switch (priority) {
      case TicketPriority.LOW:
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Low</Badge>;
      case TicketPriority.MEDIUM:
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Medium</Badge>;
      case TicketPriority.HIGH:
        return <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">High</Badge>;
      case TicketPriority.CRITICAL:
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Critical</Badge>;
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
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      default:
        return null;
    }
  };
  
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };
  
  if (!ticket) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center h-[60vh]">
          <h2 className="text-xl font-semibold mb-2">Ticket Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The ticket you are looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/tickets')}>
            Return to Tickets
          </Button>
        </div>
      </DashboardLayout>
    );
  }
  
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => navigate('/tickets')}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to tickets
          </Button>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">
                  Ticket #{ticket.id}
                </h1>
                {getStatusBadge(ticket.status)}
                <div>{getPriorityIcon(ticket.priority)}</div>
              </div>
              <p className="text-muted-foreground mt-1">
                {ticket.title}
              </p>
            </div>
            
            {(user?.role === UserRole.SUPER_ADMIN || user?.role === UserRole.IT_ENGINEER) && (
              <div className="flex gap-2 w-full sm:w-auto">
                <Select 
                  value={selectedStatus} 
                  onValueChange={(value) => handleStatusChange(value as TicketStatus)}
                >
                  <SelectTrigger className="w-full sm:w-[140px]">
                    <SelectValue placeholder="Change Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={TicketStatus.OPEN}>Open</SelectItem>
                    <SelectItem value={TicketStatus.IN_PROGRESS}>In Progress</SelectItem>
                    <SelectItem value={TicketStatus.PENDING}>Pending</SelectItem>
                    <SelectItem value={TicketStatus.RESOLVED}>Resolved</SelectItem>
                    <SelectItem value={TicketStatus.CLOSED}>Closed</SelectItem>
                  </SelectContent>
                </Select>
                
                {user?.role === UserRole.SUPER_ADMIN && (
                  <Select 
                    value={selectedEngineer} 
                    onValueChange={handleAssignEngineer}
                  >
                    <SelectTrigger className="w-full sm:w-[140px]">
                      <SelectValue placeholder="Assign" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unassigned">Unassigned</SelectItem>
                      {itEngineers.map((engineer) => (
                        <SelectItem key={engineer.id} value={engineer.id}>
                          {engineer.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
            )}
          </div>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-line">{ticket.description}</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Comments</CardTitle>
                <CardDescription>
                  {comments.length} comment{comments.length !== 1 ? 's' : ''}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {comments.length === 0 ? (
                    <p className="text-center text-muted-foreground py-4">
                      No comments yet
                    </p>
                  ) : (
                    comments.map((comment) => (
                      <div key={comment.id} className="flex gap-4">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={comment.createdBy.avatarUrl} />
                          <AvatarFallback>{getInitials(comment.createdBy.name)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{comment.createdBy.name}</p>
                            <span className="text-xs text-muted-foreground">
                              {format(comment.createdAt, 'MMM d, yyyy - h:mm a')}
                            </span>
                          </div>
                          <p className="mt-1">{comment.content}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <div className="w-full space-y-2">
                  <Textarea
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    rows={3}
                  />
                  <div className="flex justify-end">
                    <Button 
                      onClick={handleAddComment} 
                      disabled={!newComment.trim() || isSubmittingComment}
                    >
                      <Send className="mr-2 h-4 w-4" />
                      Submit
                    </Button>
                  </div>
                </div>
              </CardFooter>
            </Card>
          </div>
          
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Ticket Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Status</p>
                    <div className="mt-1">{getStatusBadge(ticket.status)}</div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Priority</p>
                    <div className="mt-1">{getPriorityBadge(ticket.priority)}</div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Requester</p>
                    <div className="flex items-center mt-1">
                      <Avatar className="h-6 w-6 mr-2">
                        <AvatarImage src={ticket.createdBy.avatarUrl} />
                        <AvatarFallback>{getInitials(ticket.createdBy.name)}</AvatarFallback>
                      </Avatar>
                      <span>{ticket.createdBy.name}</span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Department</p>
                    <p className="mt-1">{ticket.department}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Category</p>
                    <p className="mt-1">{ticket.category}</p>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Assigned To</p>
                    {ticket.assignedTo ? (
                      <div className="flex items-center mt-1">
                        <Avatar className="h-6 w-6 mr-2">
                          <AvatarImage src={ticket.assignedTo.avatarUrl} />
                          <AvatarFallback>{getInitials(ticket.assignedTo.name)}</AvatarFallback>
                        </Avatar>
                        <span>{ticket.assignedTo.name}</span>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground mt-1">Not assigned</p>
                    )}
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Created</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{format(ticket.createdAt, 'MMM d, yyyy')}</span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{format(ticket.updatedAt, 'MMM d, yyyy')}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TicketDetail;
