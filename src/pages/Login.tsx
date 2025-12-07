
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { TicketIcon, User, Users, Shield } from 'lucide-react';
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

  const employees = users.filter(u => u.role === UserRole.EMPLOYEE);
  const engineers = users.filter(u => u.role === UserRole.ENGINEER);
  const admins = users.filter(u => u.role === UserRole.SUPER_ADMIN);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 px-4">
      <div className="max-w-md w-full">
        <div className="flex flex-col items-center mb-6">
          <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-primary shadow-lg mb-3">
            <TicketIcon className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-center">IT Support Portal</h1>
          <p className="text-muted-foreground text-center mt-1">Centralized IT Ticketing System</p>
        </div>
        
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center">
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>
              Sign in to access the support portal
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
                  <Label htmlFor="password">Password</Label>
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
            <div className="w-full">
              <p className="text-sm text-center text-muted-foreground mb-4">Quick login (Demo accounts)</p>
              
              {/* Role Selection Cards */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <Button 
                  variant="outline" 
                  className="flex flex-col h-auto py-4 hover:bg-emerald-50 hover:border-emerald-300 group"
                  onClick={() => setEmail("carol@example.com")}
                >
                  <User className="h-6 w-6 text-emerald-500 mb-2" />
                  <span className="text-xs font-medium">Employee</span>
                  <span className="text-[10px] text-muted-foreground">Raise tickets</span>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="flex flex-col h-auto py-4 hover:bg-blue-50 hover:border-blue-300 group"
                  onClick={() => setEmail("alice@example.com")}
                >
                  <Users className="h-6 w-6 text-blue-500 mb-2" />
                  <span className="text-xs font-medium">Engineer</span>
                  <span className="text-[10px] text-muted-foreground">Resolve tickets</span>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="flex flex-col h-auto py-4 hover:bg-purple-50 hover:border-purple-300 group"
                  onClick={() => setEmail("admin.a@example.com")}
                >
                  <Shield className="h-6 w-6 text-purple-500 mb-2" />
                  <span className="text-xs font-medium">Admin</span>
                  <span className="text-[10px] text-muted-foreground">Full access</span>
                </Button>
              </div>
              
              <details className="text-sm">
                <summary className="cursor-pointer text-center text-muted-foreground hover:text-foreground transition-colors">
                  View all demo accounts
                </summary>
                <div className="mt-4 space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-emerald-100 text-emerald-700">Employee</Badge>
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {employees.map(user => (
                        <Button 
                          key={user.id}
                          variant="ghost"
                          size="sm"
                          className="justify-start h-auto py-1 text-xs"
                          onClick={() => setEmail(user.email)}
                        >
                          {user.name} <span className="text-muted-foreground ml-1">({user.department})</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-blue-100 text-blue-700">Engineer</Badge>
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {engineers.map(user => (
                        <Button 
                          key={user.id}
                          variant="ghost"
                          size="sm"
                          className="justify-start h-auto py-1 text-xs"
                          onClick={() => setEmail(user.email)}
                        >
                          {user.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-purple-100 text-purple-700">Super Admin</Badge>
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {admins.map(user => (
                        <Button 
                          key={user.id}
                          variant="ghost"
                          size="sm"
                          className="justify-start h-auto py-1 text-xs"
                          onClick={() => setEmail(user.email)}
                        >
                          {user.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </details>
              
              <p className="text-center text-xs text-muted-foreground mt-4">
                Use any password for demo login
              </p>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Login;
