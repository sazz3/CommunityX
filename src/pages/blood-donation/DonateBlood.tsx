import { useState, type FormEvent, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, UserPlus, Droplet, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { useAppStore } from '@/lib/store';

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function DonateBlood() {
  const navigate = useNavigate();
  const registerDonor = useAppStore(state => state.registerDonor);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    bloodGroup: '',
    phone: '',
    location: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      registerDonor({
        name: formData.name,
        bloodGroup: formData.bloodGroup,
        phone: formData.phone,
        location: formData.location
      });
      toast.success("Registration Successful!", {
        description: "You are now a verified donor in the CommunityX network."
      });
      navigate('/blood-donation/request');
    }, 1500);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="flex-1 bg-muted/20 py-12 px-4 select-none">
      <div className="container max-w-3xl mx-auto">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6 -ml-4 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-brand-green to-emerald-600 z-0"></div>
            
            <CardHeader className="relative z-10 pt-10 text-center pb-8 border-b bg-white mt-16 rounded-t-[2.5rem]">
              <div className="mx-auto w-24 h-24 bg-white rounded-full flex items-center justify-center -mt-24 shadow-xl border-4 border-white mb-4 relative">
                <ShieldCheck className="w-12 h-12 text-brand-green" />
                <div className="absolute -bottom-2 -right-2 bg-brand-gold text-brand-green font-bold text-[10px] uppercase tracking-wider px-2 py-1 rounded-full shadow-md">
                  Verified
                </div>
              </div>
              <CardTitle className="text-3xl font-bold">Become a Donor</CardTitle>
              <CardDescription className="text-base mt-2">Join the trustworthy network. Your contribution can save a life.</CardDescription>
            </CardHeader>
            
            <form onSubmit={handleSubmit} className="bg-white relative z-10">
              <CardContent className="space-y-6 pt-8 px-6 sm:px-10">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Full Name <span className="text-destructive">*</span></Label>
                    <Input name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required className="bg-muted/30" />
                  </div>
                  <div className="space-y-2">
                    <Label>Blood Group <span className="text-destructive">*</span></Label>
                    <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} required className="flex h-9 w-full items-center justify-between rounded-md border border-input bg-muted/30 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring">
                      <option value="" disabled>Select Group</option>
                      {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Phone Number <span className="text-destructive">*</span></Label>
                    <Input name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+880 1700-000000" pattern="^(\+8801|01)[3-9]\d{8}$" title="Valid Bangladeshi Mobile Number" required className="bg-muted/30" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email Address (Optional)</Label>
                    <Input type="email" placeholder="john@example.com" className="bg-muted/30" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Current Location / Address <span className="text-destructive">*</span></Label>
                  <textarea name="location" value={formData.location} onChange={handleChange} required rows={3} className="flex w-full rounded-md border border-input bg-muted/30 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring" placeholder="City, Area, Landmark..."></textarea>
                </div>
              </CardContent>
              
              <CardFooter className="px-6 sm:px-10 pb-10 pt-4">
                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-green hover:bg-brand-green-light rounded-xl h-14 text-lg shadow-lg hover:shadow-xl transition-all"
                >
                  <UserPlus className="w-5 h-5 mr-2" />
                  {isSubmitting ? 'Registering...' : 'Complete Registration'}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
