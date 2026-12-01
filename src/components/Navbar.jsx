import React, { useState } from 'react';
import iqLogo from '../assets/iqlogo.png';
import { Menu, X, ChevronDown, HeartPulse, Sparkles, BookOpen } from 'lucide-react';

function navigate(href, e) {
  if (!href.startsWith('/')) return;
  e.preventDefault();

  const [rawPath, hash] = href.split('#');
  const targetPath = rawPath.replace(/\/+$/, '') || '/';
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

  if (targetPath === currentPath && hash) {
    window.history.pushState({}, '', href);
    document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    return;
  }

  if (targetPath === currentPath && !hash) return;

  window.history.pushState({}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const productItems = [
    {
      category: 'Education',
      name: 'Edu CRM & ERP',
      desc: 'Unified student management, billing, & institution operations',
      icon: <BookOpen className="w-5 h-5 text-indigo-400" />,
      color: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300',
      href: '/edu-crm-erp'
    },
    {
      category: 'Healthcare',
      name: 'Carely AI',
      desc: 'Clinical decision support & patient care intelligence',
      icon: <HeartPulse className="w-5 h-5 text-emerald-400" />,
      color: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300',
      href: '/#carely'
    },
    {
      category: 'Dental',
      name: 'Dentora AI',
      desc: 'Smart dental imaging & automated practice management',
      icon: <Sparkles className="w-5 h-5 text-blue-400" />,
      color: 'bg-blue-500/10 border-blue-500/20 text-blue-300',
      href: '/#dentora'
    }
  ];

  const navLinks = [
    { label: 'Examples', href: '/#examples' },
    { label: 'Services', href: '/services' },
    { label: 'About us', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/careers' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#06070B]/60 backdrop-blur-2xl border-b border-white/15 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300">
      <div className="container flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="/"
          className="flex items-center"
          onClick={(e) => navigate('/', e)}
        >
          <img
            src={iqLogo}
            alt="IQ Sync Logo"
            className="h-10 sm:h-11 w-auto object-contain select-none transition-transform duration-300 hover:scale-[1.02]"
          />
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {/* Products Dropdown */}
          <div className="relative group py-2">
            <button
              className="flex items-center gap-1.5 text-sm font-medium text-white hover:text-purple-300 transition-colors duration-200 focus:outline-none"
              aria-expanded="false"
            >
              <span>Products</span>
              <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180 text-slate-400 group-hover:text-purple-300" />
            </button>

            {/* Dropdown Panel - Solid Clean Finish */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 p-3 bg-[#0D0F17] border border-slate-800 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
              <div className="space-y-1">
                {productItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => navigate(item.href, e)}
                    className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#161924] transition-all duration-200 group/item"
                  >
                    <div className={`p-2.5 rounded-xl border ${item.color} shrink-0 group-hover/item:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
                          {item.category}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white group-hover/item:text-purple-300 transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-xs text-slate-400 leading-snug line-clamp-1 mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => navigate(link.href, e)}
              className="text-sm font-medium text-white hover:text-purple-300 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href="/login"
            onClick={(e) => navigate('/login', e)}
            className="btn-primary"
          >
            Login IQHub
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-300 hover:text-white p-2"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#06070B]/95 backdrop-blur-2xl border-b border-white/15 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-300">
          <div>
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              className="flex items-center justify-between w-full text-base font-medium text-white hover:text-purple-400 py-1"
            >
              <span>Products</span>
              <ChevronDown className={`w-5 h-5 transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
            </button>
            {productsOpen && (
              <div className="pl-4 mt-2 space-y-2 border-l border-white/10">
                {productItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      navigate(item.href, e);
                      setMobileMenuOpen(false);
                    }}
                    className="block py-2 text-sm text-slate-300 hover:text-white"
                  >
                    <span className="text-xs uppercase text-slate-500 font-bold block mb-0.5">{item.category}</span>
                    <span className="font-semibold text-white">{item.name}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                navigate(link.href, e);
                setMobileMenuOpen(false);
              }}
              className="block text-base font-medium text-white hover:text-purple-400"
            >
              {link.label}
            </a>
          ))}

          <div className="pt-4 border-t border-white/10">
            <a
              href="/login"
              onClick={(e) => {
                navigate('/login', e);
                setMobileMenuOpen(false);
              }}
              className="btn-primary w-full text-center justify-center"
            >
              Login IQHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
