
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { SidebarProvider, Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { 
  TicketIcon, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut,
  Home,
  Plus
} from 'lucide-react';
import { UserRole } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const getRoleBadge = (role: UserRole) => {
    switch (role) {
      case UserRole.SUPER_ADMIN:
        return <Badge className="bg-purple-100 text-purple-700 text-xs">Admin</Badge>;
      case UserRole.ENGINEER:
        return <Badge className="bg-blue-100 text-blue-700 text-xs">Engineer</Badge>;
      case UserRole.EMPLOYEE:
        return <Badge className="bg-emerald-100 text-emerald-700 text-xs">Employee</Badge>;
      default:
        return null;
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-muted/30">
        <Sidebar className="border-r border-border bg-background">
          <SidebarHeader className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary">
                <TicketIcon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <div className="font-semibold">IT Support</div>
                <div className="text-xs text-muted-foreground">Ticketing System</div>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-3">
            <div className="space-y-1">
              <Button 
                variant={isActive('/dashboard') ? 'secondary' : 'ghost'}
                className={cn("w-full justify-start", isActive('/dashboard') && 'bg-secondary')}
                onClick={() => navigate('/dashboard')}
              >
                <Home className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
              
              <Button 
                variant={isActive('/tickets') ? 'secondary' : 'ghost'}
                className={cn("w-full justify-start", isActive('/tickets') && 'bg-secondary')}
                onClick={() => navigate('/tickets')}
              >
                <TicketIcon className="mr-2 h-4 w-4" />
                Tickets
              </Button>
              
              <Button 
                variant={isActive('/tickets/new') ? 'secondary' : 'ghost'}
                className={cn("w-full justify-start", isActive('/tickets/new') && 'bg-secondary')}
                onClick={() => navigate('/tickets/new')}
              >
                <Plus className="mr-2 h-4 w-4" />
                New Ticket
              </Button>
              
              {user?.role === UserRole.SUPER_ADMIN && (
                <Button 
                  variant={isActive('/users') ? 'secondary' : 'ghost'}
                  className={cn("w-full justify-start", isActive('/users') && 'bg-secondary')}
                  onClick={() => navigate('/users')}
                >
                  <Users className="mr-2 h-4 w-4" />
                  Users
                </Button>
              )}
              
              {(user?.role === UserRole.SUPER_ADMIN || user?.role === UserRole.ENGINEER) && (
                <Button 
                  variant={isActive('/reports') ? 'secondary' : 'ghost'}
                  className={cn("w-full justify-start", isActive('/reports') && 'bg-secondary')}
                  onClick={() => navigate('/reports')}
                >
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Reports
                </Button>
              )}
              
              <Button 
                variant={isActive('/settings') ? 'secondary' : 'ghost'}
                className={cn("w-full justify-start", isActive('/settings') && 'bg-secondary')}
                onClick={() => navigate('/settings')}
              >
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Button>
            </div>
          </SidebarContent>
          
          <SidebarFooter className="p-4 mt-auto">
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user?.avatarUrl} alt={user?.name || 'User'} />
                <AvatarFallback>{user ? getInitials(user.name) : 'U'}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user?.name}</p>
                <div className="flex items-center gap-1">
                  {user && getRoleBadge(user.role)}
                </div>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="w-full mt-3" 
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </SidebarFooter>
        </Sidebar>
        
        <div className="flex-1 flex flex-col min-h-screen">
          <header className="h-14 flex items-center justify-between px-6 border-b bg-background sticky top-0 z-10">
            <SidebarTrigger className="h-8 w-8 sm:hidden" />
            <div className="ml-auto flex items-center space-x-2">
              {user && (
                <div className="sm:hidden flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                  </Avatar>
                </div>
              )}
            </div>
          </header>
          <main className="flex-1 p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default DashboardLayout;
