'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  Users, 
  Calendar, 
  MapPin, 
  Loader2, 
  ExternalLink, 
  Smartphone, 
  Download, 
  X, 
  Menu, 
  ArrowRight, 
  ChevronRight, 
  User, 
  Gift, 
  Music, 
  Camera, 
  CheckCircle,
  Mail
} from 'lucide-react';

// --- MOCK DATA GENERATORS (The "Wedding Planner" Brain) ---

const generateMockResults = (query: string) => [
  {
    type: 'THE VENUE',
    title: `Industrial ${query.split(' ').pop() || 'Chic'} Loft`,
    description: 'Exposed brick, high ceilings, and bistro lights. Perfect for 100-150 guests. BYO catering allowed (saves money).',
    cost: '$4,500 Rental',
    vibe: 'Modern & Edgy',
    score: 98,
  },
  {
    type: 'THE ATTIRE',
    title: `Rental vs. Retail Strategy`,
    description: 'Save $2k by renting tuxes from The Black Tux and buying a sample sale dress. Use the savings for better food.',
    cost: 'Save $2,200',
    vibe: 'Smart & Stylish',
    score: 95,
  },
  {
    type: 'THE TIMELINE',
    title: `6-Month ${query.split(' ').pop() || 'Planning'} Sprint`,
    description: 'A condensed checklist for short engagements. Focuses on "Big 3" vendors first to secure the date.',
    cost: 'Free Template',
    vibe: 'Organized Chaos',
    score: 92,
  },
];

const MOCK_BLOG_POSTS = [
  {
    id: 1,
    title: "5 Hidden Costs That Will Blow Your Wedding Budget",
    excerpt: "Service fees, gratitude tax, and postage. Here is the list of invisible costs you need to plan for now.",
    image: "https://placehold.co/800x400/fce7f3/be185d?text=Hidden+Costs",
    date: "Dec 12, 2025",
    author: "Planner Kate",
    category: "Budgeting"
  },
  {
    id: 2,
    title: "DIY Flowers vs. Florist: Is It Worth The Stress?",
    excerpt: "We broke down the cost and time. Unless you have 5 bridesmaids willing to work, hire a pro. Here's why.",
    image: "https://placehold.co/800x400/fbcfe8/831843?text=Floral+Math",
    date: "Dec 10, 2025",
    author: "Floral Expert",
    category: "Decor"
  },
  {
    id: 3,
    title: "The Ultimate 'Day Of' Emergency Kit Checklist",
    excerpt: "From safety pins to stain remover. The 20 items every maid of honor needs in her bag.",
    image: "https://placehold.co/800x400/fdf2f8/9d174d?text=Emergency+Kit",
    date: "Dec 08, 2025",
    author: "Bride Guide",
    category: "Planning"
  },
];

// --- AD COMPONENTS ---

const AdUnit = ({ format = "horizontal", label = "Sponsor" }) => {
  const isVertical = format === "vertical";
  const isSticky = format === "sticky";
  
  if (isSticky) {
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-pink-50 border-t border-pink-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 p-2 flex justify-center animate-in slide-in-from-bottom-full duration-700">
        <div className="w-full max-w-[728px] h-[90px] bg-white border border-dashed border-pink-300 rounded flex flex-col items-center justify-center text-pink-600 text-xs font-serif">
          <span className="font-bold">ZOLA REGISTRY: GET $50 CREDIT WHEN YOU SIGN UP</span>
          <span>Google AdSense 728x90</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-pink-50/50 border border-dashed border-pink-200 rounded-lg flex flex-col items-center justify-center text-pink-400 text-sm font-medium p-2 relative overflow-hidden group ${isVertical ? 'h-[600px] w-full' : 'h-32 w-full my-6'}`}>
      <span className="z-10 font-bold text-pink-500 mb-1">SPONSORED ({label})</span>
      <span className="z-10 text-xs opacity-50">Secure Ad Slot</span>
    </div>
  );
};

// --- LEAD MAGNET MODAL ---

const DownloadModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState('capture'); 
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setStep('download'), 800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-pink-900/40 backdrop-blur-sm" 
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }} 
            animate={{ scale: 1, opacity: 1, y: 0 }} 
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-3xl shadow-2xl w-full max-w-lg relative z-10 overflow-hidden border border-pink-100"
          >
            <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-gray-900 bg-gray-50 p-2 rounded-full z-20">
              <X size={20} />
            </button>

            <div className="p-0">
              <div className="bg-gradient-to-br from-pink-500 to-rose-400 p-10 text-center text-white relative overflow-hidden">
                <Gift className="mx-auto mb-4 drop-shadow-xl relative z-10" size={56} />
                <h3 className="text-3xl font-serif font-bold mb-2 relative z-10">Get the Master Checklist 💍</h3>
                <p className="text-pink-100 font-medium relative z-10">Unlock the 12-month timeline and budget tracker.</p>
              </div>

              <div className="p-8 bg-white text-gray-900">
                {step === 'capture' ? (
                  <>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2 tracking-wider">Bride/Groom Email</label>
                        <input 
                          type="email" 
                          required
                          placeholder="engaged@love.com" 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-5 py-4 rounded-xl border-2 border-pink-100 focus:border-pink-500 focus:ring-4 focus:ring-pink-50 outline-none transition-all font-medium text-lg text-gray-900"
                        />
                      </div>
                      <button type="submit" className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 rounded-xl transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 text-lg group">
                        Send My Plan <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </form>
                    <div className="mt-6 flex justify-center gap-4 text-gray-400">
                        <span className="text-xs font-medium">Join 200,000+ Couples</span>
                    </div>
                  </>
                ) : (
                  <div className="text-center animate-in fade-in slide-in-from-bottom-8 duration-500">
                    <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-pink-200">
                        <CheckCircle size={32} />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Happy Planning! 🥂</h3>
                    <p className="text-gray-500 mb-8 text-sm">
                      Check <strong>{email}</strong> for your checklist. Download the app for vendor chat:
                    </p>
                    <div className="space-y-3">
                      <button className="w-full bg-black text-white py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-800 transition-colors font-bold shadow-lg">
                        <span>Download on the <br/><span className="text-xs font-normal">App Store</span></span>
                      </button>
                      <button className="w-full bg-pink-50 text-pink-900 border-2 border-pink-100 py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-pink-100 transition-colors font-bold shadow-lg">
                        <span>Get it on <br/><span className="text-xs font-normal">Google Play</span></span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// --- BLOG COMPONENTS ---

const BlogCard = ({ post, onClick }: { post: any; onClick: () => void }) => (
  <div 
    onClick={onClick}
    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-pink-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col h-full"
  >
    <div className="h-48 overflow-hidden relative bg-pink-50">
      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-pink-600 uppercase tracking-wide shadow-sm">
        {post.category}
      </div>
    </div>
    <div className="p-6 flex-1 flex flex-col">
      <h3 className="text-xl font-serif font-bold text-gray-900 mb-3 leading-tight group-hover:text-pink-600 transition-colors">{post.title}</h3>
      <p className="text-gray-500 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
      <div className="mt-auto flex items-center justify-between text-xs text-gray-400 border-t border-pink-100 pt-4">
        <span className="flex items-center gap-1"><User size={12}/> {post.author}</span>
        <span className="flex items-center gap-1"><Calendar size={12}/> {post.date}</span>
      </div>
    </div>
  </div>
);

const BlogPostView = ({ post, onBack, onOpenDownload }: { post: any; onBack: () => void; onOpenDownload: () => void }) => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
    <button onClick={onBack} className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-pink-600 mb-6">
      <ChevronRight className="rotate-180" size={16} /> Back to Blog
    </button>

    <div className="flex flex-col lg:flex-row gap-12">
      {/* Main Article Content */}
      <article className="flex-1">
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">{post.title}</h1>
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-8 pb-8 border-b border-pink-100">
           <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center font-bold text-pink-600 font-serif">WW</div>
              <span>By {post.author}</span>
           </div>
           <span>•</span>
           <span>{post.date}</span>
        </div>

        <img src={post.image} alt={post.title} className="w-full h-[400px] object-cover rounded-3xl mb-10 shadow-lg bg-gray-100" />

        <div className="prose prose-lg text-gray-700 max-w-none">
          <p className="lead text-xl text-gray-900 font-serif font-medium mb-6">
            Your wedding should be a celebration, not a stress test. Our AI Planner analyzes your budget to find the perfect vendors who fit your aesthetic, not just your date.
          </p>
          
          <AdUnit label="In-Article Top" />

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 font-serif">1. The "Venue First" Rule</h2>
          <p className="mb-6">
            50% of your budget goes to Venue + Catering. If you book these two things correctly, the rest of the budget falls into place. Our AI recommends venues that allow BYO alcohol to save thousands.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 font-serif">2. Your Custom Plan</h2>
          <p className="mb-6">
            Based on your budget and guest count, here is the breakdown:
          </p>

          {/* Embedded Product Cards */}
          <div className="grid gap-6 my-8 not-prose">
             {generateMockResults("Blog Context").map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-xl border border-pink-100 shadow-sm flex flex-col md:flex-row gap-6 items-center">
                   <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-pink-100 text-pink-700 text-xs font-bold px-2 py-0.5 rounded">{item.type}</span>
                        <span className="font-bold text-gray-900">{item.cost}</span>
                      </div>
                      <h4 className="font-bold text-lg mb-1 font-serif">{item.title}</h4>
                      <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                      <button className="text-pink-600 font-bold text-sm flex items-center gap-1 hover:underline">
                        View Details <ExternalLink size={14}/>
                      </button>
                   </div>
                </div>
             ))}
          </div>

          <AdUnit label="In-Article Middle" />
        </div>

        {/* Article CTA */}
        <div className="bg-pink-900 text-white rounded-2xl p-8 mt-12 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
           <div className="w-20 h-20 bg-pink-500 rounded-2xl flex items-center justify-center shrink-0">
              <Mail size={32} />
           </div>
           <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-serif font-bold mb-2">Need Vendor Quotes?</h3>
              <p className="text-pink-100 mb-4">Download the app to get 5 custom quotes from local vendors in 24 hours.</p>
              <button 
                onClick={onOpenDownload}
                className="bg-white text-pink-900 px-6 py-3 rounded-full font-bold hover:bg-pink-50 transition-colors inline-flex items-center gap-2"
              >
                Download App <ArrowRight size={18} />
              </button>
           </div>
        </div>
      </article>

      {/* Sidebar */}
      <aside className="w-full lg:w-80 space-y-8 shrink-0">
         <div className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm sticky top-24">
            <h4 className="font-bold text-gray-900 mb-4 font-serif">Trending Styles</h4>
            <div className="space-y-4">
               {[1,2,3].map((_, i) => (
                  <div key={i} className="flex gap-3 group cursor-pointer">
                     <div className="w-16 h-16 bg-gray-100 rounded-lg shrink-0 overflow-hidden">
                        <img src={`https://placehold.co/100x100/fce7f3/be185d?text=Style+${i+1}`} className="w-full h-full object-cover"/>
                     </div>
                     <div>
                        <h5 className="text-sm font-bold text-gray-800 leading-tight group-hover:text-pink-600 transition-colors font-serif">Micro-Weddings are Taking Over</h5>
                        <span className="text-xs text-gray-400">4 min read</span>
                     </div>
                  </div>
               ))}
            </div>
            
            <div className="my-6 border-t border-pink-100 pt-6">
               <AdUnit format="vertical" label="Sidebar Ad" />
            </div>

            <button 
              onClick={onOpenDownload}
              className="w-full bg-pink-500 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-pink-600 transition-colors"
            >
              Get Wedding Whisperer
            </button>
         </div>
      </aside>
    </div>
  </div>
);

// --- MAIN APP COMPONENT ---

export default function Home() {
  const [view, setView] = useState('HOME'); // HOME, SEARCH_RESULTS, BLOG_LIST, BLOG_POST
  const [activePost, setActivePost] = useState<any>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if(!query) return;
    setIsLoading(true);
    setView('SEARCH_RESULTS');
    
    setTimeout(() => {
       setResults(generateMockResults(query));
       setIsLoading(false);
    }, 2000);
  };

  const openBlog = () => setView('BLOG_LIST');
  
  const openPost = (post: any) => {
    setActivePost(post);
    setView('BLOG_POST');
    window.scrollTo(0,0);
  };

  const goHome = () => {
    setView('HOME');
    setQuery('');
    setResults([]);
  };

  return (
    <div className="min-h-screen bg-[#FFF1F2] font-sans text-gray-900 overflow-x-hidden pb-24 selection:bg-pink-200 selection:text-pink-900">
      
      {/* TOP AD BANNER */}
      <div className="bg-pink-600 text-white py-2 text-center text-xs font-bold tracking-widest uppercase">
         Exclusive: Get 20% Off Minted Invitations with code WHISPER20
      </div>

      {/* NAVIGATION */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-pink-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={goHome}>
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg border-2 border-white bg-pink-500">
                 {/* Ensure logo.png is in your public folder */}
                 <img src="/logo.png" alt="Whisperer" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-black text-2xl tracking-tight leading-none text-pink-900">Wedding<span className="text-pink-600">Whisperer</span></span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest group-hover:text-pink-500 transition-colors">AI Event Planner</span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <button onClick={openBlog} className={`text-sm font-bold transition-colors ${view.includes('BLOG') ? 'text-pink-600' : 'text-gray-500 hover:text-pink-600'}`}>
                Inspiration
              </button>
              <button className="text-sm font-bold text-gray-500 hover:text-pink-600 transition-colors">Vendors</button>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-pink-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-pink-700 transition-all shadow-lg hover:shadow-pink-200 hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Smartphone size={16} /> Get App
              </button>
            </div>

            <div className="flex items-center md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
           <div className="md:hidden bg-white border-b border-gray-100 p-4 space-y-4">
              <button onClick={() => {openBlog(); setIsMenuOpen(false)}} className="block w-full text-left font-bold text-gray-600 hover:text-pink-600">Blog</button>
              <button onClick={() => setIsModalOpen(true)} className="block w-full bg-pink-600 text-white py-3 rounded-lg font-bold">Get App</button>
           </div>
        )}
      </nav>

      {/* MAIN CONTENT SWITCHER */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* VIEW: HOME */}
        {view === 'HOME' && (
           <div className="flex flex-col items-center animate-in fade-in duration-700">
              <div className="max-w-5xl w-full text-center py-16 md:py-24 relative">
                 
                 <div className="inline-flex items-center gap-2 bg-white border border-pink-100 shadow-sm rounded-full px-4 py-1.5 mb-8">
                    <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></span>
                    <span className="text-xs font-bold text-pink-800 tracking-wide uppercase">Planning 25,000+ Weddings</span>
                 </div>
                 
                 <h1 className="text-5xl md:text-7xl font-serif font-black text-gray-900 tracking-tight mb-8 leading-[1.1]">
                   Plan Your Big Day <br/>
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-500">Without The Stress.</span>
                 </h1>
                 
                 <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
                    No more spreadsheets. Tell us your budget, guest count, and vibe. We generate a custom <span className="text-pink-600 font-bold">Timeline & Vendor List.</span>
                 </p>
                 
                 {/* Search Box */}
                 <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto group z-10">
                    <div className="absolute -inset-2 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                    <div className="relative flex items-center bg-white rounded-full p-2 shadow-xl border border-gray-100">
                       <div className="pl-4 text-pink-500">
                          <Heart />
                       </div>
                       <input 
                         type="text" 
                         value={query}
                         onChange={(e) => setQuery(e.target.value)}
                         placeholder="e.g. $25k budget, 100 guests, rustic vibe..." 
                         className="w-full px-4 py-4 text-lg font-medium outline-none bg-transparent text-gray-900 placeholder:text-gray-400"
                       />
                       <button type="submit" className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-full font-bold transition-colors shadow-md">
                          Plan It
                       </button>
                    </div>
                 </form>

                 {/* Hero Image */}
                 <div className="mt-20 w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative group">
                    {/* Ensure hero.png is in your public folder */}
                    <img src="/hero.png" alt="Wedding Table" className="w-full object-cover hover:scale-105 transition-transform duration-1000" />
                    
                    {/* Floating HUD Elements */}
                    <div className="absolute bottom-8 right-8 hidden md:block animate-in slide-in-from-right duration-1000">
                        <div className="bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg flex items-center gap-4">
                            <div className="text-pink-600 bg-pink-100 p-3 rounded-full"><Calendar size={24}/></div>
                            <div>
                                <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Timeline</div>
                                <div className="text-xl font-black text-gray-900">On Track</div>
                            </div>
                        </div>
                    </div>
                 </div>
              </div>
              
              <AdUnit label="Home Hero Banner" />

              {/* Latest Blog Posts Section */}
              <div className="w-full mt-24">
                 <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2 font-serif"><Camera className="text-pink-500"/> Real Weddings</h2>
                    <button onClick={openBlog} className="text-pink-600 font-bold hover:underline flex items-center gap-1">
                       View All <ArrowRight size={16} />
                    </button>
                 </div>
                 <div className="grid md:grid-cols-3 gap-8">
                    {MOCK_BLOG_POSTS.map(post => (
                       <BlogCard key={post.id} post={post} onClick={() => openPost(post)} />
                    ))}
                 </div>
              </div>
           </div>
        )}

        {/* VIEW: SEARCH RESULTS */}
        {view === 'SEARCH_RESULTS' && (
           <div className="min-h-[60vh]">
              {isLoading ? (
                 <div className="flex flex-col items-center justify-center py-20">
                    <div className="relative">
                        <div className="w-20 h-20 rounded-full border-4 border-gray-100 border-t-pink-500 animate-spin"></div>
                        <Heart className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-pink-500" size={24} />
                    </div>
                    <h3 className="text-xl font-bold mt-6 text-gray-900 animate-pulse font-serif">Building Your Dream...</h3>
                    <p className="text-gray-500 text-sm">Checking Venue Availability</p>
                 </div>
              ) : (
                 <div className="animate-in fade-in slide-in-from-bottom-8">
                    <div className="flex items-center justify-between mb-8">
                       <h2 className="text-2xl font-black text-gray-900 font-serif">Plan for: "{query}"</h2>
                       <button onClick={goHome} className="text-gray-500 font-bold hover:text-pink-600">New Plan</button>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 mb-12">
                       {results.map((item, i) => (
                          <div key={i} className="bg-white rounded-3xl p-1 border border-pink-100 hover:shadow-xl transition-shadow group h-full flex flex-col">
                             <div className="bg-white rounded-[20px] p-6 h-full flex flex-col relative overflow-hidden">
                                 <div className="flex items-center justify-between mb-6">
                                     <div className={`text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide ${
                                         item.type === 'THE VENUE' ? 'bg-purple-100 text-purple-600' : 
                                         item.type === 'THE ATTIRE' ? 'bg-pink-100 text-pink-600' : 
                                         'bg-orange-100 text-orange-600'
                                     }`}>
                                         {item.type}
                                     </div>
                                     <div className="flex items-center gap-1 text-gray-400 font-bold text-sm">Score: {item.score}</div>
                                 </div>

                                 <h3 className="font-bold text-xl text-gray-900 mb-2 leading-tight font-serif">{item.title}</h3>
                                 <p className="text-gray-600 text-sm mb-6 leading-relaxed flex-1">{item.description}</p>
                                 
                                 <div className="bg-gray-50 rounded-xl p-4 mb-6 flex justify-between items-center">
                                     <div>
                                         <div className="text-[10px] font-bold text-gray-400 uppercase">Est. Cost</div>
                                         <div className="text-lg font-black text-gray-900">{item.cost}</div>
                                     </div>
                                     <div className="text-right">
                                         <div className="text-[10px] font-bold text-gray-400 uppercase">Vibe</div>
                                         <div className="text-lg font-black text-pink-600">{item.vibe}</div>
                                     </div>
                                 </div>

                                 <button className="w-full bg-pink-600 text-white py-3 rounded-xl font-bold hover:bg-pink-700 transition-colors shadow-lg shadow-pink-200">
                                     See Options
                                 </button>
                             </div>
                          </div>
                       ))}
                    </div>
                    <AdUnit label="Search Results Bottom" />
                 </div>
              )}
           </div>
        )}

        {/* VIEW: BLOG LIST */}
        {view === 'BLOG_LIST' && (
           <div className="animate-in fade-in">
              <div className="text-center py-16">
                 <h1 className="text-4xl font-black text-gray-900 mb-4 font-serif">Bridal Magazine</h1>
                 <p className="text-xl text-gray-500 max-w-2xl mx-auto">Tips, tricks, and budget hacks for the modern couple.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                 {[...MOCK_BLOG_POSTS, ...MOCK_BLOG_POSTS].map((post, i) => (
                    <BlogCard key={i} post={post} onClick={() => openPost(post)} />
                 ))}
              </div>
              <div className="mt-16 text-center">
                 <button className="bg-white border-2 border-gray-200 text-gray-900 px-8 py-3 rounded-full font-bold hover:border-pink-600 hover:text-pink-600 transition-colors">
                    Load More Articles
                 </button>
              </div>
           </div>
        )}

        {/* VIEW: BLOG POST */}
        {view === 'BLOG_POST' && activePost && (
           <BlogPostView 
             post={activePost} 
             onBack={openBlog} 
             onOpenDownload={() => setIsModalOpen(true)} 
           />
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-pink-100 pt-16 pb-32 mt-20">
         <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center">
            <div className="flex items-center gap-2 mb-6">
               <div className="w-8 h-8 rounded bg-pink-500"></div>
               <span className="font-black text-xl text-pink-900 font-serif">WeddingWhisperer</span>
            </div>
            <div className="flex gap-8 mb-8 text-sm font-bold text-gray-500">
               <button onClick={openBlog} className="hover:text-pink-600">Registry</button>
               <button className="hover:text-pink-600">Invites</button>
               <button onClick={() => setIsModalOpen(true)} className="hover:text-pink-600">App</button>
            </div>
            <p className="text-gray-400 text-sm">© 2025 Wedding Whisperer AI. Stress-Free Planning.</p>
         </div>
      </footer>

      {/* STICKY FOOTER AD */}
      <AdUnit format="sticky" />

      {/* LEAD MAGNET MODAL */}
      <DownloadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

    </div>
  );
}