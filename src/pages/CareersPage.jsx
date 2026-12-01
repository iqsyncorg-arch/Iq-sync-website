import React, { useState } from 'react';
import { 
  Briefcase, MapPin, Clock, Sparkles, 
  CheckCircle2, ChevronRight, X 
} from 'lucide-react';
import skyCloudsBg from '../assets/sky-clouds-bg.png';

const departments = [
  'All',
  'Engineering',
  'AI & Automation',
  'Product & Design',
  'Growth & Operations'
];

const jobs = [];

const generalApplicationRole = {
  id: 'general-talent-pool',
  department: 'General Application',
  title: 'Future Opportunities (Talent Pool)',
  location: 'Coimbatore / Remote',
  description: 'Share your resume and portfolio with us. When a role matching your skills opens up, our team will get in touch.'
};

export default function CareersPage() {
  const [selectedDept, setSelectedDept] = useState('All');
  const [activeJobModal, setActiveJobModal] = useState(null);
  const [applySuccess, setApplySuccess] = useState(false);
  const [applicant, setApplicant] = useState({
    name: '',
    email: '',
    phone: '',
    portfolio: '',
    note: ''
  });

  const filteredJobs = jobs.filter(j => 
    selectedDept === 'All' || j.department === selectedDept
  );

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (applicant.name && applicant.email) {
      setApplySuccess(true);
      setTimeout(() => {
        setApplySuccess(false);
        setActiveJobModal(null);
        setApplicant({ name: '', email: '', phone: '', portfolio: '', note: '' });
      }, 3000);
    }
  };

  return (
    <main className="min-h-screen bg-[#06070B] text-white pt-28 pb-20 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        <img
          src={skyCloudsBg}
          alt="Background Clouds"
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
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto pt-6 pb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-bold tracking-wide uppercase mb-5">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Careers at IQ Sync</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-5">
            Build the Future of{' '}
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 bg-clip-text text-transparent">
              Intelligent Digital Products
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            We bring together developers, AI builders, and designers passionate about turning ambitious ideas into scalable web, mobile, and automation solutions.
          </p>

          <div className="flex items-center justify-center">
            <a
              href="#open-roles"
              className="bg-[#D4FF38] hover:bg-[#C2F028] text-slate-950 font-extrabold text-xs uppercase tracking-widest px-8 py-4 rounded-xl flex items-center gap-2 shadow-xl transition-all duration-200 hover:scale-105"
            >
              <span>Check Opportunities</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* Open Roles Section */}
        <section id="open-roles" className="py-12 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-2">
                Opportunities
              </h2>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
                Open Positions ({filteredJobs.length})
              </h3>
            </div>

            {jobs.length > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {departments.map((dept) => (
                  <button
                    key={dept}
                    onClick={() => setSelectedDept(dept)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                      selectedDept === dept
                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                        : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Job List or Empty State */}
          {filteredJobs.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-10 sm:p-16 text-center max-w-3xl mx-auto shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mx-auto mb-6">
                <Briefcase className="w-7 h-7" />
              </div>

              <h4 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                No Open Positions as of Now
              </h4>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-8">
                We don't have any active openings right now, as all roles on our team are currently filled. However, we're always happy to connect with talented builders — feel free to drop your profile for future opportunities.
              </p>

              <button
                onClick={() => setActiveJobModal(generalApplicationRole)}
                className="px-7 py-3.5 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-200 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Join Talent Pool</span>
                <ChevronRight className="w-4 h-4 text-[#D4FF38]" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-purple-500/40 hover:bg-white/[0.06] transition-all duration-300 shadow-xl group"
                >
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 text-purple-300 font-semibold">
                        {job.department}
                      </span>
                      <span className="text-slate-400">• {job.team}</span>
                      <span className="text-slate-400">• {job.type}</span>
                    </div>

                    <h4 className="text-xl font-bold text-white group-hover:text-purple-200 transition-colors">
                      {job.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-purple-400" /> {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-blue-400" /> {job.experience}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      onClick={() => setActiveJobModal(job)}
                      className="w-full md:w-auto px-6 py-3 bg-[#D4FF38] hover:bg-[#C2F028] text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-1.5"
                    >
                      <span>Apply Now</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Job / Talent Pool Application Modal */}
      {activeJobModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveJobModal(null)}
        >
          <div 
            className="relative w-full max-w-2xl max-h-[90vh] bg-[#0E1017] border border-white/15 rounded-3xl p-6 sm:p-10 overflow-y-auto shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveJobModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {applySuccess ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-white">Profile Received!</h3>
                <p className="text-slate-300 text-sm max-w-md mx-auto">
                  Thank you for sharing your details with IQ Sync. We've saved your profile and will reach out when a matching role opens up.
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-purple-400 uppercase tracking-wider mb-2">
                  <span>{activeJobModal.department}</span> • <span>{activeJobModal.location}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                  {activeJobModal.title}
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm mb-6">
                  {activeJobModal.description}
                </p>

                {activeJobModal.requirements?.length > 0 && (
                  <div className="mb-6 p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Key Requirements:</h4>
                    <ul className="text-xs text-slate-300 space-y-1 list-disc pl-4">
                      {activeJobModal.requirements.map((req, idx) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={applicant.name}
                        onChange={(e) => setApplicant({ ...applicant, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={applicant.email}
                        onChange={(e) => setApplicant({ ...applicant, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        value={applicant.phone}
                        onChange={(e) => setApplicant({ ...applicant, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">LinkedIn / GitHub / Portfolio *</label>
                      <input
                        type="url"
                        required
                        value={applicant.portfolio}
                        onChange={(e) => setApplicant({ ...applicant, portfolio: e.target.value })}
                        placeholder="https://github.com/username"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Area of Interest / Note (Optional)</label>
                    <textarea
                      rows={3}
                      value={applicant.note}
                      onChange={(e) => setApplicant({ ...applicant, note: e.target.value })}
                      placeholder="Tell us about your skills, preferred role, and projects you've built..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveJobModal(null)}
                      className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-xs uppercase tracking-wider transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-7 py-2.5 rounded-xl bg-[#D4FF38] hover:bg-[#C2F028] text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-all duration-200 hover:scale-105 shadow-lg"
                    >
                      Submit Profile
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
