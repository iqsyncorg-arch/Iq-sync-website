import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import webMobileDevImg from '../assets/web-mobile-dev.png';
import crmErpImg from '../assets/crm-erp.png';
import digitalMarketingImg from '../assets/digital-marketing.png';
import aiAutomationImg from '../assets/ai-automation.png';

const solutions = [
  {
    tag: '01 / INTELLIGENCE',
    title: 'AI-Powered Innovation',
    desc: 'Turn complex challenges into intelligent solutions with AI, smart automation, and next-generation digital experiences.',
    cta: 'Explore AI Solutions',
    href: '/services',
    image: aiAutomationImg,
  },
  {
    tag: '02 / DEVELOPMENT',
    title: 'Digital Product Engineering',
    desc: 'From ambitious ideas to production-ready websites, mobile apps, and scalable software built for the real world.',
    cta: 'Explore Development',
    href: '/services',
    image: webMobileDevImg,
  },
  {
    tag: '03 / BUSINESS',
    title: 'Intelligent Business Systems',
    desc: 'Connect your teams, customers, and operations through integrated CRM, ERP, and purpose-built SaaS platforms.',
    cta: 'Explore Business Solutions',
    href: '/edu-crm-erp',
    image: crmErpImg,
  },
  {
    tag: '04 / TRANSFORMATION',
    title: 'Digital Growth & Transformation',
    desc: 'Build a stronger digital presence, optimize business processes, and create better experiences for your customers.',
    cta: 'Transform Your Business',
    href: '/#connect',
    image: digitalMarketingImg,
  },
];

function navigate(href, e) {
  e.preventDefault();
  const [rawPath, hash] = href.split('#');
  const targetPath = rawPath.replace(/\/+$/, '') || '/';
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

  window.history.pushState({}, '', href);
  if (targetPath === currentPath && hash) {
    document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export default function SolutionsShowcase() {
  return (
    <div className="mt-28">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {solutions.map((s) => (
          <a
            key={s.title}
            href={s.href}
            onClick={(e) => navigate(s.href, e)}
            className="group rounded-[24px] bg-white/[0.02] border border-white/10 hover:border-indigo-300/40 overflow-hidden hover:bg-white/[0.04] hover:-translate-y-1 transition-all duration-300 flex flex-col shadow-lg"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={s.image}
                alt={s.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06070B]/80 via-transparent to-transparent" />
              <span className="absolute top-4 left-4 text-[10px] font-bold tracking-[0.2em] text-white/90 bg-slate-950/70 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5">
                {s.tag}
              </span>
            </div>

            <div className="p-6 sm:p-7 text-left flex flex-col flex-1">
              <h3 className="text-xl font-bold text-white mb-3 leading-snug">{s.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6 flex-1">{s.desc}</p>
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest">
                <span className="bg-gradient-to-r from-purple-300 via-indigo-200 to-blue-400 bg-clip-text text-transparent">
                  {s.cta}
                </span>
                <span className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-300 via-indigo-200 to-blue-400 text-slate-950 flex items-center justify-center transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
