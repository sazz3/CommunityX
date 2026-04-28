import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Droplet, HeartHandshake, PhoneCall, LayoutDashboard } from 'lucide-react';
import { buttonVariants, Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAppStore } from '@/lib/store';

export default function BloodDonationHome() {
  const currentUser = useAppStore(state => state.currentUser);

  return (
    <div className="flex-1 relative flex flex-col items-center justify-center py-20 px-4 min-h-screen">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&q=80&w=2000')" }}
      >
        <div className="absolute inset-0 bg-red-950/80 backdrop-blur-sm"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl relative z-10"
      >
        <div className="text-center mb-16">
          <div className="w-24 h-24 bg-[#E11D48] rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-red-500/50 outline outline-8 outline-red-500/20">
            <Droplet className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-white drop-shadow-lg">Blood Donation Network</h1>
          <p className="text-xl md:text-2xl text-red-100 max-w-2xl mx-auto font-medium mb-8">
            A fast, trustworthy, and community-driven way to save lives. Are you here to donate or do you need assistance?
          </p>
          
          {currentUser && (
            <Link to="/blood-donation/dashboard" className={buttonVariants({ variant: 'outline', size: "lg", className: "bg-white/10 hover:bg-white/20 text-white border-white/20" })}>
              <LayoutDashboard className="w-5 h-5 mr-2" />
              Go to Dashboard
            </Link>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Donate Blood Route */}
          <Card className="overflow-hidden border-0 shadow-2xl hover:shadow-red-900/50 transition-all duration-500 group bg-white/95 backdrop-blur-md transform hover:-translate-y-2">
            <div className="h-2 w-full bg-brand-green"></div>
            <CardContent className="p-10 flex flex-col items-center text-center h-full">
              <div className="w-20 h-20 rounded-full bg-brand-green/10 flex items-center justify-center mb-6 group-hover:bg-brand-green group-hover:text-white transition-all duration-300">
                <HeartHandshake className="w-10 h-10 text-brand-green group-hover:text-white transition-colors duration-300" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-slate-900">Donate Blood</h2>
              <p className="text-slate-600 mb-8 text-lg">
                Register as a verified donor in our network and be ready to save a life when it matters most.
              </p>
              <Link to="/blood-donation/donate" className={buttonVariants({ size: "lg", className: "w-full bg-brand-green hover:bg-brand-green-light rounded-full mt-auto font-bold text-lg shadow-lg shadow-brand-green/30" })}>
                Register to Donate
              </Link>
            </CardContent>
          </Card>

          {/* Request Blood Route */}
          <Card className="overflow-hidden border-0 shadow-2xl hover:shadow-red-900/50 transition-all duration-500 group bg-white/95 backdrop-blur-md transform hover:-translate-y-2">
            <div className="h-2 w-full bg-[#E11D48]"></div>
            <CardContent className="p-10 flex flex-col items-center text-center h-full">
              <div className="w-20 h-20 rounded-full bg-rose-100 flex items-center justify-center mb-6 group-hover:bg-[#E11D48] group-hover:text-white transition-all duration-300">
                <PhoneCall className="w-10 h-10 text-[#E11D48] group-hover:text-white transition-colors duration-300" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-slate-900">Request Blood</h2>
              <p className="text-slate-600 mb-8 text-lg">
                In an emergency? Browse available verified donors in your area and contact them instantly.
              </p>
              <Link to="/blood-donation/request" className={buttonVariants({ size: "lg", className: "w-full bg-[#E11D48] hover:bg-rose-700 rounded-full mt-auto text-white font-bold text-lg shadow-lg shadow-rose-500/30" })}>
                Find a Donor
              </Link>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}
