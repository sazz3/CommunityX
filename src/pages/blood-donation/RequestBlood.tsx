import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, BellRing, Droplet, MapPin, Phone, ShieldCheck, Search } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useAppStore } from '@/lib/store';

export default function RequestBlood() {
  const navigate = useNavigate();
  const donors = useAppStore(state => state.donors);
  const currentUser = useAppStore(state => state.currentUser);
  const submitBloodRequest = useAppStore(state => state.submitBloodRequest);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("All");
  const [knockDonorId, setKnockDonorId] = useState<string | number | null>(null);

  const BLOOD_GROUPS = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  const filteredDonors = donors.filter(donor => {
    const matchCat = selectedGroup === "All" || donor.bloodGroup === selectedGroup;
    const matchSearch = donor.location.toLowerCase().includes(searchQuery.toLowerCase()) || donor.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleKnock = (e: FormEvent, donorId: string | number) => {
    e.preventDefault();
    if (!currentUser) {
      toast.error('Please log in first to send a request.');
      return;
    }
    const formData = new FormData(e.target as HTMLFormElement);
    const details = formData.get('patientDetails') as string;
    
    submitBloodRequest(donorId, details);
    setKnockDonorId(null);
    toast.success(`Knock Request Sent!`, {
      description: `We notified them that you need assistance.`,
      icon: <BellRing className="w-4 h-4 text-[#E11D48]" />
    });
  };

  return (
    <div className="flex-1 bg-red-50/20 pb-10 min-h-screen">
      <div 
        className="relative bg-rose-950 text-white py-16 px-4 shadow-sm border-b border-rose-900"
        style={{
          backgroundImage: "linear-gradient(to right, rgba(136, 19, 55, 0.9), rgba(225, 29, 72, 0.8)), url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=2000')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container max-w-6xl mx-auto relative z-10">
          <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6 -ml-4 text-rose-100 hover:text-white hover:bg-rose-900/50">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white flex items-center gap-3 drop-shadow-md mb-2">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                  <Droplet className="w-7 h-7 text-rose-200" />
                </div>
                Find Blood Donors
              </h1>
              <p className="text-rose-100 mt-3 max-w-xl text-lg drop-shadow-sm">
                Search the network for verified donors available to help. Contact them directly or send an urgent knock request.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-4 mt-8">
        {/* Filters */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar scroll-smooth">
            {BLOOD_GROUPS.map(bg => (
              <Button 
                key={bg} 
                variant={selectedGroup === bg ? 'default' : 'outline'} 
                className={`rounded-full shrink-0 ${selectedGroup === bg ? 'bg-[#E11D48] text-white hover:bg-rose-700 border-[#E11D48]' : 'text-muted-foreground'}`}
                onClick={() => setSelectedGroup(bg)}
              >
                {bg}
              </Button>
            ))}

          </div>
          <div className="relative w-full md:w-80 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search by location or name..." 
              className="pl-9 rounded-full bg-muted/50 border-border focus-visible:bg-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Donor List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDonors.map((donor, i) => (
            <motion.div
              key={donor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="overflow-hidden border-0 shadow-md hover:shadow-xl transition-shadow bg-white relative">
                <div className={`absolute top-0 right-0 w-24 h-24 blur-3xl rounded-full -mr-8 -mt-8 ${donor.isAvailable ? 'bg-[#E11D48]/20' : 'bg-muted'}`}></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center border border-rose-100 relative">
                       <span className="text-2xl font-black text-[#E11D48]">{donor.bloodGroup}</span>
                       <div className="absolute -bottom-2 -right-2 bg-white rounded-full">
                         <ShieldCheck className="w-5 h-5 text-brand-green fill-brand-green/20" />
                       </div>
                    </div>
                    <Badge variant={donor.isAvailable ? "default" : "secondary"} className={donor.isAvailable ? "bg-[#E11D48]/10 text-[#E11D48] hover:bg-[#E11D48]/20 border-0" : ""}>
                      {donor.isAvailable ? "Available Now" : "Unavailable"}
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-1">{donor.name}</h3>
                  <div className="flex items-center text-muted-foreground text-sm mb-6">
                    <MapPin className="w-3.5 h-3.5 mr-1.5" /> {donor.location}
                  </div>

                  <div className="flex flex-col gap-2">
                    <a 
                      href={`tel:${donor.phone}`} 
                      className={buttonVariants({ 
                        className: "w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-sm flex items-center justify-center pointer-events-auto",
                      })}
                      style={{ pointerEvents: donor.isAvailable ? 'auto' : 'none', opacity: donor.isAvailable ? 1 : 0.5 }}
                    >
                      <Phone className="w-4 h-4 mr-2" /> Direct Call
                    </a>
                    
                    <Dialog open={knockDonorId === donor.id} onOpenChange={(open) => !open && setKnockDonorId(null)}>
                      <DialogTrigger render={
                        <Button 
                          variant="outline"
                          className="w-full rounded-xl border-rose-200 text-[#E11D48] hover:bg-rose-50"
                          onClick={() => {
                            if (!currentUser) {
                              toast.error('Please log in first to send a knock request.');
                              return;
                            }
                            setKnockDonorId(donor.id);
                          }}
                          disabled={!donor.isAvailable}
                        />
                      }>
                        <BellRing className="w-4 h-4 mr-2" /> Knock Request
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Send Knock Request to {donor.name}</DialogTitle>
                          <DialogDescription>Please provide some details so the donor knows who they are helping.</DialogDescription>
                        </DialogHeader>
                        <form onSubmit={(e) => handleKnock(e, donor.id)} className="space-y-4 pt-4">
                          <div className="space-y-2">
                            <Label>Hospital / Area / Patient Details</Label>
                            <textarea 
                              name="patientDetails" 
                              required 
                              rows={3} 
                              className="flex w-full rounded-md border border-input bg-muted/30 px-3 py-2 text-sm" 
                              placeholder="E.g. Dhaka Medical College, emergency for accident victim..." 
                            />
                          </div>
                          <Button type="submit" className="w-full bg-[#E11D48] hover:bg-rose-700">Send Knock</Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          
          {filteredDonors.length === 0 && (
            <div className="col-span-full py-20 text-center flex flex-col items-center justify-center bg-white rounded-3xl border border-dashed border-border shadow-sm">
              <Search className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-xl font-bold mb-2">No Donors Found</h3>
              <p className="text-muted-foreground max-w-sm">We couldn't find any donors matching your criteria. Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
