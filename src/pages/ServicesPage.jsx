import React from 'react';
import { ArrowUpRight, Plus, Star } from 'lucide-react';
import aiAutomationImg from '../assets/ai-automation.png';
import cardPersonImg from '../assets/card-person.png';
import skyCloudsBg from '../assets/sky-clouds-bg.png';
import aiChatbotsImg from '../assets/ai-chatbots.png';

const services = [
  {
    title: 'Web & Mobile App Development',
    description:
      'Scalable, high-performance software tailored to your business needs. We ensure security, efficiency, and a seamless user experience.',
    image: 'https://res.cloudinary.com/dq6gr5zjc/image/upload/v1784639051/5536a742-a1fb-477a-91e9-6ad1ce706459_a2ynj5.png',
  },
  {
    title: 'AI Automation Solutions',
    description:
      'Automate workflows, streamline operations, and grow your business with intelligent AI-powered solutions.',
    image: aiAutomationImg,
  },
  {
    title: 'CRM & ERP Solutions',
    description:
      'Manage customers, sales, operations, and business processes through powerful, customized platforms.',
    image: 'https://res.cloudinary.com/dq6gr5zjc/image/upload/v1784639920/163abaa7-763d-4ce5-9fc5-6965cbd84c5a_wapkbt.png',
  },
  {
    title: 'Digital Marketing',
    description:
      'Data-driven marketing strategies, SEO optimization, and targeted campaigns to scale your brand presence and maximize ROI.',
    image: 'https://res.cloudinary.com/dq6gr5zjc/image/upload/v1784645119/Screenshot_2026-07-21_at_8.14.57_PM_nuaser.png',
  },
  {
    title: 'AI Chatbots & Virtual Assistants',
    description:
      'Deploy AI-powered chatbots for customer support, lead qualification, appointment booking, and internal operations.',
    image: aiChatbotsImg,
  },
  {
    title: 'Business Process Automation',
    description:
      'Automate approvals, invoices, HR workflows, document management, notifications, and repetitive business operations.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Cloud & DevOps Solutions',
    description:
      'Deploy, manage, and optimize applications with secure cloud infrastructure, CI/CD pipelines, backups, and monitoring.',
    image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'UI/UX Design',
    description:
      'Create intuitive, modern interfaces focused on user experience, accessibility, and conversion.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#06070B] text-white">
      {/* ========================================================================= */}
      {/* 1. HERO OPENING SECTION WITH VIBRANT SKY BACKDROP & 3D ARC CAROUSEL */}
      {/* ========================================================================= */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 overflow-hidden min-h-[90vh] flex flex-col justify-between">
        
        {/* Background Sky Image & Gradient Overlays */}
        <div className="absolute inset-0 z-0">
          <img
            src={skyCloudsBg}
            alt="Sky and Clouds Background"
            className="w-full h-full object-cover object-bottom"
          />
          {/* Subtle top/bottom color blending overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1875D2]/40 via-transparent to-[#06070B]" />
        </div>

        {/* Top Header Text & Action Buttons */}
        <div className="container relative z-10 text-center max-w-4xl mx-auto pt-6">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6 drop-shadow-md">
            Building the future with <br className="hidden sm:inline" />
            AI and strategy
          </h1>

          <p className="text-white/90 text-base sm:text-xl font-medium max-w-2xl mx-auto leading-relaxed mb-8 drop-shadow-sm">
            We help organizations unlock growth and efficiency through data-driven consulting and intelligent automation.
          </p>

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-4 mb-12">
            {/* View Demo Button */}
            <a
              href="#demo"
              className="bg-slate-900/50 hover:bg-slate-900/80 backdrop-blur-md text-white font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-full border border-white/20 transition-all duration-200 shadow-lg"
            >
              VIEW DEMO
            </a>

            {/* Get Started Button */}
            <a
              href="/login"
              className="bg-[#D4FF38] hover:bg-[#C2F028] text-slate-950 font-extrabold text-xs uppercase tracking-widest px-6 py-3 rounded-full flex items-center gap-2.5 shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <span>GET STARTED</span>
              <div className="w-6 h-6 rounded-full bg-slate-950 text-white flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </a>
          </div>
        </div>

        {/* 3D Arc Floating Cards Carousel Container */}
        <div className="relative z-10 w-full overflow-x-auto no-scrollbar py-6 my-4">
          <div className="flex items-center justify-center min-w-max gap-3 sm:gap-4 px-8 mx-auto perspective-[1200px]">
            
            {/* Card 1: Intelligence in Every Decision (Far Left) */}
            <div className="w-48 h-60 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex flex-col justify-between transform rotate-y-[24deg] -translate-z-[60px] translate-y-[24px] scale-[0.88] hover:scale-100 hover:rotate-0 transition-all duration-300 cursor-pointer">
              <div className="text-[10px] font-bold text-slate-800 leading-tight">
                Intelligence in Every Decision
              </div>
              <div className="space-y-2 my-auto">
                <div className="h-2 w-full bg-blue-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-[65%]" />
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-400 w-[40%]" />
                </div>
                <div className="h-2 w-full bg-purple-100 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 w-[85%]" />
                </div>
              </div>
            </div>

            {/* Card 2: Metrics & Transactions (Inner Left) */}
            <div className="w-52 h-64 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex flex-col justify-between transform rotate-y-[15deg] -translate-z-[30px] translate-y-[12px] scale-[0.93] hover:scale-100 hover:rotate-0 transition-all duration-300 cursor-pointer">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-900">$4,900 / $12,600</span>
              </div>
              <div className="space-y-2 text-[10px]">
                <div className="flex justify-between items-center p-1.5 rounded bg-slate-50">
                  <span className="text-slate-600">Processed</span>
                  <span className="font-bold text-slate-900">$100</span>
                </div>
                <div className="flex justify-between items-center p-1.5 rounded bg-slate-50">
                  <span className="text-slate-600">Processed</span>
                  <span className="font-bold text-slate-900">$50</span>
                </div>
                <div className="flex justify-between items-center p-1.5 rounded bg-slate-50">
                  <span className="text-slate-600">Processed</span>
                  <span className="font-bold text-slate-900">$20</span>
                </div>
              </div>
            </div>

            {/* Card 3: Team Portrait Photo */}
            <div className="w-56 h-68 rounded-2xl overflow-hidden shadow-2xl relative transform rotate-y-[8deg] -translate-z-[10px] translate-y-[5px] scale-[0.97] hover:scale-105 hover:rotate-0 transition-all duration-300 cursor-pointer">
              <img
                src={cardPersonImg}
                alt="Client team portrait"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-white font-bold text-[11px] shadow">
                  $2,670
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white text-slate-900 font-bold text-[11px] shadow">
                  $1,200
                </span>
              </div>
            </div>

            {/* Card 4: Intelligence Line Chart */}
            <div className="w-56 h-68 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex flex-col justify-between transform rotate-y-[0deg] scale-100 hover:scale-105 transition-all duration-300 cursor-pointer">
              <span className="text-[11px] font-bold text-slate-800 leading-tight">
                Intelligence in Every Decision
              </span>
              <div className="w-full h-24 my-auto flex items-end">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40">
                  <path
                    d="M 0 35 Q 25 10, 50 25 T 100 5"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="3.5"
                  />
                  <path
                    d="M 0 35 Q 25 10, 50 25 T 100 5 L 100 40 L 0 40 Z"
                    fill="url(#chartGradPage)"
                    opacity="0.15"
                  />
                  <defs>
                    <linearGradient id="chartGradPage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Card 5: MAIN FOCAL CENTER CARD (Strategy & AI) */}
            <div className="w-64 h-72 bg-[#121319] text-white rounded-2xl p-6 shadow-2xl border border-white/20 flex flex-col justify-between transform rotate-y-0 scale-[1.08] z-20 hover:scale-[1.12] transition-all duration-300 cursor-pointer">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white">Expertise</span>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34D399]" />
                <span className="text-[10px] text-slate-400">that</span>
              </div>
              <h3 className="text-lg font-bold leading-snug tracking-tight text-slate-100">
                Combines Strategy, Data, and Artificial Intelligence
              </h3>
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                <span>AI Core Engine</span>
                <span className="text-emerald-400 font-semibold">Active</span>
              </div>
            </div>

            {/* Card 6: Data Training Sky Blue Gradient */}
            <div className="w-56 h-68 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 text-white rounded-2xl p-5 shadow-xl flex flex-col justify-between transform -rotate-y-[8deg] -translate-z-[10px] translate-y-[5px] scale-[0.97] hover:scale-105 hover:rotate-0 transition-all duration-300 cursor-pointer">
              <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                <Plus className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-extrabold mb-1">Data training</h4>
                <p className="text-xs text-white/80 font-medium">Upload your content</p>
              </div>
            </div>

            {/* Card 7: 520k+ DataPoints */}
            <div className="w-52 h-64 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex flex-col justify-between transform -rotate-y-[15deg] -translate-z-[30px] translate-y-[12px] scale-[0.93] hover:scale-100 hover:rotate-0 transition-all duration-300 cursor-pointer">
              <div className="flex flex-wrap gap-1">
                <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">Initial</span>
                <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">Strategy</span>
                <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">Smarter</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">DataPoints</span>
                <span className="text-2xl font-extrabold text-slate-900">520k+</span>
              </div>
            </div>

            {/* Card 8: Growth Metric (Far Right) */}
            <div className="w-48 h-60 bg-[#14161F] text-white rounded-2xl p-4 shadow-xl border border-white/10 flex flex-col justify-between transform -rotate-y-[24deg] -translate-z-[60px] translate-y-[24px] scale-[0.88] hover:scale-100 hover:rotate-0 transition-all duration-300 cursor-pointer">
              <div className="text-[10px] text-slate-400 uppercase font-bold">Growth</div>
              <div>
                <span className="text-2xl font-black text-emerald-400">49% ↗</span>
                <p className="text-[10px] text-slate-400">Quarterly velocity</p>
              </div>
            </div>

          </div>
        </div>

        {/* Rating Footer */}
        <div className="container relative z-10 text-center py-4">
          <p className="text-xs sm:text-sm font-semibold text-white/90 mb-1.5 drop-shadow">
            Rated 4.9/5 by 4,900+ clients
          </p>
          <div className="flex items-center justify-center gap-1 text-amber-400">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. SERVICES OFFERINGS GRID */}
      {/* ========================================================================= */}
      <section className="py-24 relative overflow-hidden bg-[#06070B]">
        <div className="container relative z-10">
          <div className="mb-12 text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Our Core Services
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              High-performance digital solutions tailored to accelerate your business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {services.map((service) => (
              <article
                key={service.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-purple-500/40 hover:bg-white/[0.05]"
              >
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-white/[0.06] border border-white/10 flex items-center justify-center mb-6 group-hover:border-purple-500/30 transition-all duration-300">
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="text-purple-400">
                      {service.icon}
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white mb-3 leading-snug px-1">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed px-1">
                  {service.description}
                </p>
              </article>
          ))}
        </div>
      </div>
    </section>
  </main>
  );
}
