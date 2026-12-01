import React from 'react';
import { Clock, Wallet, BarChart3, Zap, Layers } from 'lucide-react';
import SolutionsShowcase from './SolutionsShowcase';
import aiAutomationImg from '../assets/ai-automation.png';
import aiChatbotsImg from '../assets/ai-chatbots.png';
import whyAiBg from '../assets/why-ai-bg.jpg';

const whyAiReasons = [
  {
    num: '01.',
    title: 'Save Time',
    desc: 'Automate repetitive tasks and free your team to focus on important work.',
    icon: Clock,
  },
  {
    num: '02.',
    title: 'Reduce Operational Costs',
    desc: 'Eliminate unnecessary manual processes and improve resource utilization.',
    icon: Wallet,
  },
  {
    num: '03.',
    title: 'Make Smarter Decisions',
    desc: 'Use business data and AI-powered insights to make faster, informed decisions.',
    icon: BarChart3,
  },
  {
    num: '04.',
    title: 'Increase Productivity',
    desc: 'Help employees accomplish more with intelligent tools and connected workflows.',
    icon: Zap,
  },
  {
    num: '05.',
    title: 'Scale Without Complexity',
    desc: 'Build systems that grow with your business without increasing operational overhead.',
    icon: Layers,
  },
];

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
    <>
      {/* 1. OUR SERVICES MARQUEE (DARK) */}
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
        </div>
      </section>

      {/* 2. WHY ORGANIZATIONS NEED AI TODAY SECTION */}
      <section className="py-16 lg:py-24 relative overflow-hidden border-y border-white/10">
        {/* Background Image — framed so robot head & torso stay crisp in the center */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={whyAiBg}
            alt="AI Future Background"
            className="w-full h-full object-cover object-[center_18%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#06070B]/40 via-transparent to-[#06070B]/70 pointer-events-none" />
        </div>

        <div className="container relative z-10 pt-56 sm:pt-64 lg:pt-0">
          {/* 3-Column Frame: Left (Heading + 01–02) | Open Center for Robot | Right (03–05) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Column: Heading + Cards 01 & 02 */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-5">
              <div className="text-left pb-1">
                <h3 className="text-3xl sm:text-4xl xl:text-[42px] font-extrabold text-white tracking-tight leading-[1.12]">
                  Why organizations{' '}
                  <br className="hidden sm:inline" />
                  need{' '}
                  <span className="bg-gradient-to-r from-purple-300 via-indigo-200 to-blue-400 bg-clip-text text-transparent">
                    AI today
                  </span>
                </h3>
              </div>

              {whyAiReasons.slice(0, 2).map(({ num, title, desc, icon: Icon }) => (
                <div
                  key={num}
                  className="group rounded-2xl border border-white/10 bg-[#0B0D14]/90 hover:bg-[#10131F] hover:border-indigo-400/40 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 text-left"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-purple-300 transition-colors duration-300 group-hover:bg-[#D4FF38] group-hover:text-slate-950 group-hover:border-[#D4FF38]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-white mb-1.5 leading-snug">
                        <span className="text-[#D4FF38]">{num}</span> {title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Center Open Window — keeps Robot Head & Upper Body 100% unobstructed on desktop */}
            <div className="hidden lg:block lg:col-span-4 min-h-[460px]" aria-hidden="true" />

            {/* Right Column: Cards 03, 04 & 05 */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-5">
              {whyAiReasons.slice(2).map(({ num, title, desc, icon: Icon }) => (
                <div
                  key={num}
                  className="group rounded-2xl border border-white/10 bg-[#0B0D14]/90 hover:bg-[#10131F] hover:border-indigo-400/40 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 text-left"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-purple-300 transition-colors duration-300 group-hover:bg-[#D4FF38] group-hover:text-slate-950 group-hover:border-[#D4FF38]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-white mb-1.5 leading-snug">
                        <span className="text-[#D4FF38]">{num}</span> {title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOLUTIONS SHOWCASE (DARK) */}
      <section className="py-24 relative overflow-hidden bg-[#06070B]">
        <div className="container relative z-10">
          <SolutionsShowcase />
        </div>
      </section>
    </>
  );
}
