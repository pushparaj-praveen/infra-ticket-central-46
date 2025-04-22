
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { TicketIcon } from 'lucide-react';
import { users } from '@/data/mockData';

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
              <p className="text-center">Demo Accounts:</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2">
                {users.slice(0, 3).map((user) => (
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
              <p className="text-center text-xs mt-2">(Use any password)</p>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Login;
