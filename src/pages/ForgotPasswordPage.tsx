import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FloatingParticles } from '@/components/FloatingParticles';
import { useToast } from '@/hooks/use-toast';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const { toast } = useToast();

  const handleResetPassword = async () => {
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      // TODO: Implement password reset via backend API
      toast({
        title: "Feature coming soon",
        description: "Password reset functionality will be available soon.",
        variant: "destructive",
      });
    } catch (error: any) {
      toast({
        title: "Reset failed",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-hero relative overflow-hidden flex items-center justify-center">
      <FloatingParticles />
      
      <Link 
        to="/auth" 
        className="absolute top-6 left-6 z-50 flex items-center gap-2 btn-ghost hover-lift"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Sign In
      </Link>

      <div className="w-full max-w-md mx-auto p-6 relative z-10">
        <Card className="backdrop-glass border-border/30 shadow-glow">
          <CardHeader className="text-center">
            <CardTitle className="text-gradient text-2xl">Reset Password</CardTitle>
            <CardDescription>
              {resetSent 
                ? "We've sent you a password reset link"
                : "Enter your email to receive a reset link"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!resetSent ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-background/50 border-border/50 focus:border-primary/50"
                  />
                </div>

                <Button 
                  className="w-full btn-hero" 
                  size="lg" 
                  onClick={handleResetPassword} 
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Reset Link"}
                </Button>
              </>
            ) : (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Check your email inbox and click the reset link to set a new password.
                </p>
                <Link to="/auth">
                  <Button variant="outline" className="w-full">
                    Return to Sign In
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
