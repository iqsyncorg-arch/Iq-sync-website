import React, { useState } from 'react';
import { 
  ArrowRight, Shield, Award, Users, BookOpen, 
  Calendar, CheckCircle, CreditCard, ChevronRight,
  TrendingUp, Layers, Check, Database, MapPin
} from 'lucide-react';
import skyCloudsBg from '../assets/sky-clouds-bg.png';

const modules = {
  academic: [
    {
      title: 'Admissions & Enrollment',
      desc: 'Seamless student onboarding, profile tracking, and automated registration workflows.',
      icon: <Users className="w-5 h-5 text-purple-400" />
    },
    {
      title: 'Learning Management (LMS)',
      desc: 'Integrated e-learning portal for sharing resources, assignments, exams, and auto-graded quizzes.',
      icon: <BookOpen className="w-5 h-5 text-blue-400" />
    },
    {
      title: 'Courses & Curriculum',
      desc: 'Syllabus builder, course catalog management, and scheduling for multiple programs.',
      icon: <Layers className="w-5 h-5 text-emerald-400" />
    },
    {
      title: 'Automated Attendance',
      desc: 'Interactive attendance registers for students and staff with custom notification triggers.',
      icon: <Calendar className="w-5 h-5 text-indigo-400" />
    },
    {
      title: 'Auto-Certification',
      desc: 'Generate, verify, and email professional, secure certificates upon course completion.',
      icon: <Award className="w-5 h-5 text-pink-400" />
    }
  ],
  crm: [
    {
      title: 'CRM & Pipeline',
      desc: 'Track student inquiries, leads, BDE pipelines, and sales targets in a centralized Kanban board.',
      icon: <TrendingUp className="w-5 h-5 text-purple-400" />
    },
    {
      title: 'Inquiry Follow-ups',
      desc: 'Automated reminder system, call log notes, and status pipelines to boost conversion rate.',
      icon: <CheckCircle className="w-5 h-5 text-blue-400" />
    },
    {
      title: 'Outreach Campaigns',
      desc: 'Run multi-channel SMS and Email outreach campaigns with rich template analytics.',
      icon: <Layers className="w-5 h-5 text-emerald-400" />
    },
    {
      title: 'Placements & Job Board',
      desc: 'Connect students to recruiters, schedule interviews, and track placement statistics.',
      icon: <Users className="w-5 h-5 text-indigo-400" />
    }
  ],
  finance: [
    {
      title: 'Fees & Invoicing',
      desc: 'Flexible installments, automatic receipt generation, and safe payment gateway integrations.',
      icon: <CreditCard className="w-5 h-5 text-purple-400" />
    },
    {
      title: 'HR & Payroll Systems',
      desc: 'Salary structure setup, expense reporting, leave trackers, and automated payslip generation.',
      icon: <Database className="w-5 h-5 text-blue-400" />
    },
    {
      title: 'Multi-Center Branches',
      desc: 'Monitor regional operations, allocate budgets, and switch locations seamlessly.',
      icon: <MapPin className="w-5 h-5 text-emerald-400" />
    },
    {
      title: 'Tasks & Admin Kanban',
      desc: 'Assign duties, check statuses, and manage operational lists across all departments.',
      icon: <Check className="w-5 h-5 text-indigo-400" />
    }
  ]
};

export default function EduCrmErpPage() {
  const [activeTab, setActiveTab] = useState('academic');

  return (
    <main className="min-h-screen bg-[#06070B] text-white pt-28 pb-20 relative overflow-hidden">
      {/* Background Decorative Elements & Grids */}
      <div className="absolute inset-0 z-0">
        <img
          src={skyCloudsBg}
          alt="Sky and Clouds Background"
          className="w-full h-[650px] object-cover object-bottom opacity-40"
        />
        <div className="absolute top-0 left-0 w-full h-[650px] bg-gradient-to-b from-[#7C3AED]/20 via-transparent to-[#06070B]" />
        <div 
          className="absolute inset-0 opacity-[0.08]" 
          style={{ 
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', 
            backgroundSize: '24px 24px' 
          }} 
        />
      </div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* Hero Section */}
      <section className="container relative z-10 text-center max-w-5xl mx-auto py-12 px-4 sm:px-6">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
          The Operating System for <br />
          <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 bg-clip-text text-transparent">
            Modern Educational Institutions
          </span>
        </h1>

        <p className="text-slate-300 text-base sm:text-xl max-w-3xl mx-auto leading-relaxed mb-10">
          Transform academic workflows, streamline multi-center admissions, manage automated billing, and power recruiter placements. All inside one unified platform.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-20">
          <a
            href="/login"
            className="bg-[#D4FF38] hover:bg-[#C2F028] text-slate-950 font-extrabold text-xs uppercase tracking-widest px-8 py-4 rounded-xl flex items-center gap-2.5 shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <span>Launch Dashboard</span>
            <div className="w-5 h-5 rounded-full bg-slate-950 text-white flex items-center justify-center">
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </a>
          <a
            href="#features"
            className="bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl border border-white/10 transition-all duration-200 shadow-lg"
          >
            Explore Features
          </a>
        </div>
      </section>

      {/* Feature Navigation Tabs Section */}
      <section id="features" className="py-20 relative z-10 border-t border-white/5">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-3">
              Comprehensive Modules
            </h2>
            <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
              Everything to manage academic lifecycles.
            </h3>
            <p className="text-slate-300 text-sm sm:text-base">
              Say goodbye to fragmented tools. edu-crm-erp brings administration, student success, CRM, learning pipelines, and financials under a single secure umbrella.
            </p>
          </div>

          {/* Tabs header */}
          <div className="flex justify-center border-b border-white/10 mb-12">
            <div className="flex gap-8">
              {[
                { id: 'academic', label: 'Academic & LMS' },
                { id: 'crm', label: 'CRM & Lead Success' },
                { id: 'finance', label: 'Finance & Administration' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-4 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
                    activeTab === tab.id
                      ? 'border-[#D4FF38] text-white'
                      : 'border-transparent text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content Display */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modules[activeTab].map((module, index) => (
              <div 
                key={index}
                className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-6 flex gap-4 hover:border-purple-500/40 hover:bg-white/[0.07] transition-all duration-300 shadow-xl group"
              >
                <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20 shrink-0 h-fit group-hover:bg-purple-500/20 transition-colors">
                  {module.icon}
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-white group-hover:text-purple-200 transition-colors">
                    {module.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {module.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security and Trust section */}
      <section className="py-16 relative z-10 bg-[#0A0B12]/80 border-t border-b border-white/5">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start gap-3">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Shield className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white">SOC2 & ISO Compliant</h4>
              <p className="text-xs text-slate-300">Rest assured that student directories, details, and financials are guarded under strict encryption standards.</p>
            </div>
            <div className="flex flex-col items-center md:items-start gap-3">
              <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white">Multi-Role Access Control</h4>
              <p className="text-xs text-slate-300">Define modular permissions for administrative agents, teachers, student profiles, and placement heads.</p>
            </div>
            <div className="flex flex-col items-center md:items-start gap-3">
              <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                <Layers className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white">Robust REST API Integrations</h4>
              <p className="text-xs text-slate-300">Connect to regional lead capture channels, payment systems, and SMS service aggregators seamlessly.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
