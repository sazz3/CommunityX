import { useState, type FormEvent } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { HeartPulse, UserCircle2, LogOut, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import { useAppStore } from '@/lib/store';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function MainLayout() {
  const { currentUser, login, logout, register } = useAppStore();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  
  // States for login/register
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  const [registerUsername, setRegisterUsername] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  
  const [adminPassword, setAdminPassword] = useState('');

  const handleUserLogin = (e: FormEvent) => {
    e.preventDefault();
    if (!loginUsername || !loginPassword) return;
    try {
      login(loginUsername, loginPassword);
      toast.success(`Logged in as ${loginUsername}`);
      setIsLoginOpen(false);
      setLoginUsername('');
      setLoginPassword('');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleUserRegister = (e: FormEvent) => {
    e.preventDefault();
    if (!registerUsername || !registerPassword) return;
    try {
      register(registerUsername, registerPassword);
      toast.success(`Registered and logged in as ${registerUsername}`);
      setIsLoginOpen(false);
      setRegisterUsername('');
      setRegisterPassword('');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleAdminLogin = (e: FormEvent) => {
    e.preventDefault();
    try {
      login('admin', adminPassword);
      toast.success('Logged in as Admin');
      setIsLoginOpen(false);
      setAdminPassword('');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans text-foreground selection:bg-brand-gold-light selection:text-brand-green">
      <Toaster position="top-center" />
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-brand-green p-1.5 rounded-lg group-hover:scale-105 transition-transform">
              <HeartPulse className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-brand-green">CommunityX</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link to="/library" className="text-muted-foreground hover:text-brand-green transition-colors">Digital Library</Link>
            <Link to="/blood-donation" className="text-muted-foreground hover:text-brand-green transition-colors">Blood Donation</Link>
          </nav>
          <div className="flex items-center gap-4">
            {currentUser ? (
              <div className="flex items-center gap-2">
                <div className="text-sm font-semibold flex items-center gap-2 hidden sm:flex border px-3 py-1.5 rounded-md border-brand-green/30 bg-brand-green/5">
                  <UserCircle2 className="w-4 h-4 text-brand-green" />
                  <span>{currentUser.username} {currentUser.role === 'admin' && '(Admin)'}</span>
                </div>
                <Button variant="ghost" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={logout}>
                  <LogOut className="w-4 h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </div>
            ) : (
              <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
                <DialogTrigger render={<Button className="bg-brand-green hover:bg-brand-green-light text-white" />}>
                  Login
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Account Access</DialogTitle>
                    <DialogDescription>Login or create an account to continue.</DialogDescription>
                  </DialogHeader>
                  <Tabs defaultValue="login" className="mt-4">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="login">Login</TabsTrigger>
                      <TabsTrigger value="register">Register</TabsTrigger>
                      <TabsTrigger value="admin">Admin</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="login">
                      <form onSubmit={handleUserLogin} className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label>Username</Label>
                          <Input placeholder="Enter username..." value={loginUsername} onChange={e => setLoginUsername(e.target.value)} required />
                        </div>
                        <div className="space-y-2">
                          <Label>Password</Label>
                          <Input type="password" placeholder="Enter password..." value={loginPassword} onChange={e => setLoginPassword(e.target.value)} required />
                        </div>
                        <Button type="submit" className="w-full bg-brand-green hover:bg-brand-green-light">Login</Button>
                      </form>
                    </TabsContent>
                    
                    <TabsContent value="register">
                      <form onSubmit={handleUserRegister} className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label>Choose a Username</Label>
                          <Input placeholder="Unique username..." value={registerUsername} onChange={e => setRegisterUsername(e.target.value)} required />
                        </div>
                        <div className="space-y-2">
                          <Label>Create Password</Label>
                          <Input type="password" placeholder="Create password..." value={registerPassword} onChange={e => setRegisterPassword(e.target.value)} required />
                        </div>
                        <Button type="submit" className="w-full bg-brand-gold hover:bg-amber-500 text-slate-900">Register</Button>
                      </form>
                    </TabsContent>

                    <TabsContent value="admin">
                      <form onSubmit={handleAdminLogin} className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label>Admin Password</Label>
                          <Input type="password" placeholder="Enter admin password..." value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required />
                        </div>
                        <Button type="submit" className="w-full flex items-center justify-center gap-2 border-brand-blue-dark text-brand-blue-dark bg-brand-blue-dark/10 hover:bg-brand-blue-dark hover:text-white">
                          <Shield className="w-4 h-4" />
                          Login as Admin
                        </Button>
                      </form>
                    </TabsContent>
                  </Tabs>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-muted/40 py-12 mt-auto">
        <div className="container mx-auto max-w-7xl px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <HeartPulse className="h-6 w-6 text-brand-green" />
            <span className="font-bold text-xl text-brand-green">CommunityX</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} CommunityX. Connecting communities through health & knowledge.
          </p>
        </div>
      </footer>
    </div>
  );
}
