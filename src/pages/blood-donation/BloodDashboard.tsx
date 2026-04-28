import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BellRing, Droplet, User, ShieldAlert, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { useAppStore } from '@/lib/store';

export default function BloodDashboard() {
  const navigate = useNavigate();
  const currentUser = useAppStore(state => state.currentUser);
  const donors = useAppStore(state => state.donors);
  const bloodRequests = useAppStore(state => state.bloodRequests);
  const acceptBloodRequest = useAppStore(state => state.acceptBloodRequest);
  const deleteBloodRequest = useAppStore(state => state.deleteBloodRequest);
  const reviews = useAppStore(state => state.reviews).filter(r => r.category === 'blood');
  const addReview = useAppStore(state => state.addReview);
  const deleteReview = useAppStore(state => state.deleteReview);
  const approveReview = useAppStore(state => state.approveReview);
  const [rating, setRating] = useState(5);

  if (!currentUser) return null;

  // Find if current user is a donor
  const userDonorProfile = donors.find(d => d.name === currentUser.username);
  
  // Pending Requests sent to this user
  const incomingRequests = bloodRequests.filter(req => 
    userDonorProfile && req.donorId === userDonorProfile.id
  );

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
          
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white flex items-center gap-3 drop-shadow-md mb-2">
            Blood Donation Dashboard
          </h1>
          <p className="text-rose-100 mt-3 max-w-xl text-lg drop-shadow-sm">
            Manage your requests, see incoming knock requests, and write reviews.
          </p>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-4 mt-8">
        <Tabs defaultValue="profile" className="space-y-8">
          <TabsList className="bg-white border shadow-sm rounded-full p-1 h-14 overflow-x-auto justify-start flex-nowrap w-full sm:w-fit hide-scrollbar">
            <TabsTrigger value="profile" className="rounded-full px-6 text-sm font-medium">My Profile</TabsTrigger>
            {currentUser.role === 'admin' && (
              <TabsTrigger value="admin" className="rounded-full px-6 text-sm font-medium border border-rose-900/20 bg-rose-50/50">Admin: All Requests</TabsTrigger>
            )}
            <TabsTrigger value="reviews" className="rounded-full px-6 text-sm font-medium">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card className="border-0 shadow-lg rounded-2xl mx-auto overflow-hidden bg-white">
              <div className="bg-[#E11D48] h-2 w-full"></div>
              <CardHeader className="pt-8 px-8 border-b">
                <CardTitle className="text-2xl flex items-center gap-3"><User className="text-[#E11D48]" /> Incoming Knock Requests</CardTitle>
                <CardDescription className="text-base text-slate-500">People who have requested your help.</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                {!userDonorProfile ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">You are not registered as a Donor. Register first to receive requests.</p>
                  </div>
                ) : incomingRequests.length === 0 ? (
                  <div className="text-center py-8 bg-muted/20 rounded-xl border border-dashed">
                    <p className="text-muted-foreground">You have no incoming knock requests.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {incomingRequests.map(req => (
                      <div key={req.id} className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex flex-col md:flex-row justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-lg">{req.requesterUsername} requires blood.</h4>
                            <Badge variant={req.status === 'accepted' ? 'default' : req.status === 'rejected' ? 'destructive' : 'secondary'} className={req.status === 'accepted' ? 'bg-brand-green' : ''}>
                              {req.status}
                            </Badge>
                          </div>
                          <p className="text-slate-700 italic">"{req.patientDetails}"</p>
                          <p className="text-sm text-slate-500 mt-2">Requested on {new Date(req.createdAt).toLocaleDateString()}</p>
                        </div>
                        {req.status === 'pending' && (
                          <div className="flex gap-2">
                             <Button onClick={() => {
                               acceptBloodRequest(req.id);
                               toast.success('You have accepted the request.');
                             }} className="bg-brand-green hover:bg-brand-green-light">Accept</Button>
                             <Button onClick={() => {
                               deleteBloodRequest(req.id);
                               toast.success('You declined the request.');
                             }} variant="destructive">Decline</Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {currentUser.role === 'admin' && (
            <TabsContent value="admin">
              <Card className="border-0 shadow-lg rounded-2xl mx-auto overflow-hidden bg-white">
                <div className="bg-slate-800 h-2 w-full"></div>
                <CardHeader className="pt-8 px-8 border-b">
                  <CardTitle className="text-2xl flex items-center gap-3"><ShieldAlert className="text-slate-800" /> Admin: All Blood Requests</CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-4">
                  {bloodRequests.length === 0 ? (
                    <div className="text-center py-8 bg-muted/20 rounded-xl border border-dashed">
                      <p className="text-muted-foreground">No requests found globally.</p>
                    </div>
                  ) : (
                    bloodRequests.map(req => (
                      <div key={req.id} className="p-4 bg-muted/20 border rounded-xl flex flex-col md:flex-row justify-between gap-4">
                        <div>
                          <p><strong>From:</strong> {req.requesterUsername} <strong>To Donor ID:</strong> {req.donorId}</p>
                          <p><strong>Details:</strong> {req.patientDetails}</p>
                          <p><strong>Status:</strong> {req.status}</p>
                          <p className="text-xs text-muted-foreground mt-1">Date: {new Date(req.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className="flex gap-2">
                          {req.status === 'pending' && (
                            <Button onClick={() => {
                              acceptBloodRequest(req.id);
                              toast.success('Admin accepted request.');
                            }} className="bg-brand-green hover:bg-brand-green-light">Accept</Button>
                          )}
                          <Button onClick={() => {
                            deleteBloodRequest(req.id);
                            toast.success('Admin deleted request.');
                          }} variant="destructive">Delete</Button>
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          )}

          <TabsContent value="reviews">
            <Card className="border-0 shadow-lg rounded-2xl mx-auto overflow-hidden bg-white">
              <div className="bg-brand-gold h-2 w-full"></div>
              <CardHeader className="pt-8 px-8">
                <CardTitle className="text-2xl flex items-center gap-3"><MessageSquare className="text-brand-gold" /> Blood Donation Reviews</CardTitle>
                <CardDescription>Share your experience as a donor or a patient.</CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-8 space-y-6">
                <form onSubmit={e => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const text = (form.elements.namedItem('reviewText') as HTMLInputElement).value;
                  addReview(text, rating, 'blood');
                  form.reset();
                  setRating(5);
                  toast.success('Review submitted for approval!');
                }} className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-slate-600">Rating:</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className={`transition-colors ${star <= rating ? 'text-brand-gold' : 'text-slate-300'}`}
                        >
                          <Droplet className={`w-5 h-5 ${star <= rating ? 'fill-current' : ''}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea required name="reviewText" rows={3} className="flex w-full rounded-md border border-input bg-muted/30 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring" placeholder="Write a review..."></textarea>
                  <Button type="submit" className="bg-[#E11D48] hover:bg-rose-700 text-white">Post Review</Button>
                </form>
                
                <div className="space-y-4 pt-4 border-t">
                  {reviews.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">No reviews yet.</p>
                  ) : (
                    reviews.map(rev => (
                      <div key={rev.id} className="p-4 bg-muted/10 border border-slate-100 rounded-xl relative">
                        <div className="absolute top-2 right-2 flex gap-1">
                          {currentUser.role === 'admin' && !rev.isApproved && (
                            <Button variant="outline" size="sm" className="h-8 text-xs border-brand-green text-brand-green hover:bg-brand-green/10" onClick={() => {
                              approveReview(rev.id);
                              toast.success('Review approved for home page!');
                            }}>Approve</Button>
                          )}
                          {currentUser.role === 'admin' && (
                            <Button variant="ghost" size="sm" className="h-8 text-xs text-destructive hover:bg-destructive/10" onClick={() => deleteReview(rev.id)}>Delete</Button>
                          )}
                        </div>
                        <h4 className="font-bold flex items-center gap-2">
                          {rev.username} 
                          <span className="text-xs font-normal text-muted-foreground">{new Date(rev.createdAt).toLocaleDateString()}</span>
                          {rev.isApproved && <Badge className="bg-brand-green text-[10px] h-4">Approved</Badge>}
                        </h4>
                        <div className="flex gap-0.5 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Droplet key={i} className={`w-3 h-3 ${i < rev.rating ? 'text-brand-gold fill-current' : 'text-slate-300'}`} />
                          ))}
                        </div>
                        <p className="mt-2 text-sm text-slate-700">{rev.text}</p>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}
