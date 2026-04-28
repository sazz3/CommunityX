import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookMarked, Crown, Info, MessageSquare, PlayCircle, PlusCircle, Search, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/lib/store';
import { toast } from 'sonner';

// Mock Data
const CATEGORIES = ["All", "Medical", "Academic", "Islamic", "Programming", "Career", "Health", "General"];
const MOCK_BOOKS = [
  { 
    id: '1', 
    title: 'স্টুডেন্ট হ্যাকস (Student Hacks)', 
    author: 'আয়মান সাদিক, সাদমান সাদিক (Ayman Sadiq, Sadman Sadik)', 
    category: 'Academic', 
    isPremium: false, 
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=600', 
    pdfUrl: 'https://drive.google.com/file/d/1xB2L8RVMssr9xy8bs3NvdwJqW_8rnEgd/preview' 
  },
  {
    id: '2',
    title: 'ঘরে বসে Spoken English',
    author: 'মুনজেরিন শহীদ (Munzereen Shahid)',
    category: 'General',
    isPremium: true,
    image: 'https://images.unsplash.com/photo-1543269664-56d93c1b41a6?auto=format&fit=crop&q=80&w=600',
    pdfUrl: 'https://drive.google.com/file/d/1NTKdakE9vQ_qmOw41q6EtSbITnzyxbLv/preview'
  },
  {
    id: '3',
    title: 'রিচার্জ your ডাউন ব্যাটারি (Recharge Your Down Battery)',
    author: 'ঝংকার মাহবুব (Jhankar Mahbub)',
    category: 'Career',
    isPremium: false,
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=600',
    pdfUrl: 'https://drive.google.com/file/d/1kGoFvVeV2MTg3O8KY5-38XIEGYCH-jtJ/preview'
  }
];

export default function LibraryDashboard() {
  const currentUser = useAppStore(state => state.currentUser);
  const recordBookRead = useAppStore(state => state.recordBookRead);
  const usePremiumToken = useAppStore(state => state.usePremiumToken);
  const submitBookRequest = useAppStore(state => state.submitBookRequest);
  const bookRequests = useAppStore(state => state.bookRequests);
  const markBookRequestAdded = useAppStore(state => state.markBookRequestAdded);
  const deleteBookRequest = useAppStore(state => state.deleteBookRequest);
  const reviews = useAppStore(state => state.reviews).filter(r => r.category === 'library');
  const addReview = useAppStore(state => state.addReview);
  const deleteReview = useAppStore(state => state.deleteReview);
  const approveReview = useAppStore(state => state.approveReview);
  const [rating, setRating] = useState(5);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [readingBook, setReadingBook] = useState<typeof MOCK_BOOKS[0] | null>(null);

  if (!currentUser) {
    return <Navigate to="/library/auth" replace />;
  }

  const filteredBooks = MOCK_BOOKS.filter(book => {
    const matchCat = activeCategory === "All" || book.category.includes(activeCategory);
    const matchSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleReadBook = (book: typeof MOCK_BOOKS[0]) => {
    if (book.isPremium) {
      if (currentUser.premiumTokens > 0) {
        if (!currentUser.booksRead.includes(book.id)) {
          usePremiumToken();
          toast.success(`Unlocked Premium Book: ${book.title}! Token consumed.`);
          recordBookRead(book.id, book.isPremium);
        }
        setReadingBook(book);
      } else {
        if (currentUser.booksRead.includes(book.id)) {
          setReadingBook(book);
        } else {
          toast.error("You don't have enough Premium Tokens. Read a free book first!");
        }
      }
    } else {
      if (!currentUser.booksRead.includes(book.id)) {
        recordBookRead(book.id, book.isPremium);
        toast.success(`You read ${book.title}! Earned 1 Premium Token.`);
      }
      setReadingBook(book);
    }
  };

  const handleRequestSubmit = (e: FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const bookName = formData.get('bookName') as string;
    
    submitBookRequest(bookName);
    toast.success("Your request is sent!");
  };

  const handleHelpSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast.success("Help request sent! We will contact you shortly.");
  };

  return (
    <div className="flex-1 bg-[#F9F7F1] pb-20 font-serif">
      <div 
        className="relative bg-brand-blue-dark text-white py-20 px-4 shadow-sm border-b border-blue-900 overflow-hidden"
        style={{
          backgroundImage: "linear-gradient(to right, rgba(15, 23, 42, 0.9), rgba(30, 58, 138, 0.8)), url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=2000')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 font-sans text-white drop-shadow-md">Welcome, {currentUser.username}</h1>
            <p className="text-blue-50 max-w-xl text-lg font-sans opacity-90 drop-shadow-sm">Immerse yourself in our selected collection. Master new skills and unlock premium content with your reading rewards.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl flex items-center gap-6 shadow-2xl">
            <Trophy className="w-10 h-10 text-brand-gold-light" />
            <div>
              <p className="text-sm text-blue-100 font-medium">Premium Tokens</p>
              <p className="text-2xl font-bold text-white">{currentUser.premiumTokens}</p>
            </div>
            <div className="ml-4 pl-4 border-l border-white/20">
               <p className="text-sm text-blue-100 font-medium">Books Read</p>
               <p className="text-2xl font-bold text-white">{currentUser.booksRead.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 mt-8">
        <Tabs defaultValue="discover" className="space-y-8">
          <TabsList className="bg-white border shadow-sm rounded-full p-1 h-14 overflow-x-auto justify-start flex-nowrap w-full sm:w-fit hide-scrollbar">
            <TabsTrigger value="discover" className="rounded-full px-6 text-sm font-medium">Discover Books</TabsTrigger>
            {currentUser && <TabsTrigger value="request" className="rounded-full px-6 text-sm font-medium">Request Books</TabsTrigger>}
            <TabsTrigger value="help" className="rounded-full px-6 text-sm font-medium">Help Center</TabsTrigger>
            {currentUser?.role === 'admin' && (
              <TabsTrigger value="admin" className="rounded-full px-6 text-sm font-medium border border-brand-blue-dark/20 bg-blue-50/50">Admin: Pending Requests</TabsTrigger>
            )}
            <TabsTrigger value="reviews" className="rounded-full px-6 text-sm font-medium">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="discover" className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between gap-4 items-center bg-white p-4 rounded-2xl border shadow-sm">
              <div className="flex gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 hide-scrollbar scroll-smooth">
                {CATEGORIES.map(cat => (
                  <Button 
                    key={cat} 
                    variant={activeCategory === cat ? 'default' : 'outline'} 
                    className={`rounded-full ${activeCategory === cat ? 'bg-brand-blue-dark text-white hover:bg-blue-800' : 'text-muted-foreground'}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search books..." 
                  className="pl-9 rounded-full bg-muted/50 border-transparent focus-visible:bg-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.map((book, i) => (
                <motion.div
                  key={book.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="overflow-hidden border-0 shadow-md hover:shadow-xl transition-shadow group h-full flex flex-col">
                    <div className="h-56 w-full relative overflow-hidden group-hover:scale-105 transition-transform duration-500 bg-muted">
                      <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                      {book.isPremium && (
                        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1.5 text-brand-gold-light text-xs font-bold uppercase tracking-wider shadow-lg">
                          <Crown className="w-3.5 h-3.5" /> Premium
                        </div>
                      )}
                    </div>
                    <CardContent className="pt-6 flex-1 font-sans">
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant="secondary" className="bg-muted text-muted-foreground">{book.category}</Badge>
                      </div>
                      <h3 className="text-xl font-bold line-clamp-2 mb-2 font-serif text-slate-800 leading-tight">{book.title}</h3>
                      <p className="text-sm text-slate-500 font-sans">by {book.author}</p>
                    </CardContent>
                    <CardFooter className="pt-0 pb-6 px-6 font-sans">
                      <Button 
                        onClick={() => handleReadBook(book)}
                        className={`w-full rounded-full gap-2 ${book.isPremium ? 'bg-gradient-to-r from-brand-gold to-amber-500 hover:from-amber-500 hover:to-amber-600' : 'bg-brand-green hover:bg-brand-green-light'}`}
                      >
                        <PlayCircle className="w-4 h-4" /> 
                        {book.isPremium ? 'Unlock Premium Read' : 'Read Now'}
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
              {filteredBooks.length === 0 && (
                 <div className="col-span-full py-20 text-center flex flex-col items-center justify-center bg-white rounded-3xl border border-dashed border-border">
                    <Info className="w-12 h-12 text-muted-foreground mb-4" />
                    <h3 className="text-xl font-bold mb-2">No books found</h3>
                    <p className="text-muted-foreground max-w-sm">We couldn't find any books matching your criteria. Try adjusting your search or requesting a new book.</p>
                 </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="request">
            <Card className="max-w-2xl border-0 shadow-lg rounded-2xl mx-auto overflow-hidden">
              <div className="bg-brand-blue-dark h-2 w-full"></div>
              <CardHeader className="pt-8 px-8">
                <CardTitle className="text-2xl flex items-center gap-3"><PlusCircle className="text-brand-blue-dark" /> Request a Book</CardTitle>
                <CardDescription className="text-base">Can't find what you're looking for? Let us know, and we'll upload it!</CardDescription>
              </CardHeader>
              <form onSubmit={handleRequestSubmit}>
                <CardContent className="space-y-5 px-8">
                  <div className="space-y-2">
                    <Label>Book Name <span className="text-destructive">*</span></Label>
                    <Input name="bookName" placeholder="E.g. Clean Code" required className="bg-muted/30" />
                  </div>
                  <div className="space-y-2">
                    <Label>Author Name</Label>
                    <Input placeholder="E.g. Robert C. Martin" className="bg-muted/30" />
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <select className="flex h-9 w-full items-center justify-between rounded-md border border-input bg-muted/30 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
                      {CATEGORIES.filter(c=>c!=="All").map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>Additional Notes</Label>
                    <textarea rows={3} className="flex w-full rounded-md border border-input bg-muted/30 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring" placeholder="Any specific edition or language?"></textarea>
                  </div>
                </CardContent>
                <CardFooter className="px-8 pb-8">
                  <Button type="submit" size="lg" className="w-full bg-brand-blue-dark hover:bg-blue-700">Submit Request</Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>

          <TabsContent value="help">
            <Card className="max-w-2xl border-0 shadow-lg rounded-2xl mx-auto overflow-hidden">
               <div className="bg-brand-green h-2 w-full"></div>
               <CardHeader className="pt-8 px-8">
                <CardTitle className="text-2xl flex items-center gap-3"><MessageSquare className="text-brand-green" /> Help Center</CardTitle>
                <CardDescription className="text-base">Submit complaints, problems, or suggestions.</CardDescription>
              </CardHeader>
              <form onSubmit={handleHelpSubmit}>
                <CardContent className="space-y-5 px-8">
                  <div className="space-y-2">
                    <Label>Subject <span className="text-destructive">*</span></Label>
                    <Input placeholder="How can we help?" required className="bg-muted/30" />
                  </div>
                  <div className="space-y-2">
                    <Label>Message <span className="text-destructive">*</span></Label>
                    <textarea required rows={5} className="flex w-full rounded-md border border-input bg-muted/30 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring" placeholder="Describe your issue or suggestion in detail..."></textarea>
                  </div>
                </CardContent>
                <CardFooter className="px-8 pb-8">
                  <Button type="submit" size="lg" className="w-full bg-brand-green hover:bg-brand-green-light">Send Message</Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
          <TabsContent value="admin">
            <Card className="border-0 shadow-lg rounded-2xl mx-auto overflow-hidden">
              <div className="bg-slate-800 h-2 w-full"></div>
              <CardHeader className="pt-8 px-8">
                <CardTitle className="text-2xl flex items-center gap-3">Developer / Admin Panel</CardTitle>
                <CardDescription className="text-base">Manage pending book requests from users.</CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <div className="space-y-4">
                  {bookRequests.length === 0 ? (
                    <div className="text-center py-10 bg-muted/20 rounded-xl border border-dashed">
                      <p className="text-muted-foreground">No book requests found.</p>
                    </div>
                  ) : (
                    bookRequests.map(req => (
                      <div key={req.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-muted/30 border rounded-xl gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-lg">{req.bookName}</h4>
                            <Badge variant={req.status === 'added' ? 'default' : 'secondary'} className={req.status === 'added' ? 'bg-brand-green' : 'bg-amber-100 text-amber-800'}>
                              {req.status === 'added' ? 'Added' : 'Pending'}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">Requested by <span className="font-medium text-foreground">{req.requesterUsername}</span> on {new Date(req.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {req.status === 'pending' && (
                            <Button 
                              onClick={() => {
                                markBookRequestAdded(req.id);
                                toast.success(`Marked as added! Notification sent to ${req.requesterUsername}.`);
                              }}
                              className="bg-brand-blue-dark hover:bg-blue-800 shrink-0"
                            >
                              Mark as Added
                            </Button>
                          )}
                          <Button 
                            variant="destructive"
                            onClick={() => {
                              deleteBookRequest(req.id);
                              toast.success('Request deleted.');
                            }}
                            className="shrink-0"
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="reviews">
            <Card className="max-w-2xl border-0 shadow-lg rounded-2xl mx-auto overflow-hidden">
              <div className="bg-brand-gold h-2 w-full"></div>
              <CardHeader className="pt-8 px-8">
                <CardTitle className="text-2xl">Library Reviews</CardTitle>
                <CardDescription>Share your experience or read what others are saying.</CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-8 space-y-6">
                <form onSubmit={e => {
                   e.preventDefault();
                   const form = e.target as HTMLFormElement;
                   const text = (form.elements.namedItem('reviewText') as HTMLInputElement).value;
                   addReview(text, rating, 'library');
                   form.reset();
                   setRating(5);
                   toast.success('Review submitted for approval!');
                }} className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-slate-600 font-sans">Rating:</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className={`transition-colors ${star <= rating ? 'text-brand-gold' : 'text-slate-300'}`}
                        >
                          <Trophy className={`w-5 h-5 ${star <= rating ? 'fill-current' : ''}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea required name="reviewText" rows={3} className="flex w-full rounded-md border border-input bg-muted/30 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring font-sans" placeholder="Write a review..."></textarea>
                  <Button type="submit" className="bg-brand-gold hover:bg-amber-500 text-foreground font-sans rounded-full px-8">Post Review</Button>
                </form>
                
                <div className="space-y-4 pt-4 border-t">
                  {reviews.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4 font-sans">No reviews yet. Be the first to share your thoughts!</p>
                  ) : (
                    reviews.map(rev => (
                      <div key={rev.id} className="p-4 bg-muted/30 border rounded-xl relative font-sans">
                        <div className="absolute top-2 right-2 flex gap-1">
                          {currentUser?.role === 'admin' && !rev.isApproved && (
                            <Button variant="outline" size="sm" className="h-8 text-xs border-blue-600 text-blue-600 hover:bg-blue-50" onClick={() => {
                              approveReview(rev.id);
                              toast.success('Review approved for home page!');
                            }}>Approve</Button>
                          )}
                          {currentUser?.role === 'admin' && (
                            <Button variant="ghost" size="sm" className="h-8 text-xs text-destructive hover:bg-destructive/10" onClick={() => deleteReview(rev.id)}>Delete</Button>
                          )}
                        </div>
                        <h4 className="font-bold flex items-center gap-2">
                          {rev.username} 
                          <span className="text-xs font-normal text-muted-foreground ml-2">{new Date(rev.createdAt).toLocaleDateString()}</span>
                          {rev.isApproved && <Badge className="bg-brand-green text-[10px] h-4">Approved</Badge>}
                        </h4>
                        <div className="flex gap-0.5 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Trophy key={i} className={`w-3 h-3 ${i < rev.rating ? 'text-brand-gold fill-current' : 'text-slate-300'}`} />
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

      <Dialog open={!!readingBook} onOpenChange={(open) => !open && setReadingBook(null)}>
        <DialogContent className="max-w-5xl h-[90vh] flex flex-col p-0 overflow-hidden bg-muted/20">
          <DialogHeader className="px-6 py-4 bg-background border-b shadow-sm z-10 shrink-0">
            <DialogTitle className="text-xl flex items-center gap-2">
              <BookMarked className="w-5 h-5 text-brand-blue-dark" />
              {readingBook?.title}
              {readingBook?.isPremium && <Badge className="bg-brand-gold hover:bg-brand-gold text-foreground ml-2"><Crown className="w-3 h-3 mr-1" /> Premium</Badge>}
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 w-full bg-background relative overflow-hidden">
             {readingBook && (
               <iframe 
                 src={readingBook.pdfUrl} 
                 className="w-full h-full border-0 absolute inset-0" 
                 title={`Read ${readingBook.title}`}
                 allowFullScreen
               />
             )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
