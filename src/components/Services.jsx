import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SolutionsShowcase from './SolutionsShowcase';
import aiAutomationImg from '../assets/ai-automation.png';
import roiCompositeImg from '../assets/roi-composite.png';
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

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-[#06070B]">
      <div className="container relative z-10">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Our Services
          </h2>
        </div>

        <div className="relative w-full overflow-hidden marquee-container py-4">
          <div className="flex animate-marquee gap-6 whitespace-nowrap">
            {services.map((service, idx) => (
              <article
                key={`s1-${idx}`}
                className="w-[280px] sm:w-[320px] flex-shrink-0 group rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-purple-500/40 hover:bg-white/[0.05]"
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
                <h3 className="text-base sm:text-lg font-bold text-white mb-3 leading-snug px-1 whitespace-normal">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed px-1 whitespace-normal">
                  {service.description}
                </p>
              </article>
            ))}
            {services.map((service, idx) => (
              <article
                key={`s2-${idx}`}
                className="w-[280px] sm:w-[320px] flex-shrink-0 group rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-purple-500/40 hover:bg-white/[0.05]"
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
                <h3 className="text-base sm:text-lg font-bold text-white mb-3 leading-snug px-1 whitespace-normal">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed px-1 whitespace-normal">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. PREMIUM ROI / VELOCITY BANNER SECTION (INSPIRED BY REFERENCE DESIGN) */}
        {/* ========================================================================= */}
        <div className="mt-24 border-t border-white/10 pt-20">
          <div className="rounded-[32px] bg-gradient-to-br from-[#0B0A19] to-[#05050C] border border-white/10 p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
            {/* Subtle decorative glowing vector shapes background */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              {/* Left Content Column */}
              <div className="lg:col-span-7 space-y-6 text-left">
                {/* Brand Header */}
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-md bg-purple-600 flex items-center justify-center text-white text-[10px] font-bold">
                    ◆
                  </div>
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">IQ Sync</span>
                </div>

                {/* Title */}
                <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                  Scale your team's velocity <br className="hidden sm:inline" />
                  by up to{' '}
                  <span className="inline-block px-3.5 py-0.5 rounded-full bg-purple-600/30 border border-purple-500/30 text-purple-300 font-extrabold shadow-inner mx-1">
                    89%
                  </span>{' '}
                  with{' '}
                  <span className="inline-block px-3.5 py-0.5 rounded-full bg-blue-600/30 border border-blue-500/30 text-blue-300 font-extrabold shadow-inner mx-1">
                    IQ Sync!
                  </span>
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl">
                  The AI automation revolution at your fingertips. Maximum efficiency, scalable performance, and seamless system integrations, without the complexity.
                </p>

                {/* Action Area */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-4">
                  <a
                    href="#calculator"
                    className="bg-[#D4FF38] hover:bg-[#C2F028] text-slate-950 font-extrabold text-xs uppercase tracking-widest rounded-xl px-7 py-4 text-center transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-lime-500/10"
                  >
                    CALCULATE YOUR ROI
                  </a>
                  
                  {/* Satisfied Clients Badge */}
                  <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5">
                    <span className="text-xs font-semibold text-slate-300">+4,900 Satisfied Clients</span>
                    <div className="flex -space-x-2">
                      <img className="w-6 h-6 rounded-full border border-slate-950" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Avatar 1" />
                      <img className="w-6 h-6 rounded-full border border-slate-950" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Avatar 2" />
                      <img className="w-6 h-6 rounded-full border border-slate-950" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="Avatar 3" />
                    </div>
                  </div>
                </div>

                {/* Bottom Muted Tag */}
                <div className="pt-6 text-xs font-semibold tracking-widest text-slate-500 uppercase">
                  100% SECURE & SOC2 CERTIFIED
                </div>
              </div>

              {/* Right Interactive Visual Column */}
              <div className="lg:col-span-5 relative flex items-center justify-center">
                <div className="w-full aspect-square relative rounded-[28px] overflow-hidden border border-white/10 bg-slate-950/40 shadow-2xl">
                  <img
                    src={roiCompositeImg}
                    alt="Developer ROI Dashboard"
                    className="w-full h-full object-cover rounded-[28px]"
                  />
                  
                  {/* Floating CSS Widgets */}
                  <div className="absolute top-6 left-6 p-3 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/10 shadow-lg flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-extrabold text-white">95.8% UPTIME</span>
                  </div>

                  <div className="absolute bottom-6 right-6 p-3 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/10 shadow-lg flex items-center gap-2">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Latency</span>
                    <span className="text-xs font-extrabold text-purple-400">2ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. SOLUTIONS SHOWCASE */}
        <SolutionsShowcase />
      </div>
    </section>
  );
}
