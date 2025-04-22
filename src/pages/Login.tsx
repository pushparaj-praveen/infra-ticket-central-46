
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { TicketIcon, User, Users } from 'lucide-react';
import { users } from '@/data/mockData';
import { UserRole } from '@/types';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const success = await login(email, password);
      if (success) {
        navigate('/dashboard');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full">
        <div className="flex flex-col items-center mb-6">
          <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary mb-2">
            <TicketIcon className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-center">IT Ticket Central</h1>
          <p className="text-gray-500 text-center mt-1">Infrastructure Team Ticketing System</p>
          <div className="flex items-center gap-2 mt-3">
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 px-3">
              <User className="h-3 w-3 mr-1" />
              Employee Portal
            </Badge>
            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 px-3">
              <Users className="h-3 w-3 mr-1" />
              IT Support
            </Badge>
          </div>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>
              Enter your credentials to access the dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    placeholder="Enter your email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                  </div>
                  <Input
                    id="password"
                    placeholder="Enter your password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex-col space-y-4">
            <div className="text-sm text-muted-foreground">
                <p className="text-center mb-3">Choose your account type:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="flex flex-col py-3 h-auto space-y-1 hover:bg-blue-50 hover:border-blue-200 border-blue-100"
                    onClick={() => setEmail("carol@example.com")}
                  >
                    <User className="h-5 w-5 text-blue-500 mb-1" />
                    <span className="text-sm font-medium">Employee</span>
                    <span className="text-xs text-muted-foreground">Raise a support ticket</span>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="flex flex-col py-3 h-auto space-y-1 hover:bg-purple-50 hover:border-purple-200 border-purple-100"
                    onClick={() => setEmail("alice@example.com")}
                  >
                    <Users className="h-5 w-5 text-purple-500 mb-1" />
                    <span className="text-sm font-medium">IT Support</span>
                    <span className="text-xs text-muted-foreground">Manage tickets</span>
                  </Button>
                </div>
                
                <details className="mt-4">
                  <summary className="text-xs cursor-pointer text-center text-muted-foreground">More login options</summary>
                  <div className="mt-4">
                    <h3 className="text-xs font-medium mb-2">Employee Accounts:</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
                      {users.filter(user => user.role === UserRole.DEPARTMENT_USER).map((user) => (
                        <Button 
                          key={user.id} 
                          variant="outline" 
                          size="sm"
                          onClick={() => setEmail(user.email)}
                          className="text-xs h-auto py-1 justify-start"
                        >
                          <span className="truncate">{user.name}</span>
                          <span className="text-xs text-muted-foreground ml-1">({user.department})</span>
                        </Button>
                      ))}
                    </div>
                    
                    <h3 className="text-xs font-medium mb-2">Admin Accounts:</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {users.filter(user => user.role !== UserRole.DEPARTMENT_USER).map((user) => (
                        <Button 
                          key={user.id} 
                          variant="outline" 
                          size="sm"
                          onClick={() => setEmail(user.email)}
                          className="text-xs h-auto py-1"
                        >
                          {user.role.split('_').map(word => word.charAt(0) + word.slice(1).toLowerCase()).join(' ')}
                        </Button>
                      ))}
                    </div>
                  </div>
                </details>
                <p className="text-center text-xs mt-3">(Use any password for login)</p>
                <div className="mt-4 text-center">
                  <p className="text-xs text-blue-600">
                    Employees can easily create new tickets after login by clicking on "New Ticket" in the dashboard
                  </p>
                </div>
              </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Login;
