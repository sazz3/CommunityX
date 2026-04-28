import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookOpen, Droplet, ShieldCheck, HeartPulse, UserCheck, Star, Users, ArrowRight } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAppStore } from '@/lib/store';

export default function HomePage() {
  const reviews = useAppStore(state => state.reviews).filter(r => r.isApproved);

  return (
    <div className="flex flex-col w-full font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-40 sm:pt-40 sm:pb-52 flex flex-col justify-center items-center">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=2000')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-brand-green/90 via-slate-900/80 to-brand-blue-dark/90 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="container mx-auto max-w-7xl px-4 relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-8 bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full text-sm font-semibold tracking-wide shadow-2xl"
          >
            <ShieldCheck className="w-5 h-5 text-brand-gold-light" />
            <span>Trusted by Thousands</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-white max-w-4xl mb-6 leading-tight drop-shadow-2xl"
          >
            Connecting People Through <span className="text-brand-gold-light">Knowledge</span> & <span className="text-rose-400">Care</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg sm:text-2xl text-blue-50 max-w-3xl mb-12 drop-shadow-md font-medium"
          >
            Join a modern platform that empowers communities. Access a premium digital library or participate in our life-saving blood donation network.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#services" className={buttonVariants({ size: "lg", className: "bg-white text-slate-900 hover:bg-gray-100 rounded-full px-8 py-6 text-lg font-bold shadow-xl flex items-center gap-2" })}>
              Explore Services <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Main Services / Cards */}
      <section id="services" className="py-20 -mt-24 relative z-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Digital Library Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full overflow-hidden border-0 shadow-2xl hover:shadow-[0_20px_50px_rgba(59,130,246,0.3)] transition-all duration-500 group cursor-pointer bg-white transform hover:-translate-y-2 rounded-3xl">
                <div 
                  className="h-48 w-full bg-cover bg-center relative overflow-hidden"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800')" }}
                >
                  <div className="absolute inset-0 bg-blue-900/60 group-hover:bg-blue-900/40 transition-colors duration-500"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform duration-500">
                      <BookOpen className="w-10 h-10 text-white" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-8 sm:p-10 flex flex-col pt-8">
                  <h2 className="text-3xl font-bold mb-4 text-slate-900">Digital Library</h2>
                  <p className="text-slate-600 text-lg mb-8 flex-1 leading-relaxed">
                    Access premium books across categories including Medical, Programming, Islamic, and Academic. Read, learn, and unlock exclusive rewards.
                  </p>
                  <Link to="/library" className={buttonVariants({ size: "lg", className: "w-full bg-brand-blue-dark hover:bg-blue-700 text-white rounded-full font-bold shadow-lg shadow-blue-500/30" })}>
                    Enter Library
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Blood Donation Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="h-full overflow-hidden border-0 shadow-2xl hover:shadow-[0_20px_50px_rgba(225,29,72,0.3)] transition-all duration-500 group cursor-pointer bg-white transform hover:-translate-y-2 rounded-3xl">
                <div 
                  className="h-48 w-full bg-cover bg-center relative overflow-hidden"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&q=80&w=800')" }}
                >
                  <div className="absolute inset-0 bg-rose-900/70 group-hover:bg-rose-900/50 transition-colors duration-500"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform duration-500">
                      <Droplet className="w-10 h-10 text-white" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-8 sm:p-10 flex flex-col pt-8">
                  <h2 className="text-3xl font-bold mb-4 text-slate-900">Blood Donation</h2>
                  <p className="text-slate-600 text-lg mb-8 flex-1 leading-relaxed">
                    Save lives or find help. A verified, fast, and secure network to connect blood donors with those in immediate need.
                  </p>
                  <Link to="/blood-donation" className={buttonVariants({ size: "lg", className: "w-full bg-[#E11D48] hover:bg-rose-700 text-white rounded-full font-bold shadow-lg shadow-rose-500/30" })}>
                    Enter Blood Network
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Building */}
      <section className="py-24 bg-white">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-brand-green/10 text-brand-green rounded-2xl mb-4">
            <Users className="w-6 h-6" />
          </div>
          <h2 className="text-4xl font-extrabold mb-16 text-slate-900">Why Trust CommunityX?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center p-8 rounded-3xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100"
            >
              <div className="bg-white p-5 rounded-2xl mb-6 shadow-sm border border-slate-100 ring-4 ring-brand-green/5">
                <ShieldCheck className="w-10 h-10 text-brand-green" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900">100% Verified Users</h3>
              <p className="text-slate-600 text-center leading-relaxed text-lg">Every interaction is safe. Donors and readers undergo standard verification to ensure a secure environment.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center p-8 rounded-3xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100"
            >
              <div className="bg-white p-5 rounded-2xl mb-6 shadow-sm border border-slate-100 ring-4 ring-brand-blue-dark/5">
                <HeartPulse className="w-10 h-10 text-brand-blue-dark" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900">Community-Driven</h3>
              <p className="text-slate-600 text-center leading-relaxed text-lg">A platform built entirely around helping each other, powered by real connections and shared goals.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center p-8 rounded-3xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100"
            >
              <div className="bg-white p-5 rounded-2xl mb-6 shadow-sm border border-slate-100 ring-4 ring-brand-gold/5">
                <UserCheck className="w-10 h-10 text-brand-gold" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900">Premium UX</h3>
              <p className="text-slate-600 text-center leading-relaxed text-lg">Experience lightning-fast performance carefully crafted with an elegant, modern, and accessible design.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold mb-4 text-slate-900">Stories from our Community</h2>
            <p className="text-slate-600 text-xl font-medium">Hear directly from the people using CommunityX.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {reviews.length === 0 ? (
              <div className="col-span-full py-12 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                <p className="text-slate-500 font-medium">No stories shared yet. Be the first to share your experience!</p>
              </div>
            ) : (
              reviews.map((rev, idx) => (
                <motion.div
                  key={rev.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className="bg-white border text-left p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow relative h-full flex flex-col">
                    <div className="absolute top-4 right-4 opacity-5 pointer-events-none">
                      {rev.category === 'blood' ? <Droplet className="w-16 h-16 text-rose-600" /> : <BookOpen className="w-16 h-16 text-blue-600" />}
                    </div>
                    <div className="flex gap-1 mb-4 relative z-10">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < rev.rating ? 'fill-brand-gold text-brand-gold' : 'text-slate-200'}`} 
                        />
                      ))}
                    </div>
                    <p className="text-lg text-slate-700 leading-relaxed font-serif italic mb-6 flex-1 relative z-10">
                      "{rev.text}"
                    </p>
                    <div className="flex items-center gap-3 relative z-10">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm ${rev.category === 'blood' ? 'bg-[#E11D48]' : 'bg-brand-blue-dark'}`}>
                        {rev.username.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{rev.username}</h4>
                        <p className="text-xs text-slate-500">
                          {rev.category === 'blood' ? 'Blood Network' : 'Digital Library'} • {new Date(rev.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* About the Team */}
      <section id="about" className="py-32 bg-slate-900 text-white relative border-t border-slate-800">
        <div 
          className="absolute inset-0 z-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000')" }}
        ></div>
        <div className="absolute inset-0 bg-slate-900/90 z-0"></div>
        <div className="container mx-auto max-w-6xl px-4 text-center relative z-10">
          <h2 className="text-4xl font-extrabold mb-6">Meet the Team</h2>
          <p className="text-slate-300 mb-16 text-xl max-w-3xl mx-auto leading-relaxed">
            This platform was built with the vision of connecting communities through shared resources and life-saving networking.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {[
              { inits: 'SF', name: 'Md. Sazzad Hossan Fatin', role: 'Creator & Developer', color: 'from-brand-green to-[#0d6e50]' },
              { inits: 'KM', name: 'Khai May U Marma', role: 'Team Member', color: 'from-brand-blue-dark to-blue-700' },
              { inits: 'SA', name: 'Sumi Akter', role: 'Team Member', color: 'from-brand-gold to-yellow-600' },
              { inits: 'DG', name: 'Dristy Gupta', role: 'Team Member', color: 'from-indigo-500 to-indigo-700' },
              { inits: 'DB', name: 'Dipannita Barua', role: 'Team Member', color: 'from-rose-500 to-rose-700' }
            ].map((member, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className={`flex flex-col items-center justify-center p-8 bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-slate-700 shadow-xl ${i === 3 ? 'lg:col-start-2' : ''} ${i === 4 ? 'lg:col-start-3' : ''}`}
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${member.color} text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 shadow-lg rotate-3`}>
                  {member.inits}
                </div>
                <h3 className="text-xl font-bold text-center mb-2">{member.name}</h3>
                <p className="text-sm text-slate-400 font-medium tracking-wide uppercase">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & Help Section */}
      <section id="faq" className="py-24 bg-brand-green text-white relative overflow-hidden">
        <div className="container mx-auto max-w-5xl px-4 text-center relative z-10">
          <h2 className="text-4xl font-extrabold mb-6">Have Questions?</h2>
          <p className="text-green-100 mb-12 text-xl max-w-2xl mx-auto leading-relaxed">
            We're here to help you navigate through CommunityX, whether you're using the library or the blood donation module.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 text-left mt-8">
            {[
              { 
                q: 'How do I access the digital library?', 
                a: 'Simply navigate to the Library section from the top menu or the button above and browse our collection of books.',
                icon: <BookOpen className="w-6 h-6 text-brand-gold-light" />
              },
              { 
                q: 'How can I request blood?', 
                a: 'Go to the Blood Donation section, fill out the request form with the required blood group and hospital details to notify donors.',
                icon: <Droplet className="w-6 h-6 text-rose-300" />
              },
              { 
                q: 'Is there any cost for using CommunityX?', 
                a: 'Basic features like blood requests and general library access are entirely free for all community members.',
                icon: <ShieldCheck className="w-6 h-6 text-blue-300" />
              },
              { 
                q: 'How do I become a verified donor?', 
                a: 'Create an account, go to your profile, and complete the donor registration process to start saving lives.',
                icon: <UserCheck className="w-6 h-6 text-green-300" />
              }
            ].map((faq, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <div className="bg-white/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  {faq.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{faq.q}</h3>
                <p className="text-green-50 leading-relaxed text-lg">{faq.a}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 pt-8 border-t border-white/20">
            <p className="text-green-100 text-lg">
              Still need help? Reach out directly to our team at <a href="mailto:support@communityx.com" className="font-bold underline hover:text-white transition-colors">support@communityx.com</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
