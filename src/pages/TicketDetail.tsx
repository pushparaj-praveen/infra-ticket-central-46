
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
  Clock, 
  Calendar, 
  Send,
  AlertCircle,
  CheckCircle,
  Check,
  X,
  ArrowRight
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
  approveTicket,
  rejectTicket,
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
  
  const engineers = users.filter(u => u.role === UserRole.ENGINEER || u.role === UserRole.SUPER_ADMIN);
  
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
    if (!ticketId || !ticket || !user) return;
    
    try {
      const updatedTicket = changeTicketStatus(ticketId, status, user);
      setTicket(updatedTicket);
      setSelectedStatus(status);
      
      toast({
        title: "Status updated",
        description: `Ticket status has been updated to ${status}.`,
      });
      
      const statusComment = addComment(
        ticketId, 
        `Changed ticket status to ${status}`, 
        user.id
      );
      setComments([...comments, statusComment]);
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
    if (!ticketId || !ticket || !user) return;
    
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
        
        const assignmentComment = addComment(
          ticketId, 
          `Assigned ticket to ${engineer.name}`, 
          user.id
        );
        setComments([...comments, assignmentComment]);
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

  const handleApprove = () => {
    if (!ticketId || !user) return;
    
    try {
      const updatedTicket = approveTicket(ticketId, user.id);
      setTicket(updatedTicket);
      
      toast({
        title: "Ticket Closed",
        description: "You have approved the resolution. Ticket is now closed.",
      });
      
      const approvalComment = addComment(
        ticketId, 
        "✅ Resolution approved. Ticket closed.", 
        user.id
      );
      setComments([...comments, approvalComment]);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to approve ticket.",
        variant: "destructive",
      });
    }
  };

  const handleReject = () => {
    if (!ticketId || !user) return;
    
    try {
      const updatedTicket = rejectTicket(ticketId, user.id);
      setTicket(updatedTicket);
      setSelectedStatus(TicketStatus.IN_PROGRESS);
      
      toast({
        title: "Ticket Reopened",
        description: "Resolution rejected. Ticket has been reopened.",
      });
      
      const rejectComment = addComment(
        ticketId, 
        "❌ Resolution rejected. Ticket reopened for further work.", 
        user.id
      );
      setComments([...comments, rejectComment]);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reject ticket.",
        variant: "destructive",
      });
    }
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
        return <Badge className="bg-emerald-100 text-emerald-700">Low</Badge>;
      case TicketPriority.MEDIUM:
        return <Badge className="bg-blue-100 text-blue-700">Medium</Badge>;
      case TicketPriority.HIGH:
        return <Badge className="bg-orange-100 text-orange-700">High</Badge>;
      case TicketPriority.CRITICAL:
        return <Badge className="bg-red-100 text-red-700">Critical</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };
  
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const canApproveOrReject = user && ticket && 
    ticket.status === TicketStatus.RESOLVED && 
    ticket.createdBy.id === user.id;

  const canChangeStatus = user && (user.role === UserRole.SUPER_ADMIN || user.role === UserRole.ENGINEER);
  const canAssign = user?.role === UserRole.SUPER_ADMIN;
  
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
                <span className="font-mono text-muted-foreground">{ticket.id}</span>
                {getStatusBadge(ticket.status)}
                {getPriorityBadge(ticket.priority)}
              </div>
              <h1 className="text-2xl font-bold tracking-tight mt-2">
                {ticket.title}
              </h1>
            </div>
            
            {canChangeStatus && ticket.status !== TicketStatus.CLOSED && (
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
                    <SelectItem value={TicketStatus.RESOLVED}>Resolved</SelectItem>
                  </SelectContent>
                </Select>
                
                {canAssign && (
                  <Select 
                    value={selectedEngineer} 
                    onValueChange={handleAssignEngineer}
                  >
                    <SelectTrigger className="w-full sm:w-[160px]">
                      <SelectValue placeholder="Assign" />
                    </SelectTrigger>
                    <SelectContent>
                      {engineers.map((engineer) => (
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

        {/* Approve/Reject Banner for Resolved Tickets */}
        {canApproveOrReject && (
          <Card className="border-emerald-200 bg-emerald-50">
            <CardContent className="py-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-emerald-600" />
                  <div>
                    <p className="font-medium">This ticket has been resolved</p>
                    <p className="text-sm text-muted-foreground">
                      Please verify the resolution and approve or reject it.
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleApprove} className="bg-emerald-600 hover:bg-emerald-700">
                    <Check className="mr-2 h-4 w-4" />
                    Approve
                  </Button>
                  <Button onClick={handleReject} variant="destructive">
                    <X className="mr-2 h-4 w-4" />
                    Reject
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        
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

            {/* Status Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Status Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {ticket.statusHistory.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-3 h-3 rounded-full ${
                          item.status === TicketStatus.CLOSED ? 'bg-gray-500' :
                          item.status === TicketStatus.RESOLVED ? 'bg-emerald-500' :
                          item.status === TicketStatus.IN_PROGRESS ? 'bg-amber-500' :
                          'bg-blue-500'
                        }`} />
                        {index < ticket.statusHistory.length - 1 && (
                          <div className="w-0.5 h-8 bg-muted" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center gap-2">
                          {getStatusBadge(item.status)}
                          <span className="text-sm text-muted-foreground">
                            {format(item.changedAt, 'MMM d, yyyy h:mm a')}
                          </span>
                        </div>
                        <p className="text-sm mt-1">
                          by {item.changedBy.name}
                          {item.reason && <span className="text-muted-foreground"> — {item.reason}</span>}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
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
              {ticket.status !== TicketStatus.CLOSED && (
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
              )}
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
                      <span>{format(ticket.createdAt, 'MMM d, yyyy h:mm a')}</span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{format(ticket.updatedAt, 'MMM d, yyyy h:mm a')}</span>
                    </div>
                  </div>

                  {ticket.resolvedAt && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Resolved</p>
                      <div className="flex items-center gap-2 mt-1">
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                        <span>{format(ticket.resolvedAt, 'MMM d, yyyy h:mm a')}</span>
                      </div>
                    </div>
                  )}

                  {ticket.closedAt && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Closed</p>
                      <div className="flex items-center gap-2 mt-1">
                        <CheckCircle className="h-4 w-4 text-gray-500" />
                        <span>{format(ticket.closedAt, 'MMM d, yyyy h:mm a')}</span>
                      </div>
                      {ticket.closeReason && (
                        <Badge variant="outline" className="mt-1">
                          {ticket.closeReason === 'AUTO_TIMEOUT' ? 'Auto-closed (72h timeout)' : 'Approved by requester'}
                        </Badge>
                      )}
                    </div>
                  )}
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
