import React, { useState } from 'react';
import { 
  Search, Calendar, Clock, ArrowRight, User, Tag, 
  Sparkles, ChevronRight, X, CheckCircle2 
} from 'lucide-react';
import skyCloudsBg from '../assets/sky-clouds-bg.png';
import aiAutomationImg from '../assets/ai-automation.png';
import heroPrismImg from '../assets/hero-prism.png';
import cardPersonImg from '../assets/card-person.png';
import crmErpImg from '../assets/crm-erp.png';
import cybersecurityImg from '../assets/cybersecurity.png';
import webMobileDevImg from '../assets/web-mobile-dev.png';

const categories = [
  'All',
  'Engineering',
  'Artificial Intelligence',
  'Product Updates',
  'Developer Velocity'
];

const featuredPost = {
  id: 'featured-1',
  category: 'Engineering',
  title: 'How We Built Real-Time Multi-Repo Context Synchronization for Distributed Teams',
  summary: 'A deep architectural dive into the differential AST analysis, vector graph indexing, and sub-second cache synchronization that powers IQ Sync across enterprise codebases.',
  readTime: '8 min read',
  date: 'October 12, 2026',
  author: {
    name: 'Dr. Elena Vance',
    role: 'Principal Systems Architect',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  },
  image: heroPrismImg,
  tags: ['Architecture', 'Distributed Systems', 'AST Engine'],
  content: `
    Modern enterprise engineering organizations don't write monolithic software anymore. Codebases are fractured into tens or hundreds of modular microservices, decoupled libraries, and shared schemas. 
    
    When an AI assistant attempts to generate or refactor code without unified multi-repository context, hallucinations skyrocket and pull requests break downstream pipelines.

    At IQ Sync, we designed an event-driven synchronization plane called HyperSync. Instead of naive file polling, HyperSync creates an incremental Abstract Syntax Tree (AST) delta engine that maps inter-repository dependencies into a graph database in memory.

    ### Key Breakthroughs in HyperSync:
    1. **Differential AST Parsing**: We parse and index only the tokens modified in active Git branches, cutting RAM footprint by 84%.
    2. **Context-Aware Embeddings**: Vectorizing structural call graphs rather than raw character streams enables 99.4% precision in code completions.
    3. **Sub-40ms P2P Edge Sync**: Developer IDE changes propagate to workspace teammates in real-time without saturating server bandwidth.

    The result is an agentic copilot that understands your entire organization's software footprint as if it were a single, harmonious codebase.
  `
};

const posts = [
  {
    id: 'post-1',
    category: 'Artificial Intelligence',
    title: 'Supercharging Developer Flow State with Agentic Workspace Automation',
    summary: 'How predictive task execution and background linting eliminates 4 hours of weekly cognitive fatigue for software engineers.',
    readTime: '6 min read',
    date: 'October 8, 2026',
    author: {
      name: 'Marcus Reed',
      role: 'Staff AI Engineer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    image: aiAutomationImg,
    tags: ['Agents', 'Productivity', 'Workflow'],
    content: `
      Context switching is the silent killer of engineering velocity. Every time a developer leaves their editor to run a terminal build, review a schema migration, or check staging logs, their mental flow state takes up to 23 minutes to fully recover.
      
      We introduced proactive agentic executors that anticipate next moves—generating unit tests in parallel, validating environment keys, and running automated sanity checks in background sandboxes before you even submit your commit.
    `
  },
  {
    id: 'post-2',
    category: 'Product Updates',
    title: 'The Architecture of Carely AI: Clinical Intelligence at 40ms Latency',
    summary: 'A look under the hood at how our HIPAA-compliant medical intelligence engine processes clinical notes in real time.',
    readTime: '7 min read',
    date: 'October 2, 2026',
    author: {
      name: 'Sarah Jenkins',
      role: 'Head of HealthTech Solutions',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
    },
    image: cardPersonImg,
    tags: ['Healthcare', 'Carely AI', 'HIPAA'],
    content: `
      In clinical settings, every millisecond counts. Carely AI provides real-time diagnostic triage suggestions, pharmacology interaction checks, and transcription intelligence. 
      
      By deploying quantization algorithms directly to on-premise hospital edge devices, we guarantee both zero external data leakage and sub-50ms inference times.
    `
  },
  {
    id: 'post-3',
    category: 'Developer Velocity',
    title: 'Why Monorepos Need Graph-Based Context Engines in 2026',
    summary: 'Traditional regex and lexical code searches fall flat when repos surpass millions of lines. Here is why graph topology is the future.',
    readTime: '5 min read',
    date: 'September 28, 2026',
    author: {
      name: 'Alex Chen',
      role: 'Core Infrastructure Lead',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    },
    image: webMobileDevImg,
    tags: ['Monorepo', 'Graph Engine', 'DevOps'],
    content: `
      Lexical search engines like grep were designed in the 1970s for flat text files. When modern web architectures compose thousands of dynamic types, symbol resolution requires understanding relationship hierarchies.
      
      IQ Sync constructs a persistent semantic node graph of types, functions, and interfaces across all branch workspaces.
    `
  },
  {
    id: 'post-4',
    category: 'Product Updates',
    title: 'Automating Edu CRM Pipelines: From Admissions to Auto-Certification',
    summary: 'Examining how higher education institutes reduce operational overhead by 70% using intelligent administrative workflows.',
    readTime: '4 min read',
    date: 'September 20, 2026',
    author: {
      name: 'Priyah Sharma',
      role: 'Product Manager, EduTech',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80'
    },
    image: crmErpImg,
    tags: ['EduTech', 'Automation', 'CRM & ERP'],
    content: `
      Universities and vocational academies struggle with disconnected tools: one system for inquiries, another for LMS, and spreadsheets for attendance.
      
      Our Edu CRM & ERP platform unifies admissions, biometric/mobile attendance, fee schedules, and cryptographic certificate issuance under one streamlined interface.
    `
  },
  {
    id: 'post-5',
    category: 'Engineering',
    title: 'Zero-Trust Security for Enterprise AI Workspaces',
    summary: 'How end-to-end token encryption and air-gapped models allow Fortune 500 banks to safely deploy AI programming assistants.',
    readTime: '9 min read',
    date: 'September 14, 2026',
    author: {
      name: 'David Sterling',
      role: 'Chief Security Officer',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'
    },
    image: cybersecurityImg,
    tags: ['Security', 'Zero-Trust', 'Enterprise'],
    content: `
      Enterprises cannot compromise on proprietary intellectual property. We detail IQ Sync's zero-knowledge tenancy architecture, granular role-based access control (RBAC), and SOC2 Type II audit logging.
    `
  },
  {
    id: 'post-6',
    category: 'Artificial Intelligence',
    title: 'The Next Evolution: Multi-Cursor Autonomous Co-Editing',
    summary: 'What happens when an AI assistant doesn’t just suggest snippets in chat, but actively pairs with you inside the editor buffer.',
    readTime: '6 min read',
    date: 'September 5, 2026',
    author: {
      name: 'Maya Lin',
      role: 'Principal Research Scientist',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    },
    image: heroPrismImg,
    tags: ['Future of AI', 'Pair Programming', 'UX'],
    content: `
      We explore the UX paradigm shift from prompt-and-paste chatbots to fluid multiplayer co-authoring where human engineers and AI models edit side-by-side with zero collision conflicts.
    `
  }
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalPost, setActiveModalPost] = useState(null);
  const [subscribed, setSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setEmailInput('');
    }
  };

  return (
    <main className="min-h-screen bg-[#06070B] text-white pt-28 pb-20 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        <img
          src={skyCloudsBg}
          alt="Sky and Clouds Background"
          className="w-full h-[600px] object-cover object-bottom opacity-30 pointer-events-none"
        />
        <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-[#7C3AED]/20 via-[#06070B]/80 to-[#06070B]" />
        <div 
          className="absolute inset-0 opacity-[0.07]" 
          style={{ 
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', 
            backgroundSize: '24px 24px' 
          }} 
        />
      </div>

      <div className="container relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header Hero */}
        <section className="text-center max-w-3xl mx-auto pt-6 pb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-bold tracking-wide uppercase mb-5">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>The IQ Sync Journal</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-5">
            Engineering Insights & <br />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 bg-clip-text text-transparent">
              Artificial Intelligence
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Deep technical essays, system architecture breakdowns, and product updates from the team powering next-generation agentic developer environments.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-lg mx-auto relative">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                placeholder="Search articles, topics, or system tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/[0.05] border border-white/10 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-purple-500/60 focus:bg-white/[0.08] transition-all backdrop-blur-md shadow-lg"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-slate-400 hover:text-white p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Featured Article Card */}
        {selectedCategory === 'All' && !searchQuery && (
          <section className="mb-16">
            <div 
              onClick={() => setActiveModalPost(featuredPost)}
              className="group cursor-pointer rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 sm:p-8 hover:border-purple-500/40 hover:bg-white/[0.06] transition-all duration-300 shadow-2xl relative overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 font-bold uppercase tracking-wider">
                      Featured Essay
                    </span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {featuredPost.readTime}
                    </span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {featuredPost.date}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight group-hover:text-purple-200 transition-colors">
                    {featuredPost.title}
                  </h2>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {featuredPost.summary}
                  </p>

                  <div className="pt-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={featuredPost.author.avatar}
                        alt={featuredPost.author.name}
                        className="w-10 h-10 rounded-full object-cover border border-purple-500/30"
                      />
                      <div>
                        <div className="text-sm font-bold text-white">{featuredPost.author.name}</div>
                        <div className="text-xs text-slate-400">{featuredPost.author.role}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D4FF38] group-hover:translate-x-1 transition-transform">
                      <span>Read Story</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 h-64 sm:h-80 rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02]">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                  : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        <section className="mb-20">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20 rounded-2xl border border-white/10 bg-white/[0.02]">
              <Search className="w-10 h-10 text-slate-500 mx-auto mb-3 opacity-50" />
              <h3 className="text-lg font-bold text-white mb-1">No articles found</h3>
              <p className="text-sm text-slate-400">
                Try searching for different keywords or reset your category filter.
              </p>
              <button
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="mt-4 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-all"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => setActiveModalPost(post)}
                  className="group cursor-pointer rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-5 flex flex-col justify-between hover:border-purple-500/40 hover:bg-white/[0.06] transition-all duration-300 shadow-xl"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="w-full h-44 rounded-xl overflow-hidden mb-5 border border-white/10 bg-white/[0.02]">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Metadata Header */}
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2.5">
                      <span className="text-purple-400 font-semibold">{post.category}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {post.readTime}
                      </span>
                    </div>

                    {/* Title & Excerpt */}
                    <h3 className="text-lg font-bold text-white mb-2 leading-snug group-hover:text-purple-200 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3 mb-4">
                      {post.summary}
                    </p>
                  </div>

                  {/* Author Footer */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="w-7 h-7 rounded-full object-cover border border-purple-500/20"
                      />
                      <span className="text-xs font-medium text-slate-200">{post.author.name}</span>
                    </div>

                    <div className="text-[#D4FF38] group-hover:translate-x-1 transition-transform">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Newsletter Subscription Card */}
        <section className="rounded-3xl border border-white/10 bg-gradient-to-r from-purple-900/30 via-indigo-950/40 to-slate-900/40 backdrop-blur-xl p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-2xl relative">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Stay Synchronized with Next-Gen Engineering
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-8">
            Get curated architectural breakdowns, product releases, and engineering deep-dives straight to your inbox twice a month. Zero spam, ever.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="Enter your engineering email..."
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-purple-400 transition-all"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 bg-[#D4FF38] hover:bg-[#C2F028] text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all duration-200 hover:scale-105 whitespace-nowrap shadow-lg"
            >
              Subscribe
            </button>
          </form>

          {subscribed && (
            <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full animate-in fade-in">
              <CheckCircle2 className="w-4 h-4" />
              <span>You're subscribed! Check your inbox for the welcome issue.</span>
            </div>
          )}
        </section>
      </div>

      {/* Article Reader Modal */}
      {activeModalPost && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveModalPost(null)}
        >
          <div 
            className="relative w-full max-w-3xl max-h-[90vh] bg-[#0E1017] border border-white/15 rounded-3xl p-6 sm:p-10 overflow-y-auto shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalPost(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
              aria-label="Close reader"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
              <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 font-bold uppercase tracking-wider">
                {activeModalPost.category}
              </span>
              <span className="text-slate-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {activeModalPost.readTime}
              </span>
              <span className="text-slate-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {activeModalPost.date}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6 leading-tight">
              {activeModalPost.title}
            </h2>

            {/* Author details */}
            <div className="flex items-center gap-3 pb-6 mb-6 border-b border-white/10">
              <img
                src={activeModalPost.author.avatar}
                alt={activeModalPost.author.name}
                className="w-12 h-12 rounded-full object-cover border border-purple-500/30"
              />
              <div>
                <div className="text-sm font-bold text-white">{activeModalPost.author.name}</div>
                <div className="text-xs text-slate-400">{activeModalPost.author.role} • IQ Sync Research</div>
              </div>
            </div>

            {/* Hero Cover */}
            <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden mb-8 border border-white/10">
              <img
                src={activeModalPost.image}
                alt={activeModalPost.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Body Content */}
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p className="text-base sm:text-lg font-medium text-slate-200">
                {activeModalPost.summary}
              </p>
              <div className="whitespace-pre-line">
                {activeModalPost.content}
              </div>
            </div>

            {/* Tags & Action */}
            <div className="pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {activeModalPost.tags?.map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-400">
                    #{t}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setActiveModalPost(null)}
                className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider transition-all"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
