import React, { useState } from 'react';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

export default function ConnectSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
    message: ''
  });

  const [selectedInterests, setSelectedInterests] = useState(['Web Development']);
  const [submitted, setSubmitted] = useState(false);

  const interestOptions = [
    'Web Development',
    'Mobile App',
    'UI/UX Design',
    'Branding',
    'Other'
  ];

  const toggleInterest = (option) => {
    if (selectedInterests.includes(option)) {
      setSelectedInterests(selectedInterests.filter((item) => item !== option));
    } else {
      setSelectedInterests([...selectedInterests, option]);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="connect" className="py-20 lg:py-28 bg-[#fafafa] text-gray-900 relative overflow-hidden border-t border-gray-200/60">
      <div className="container max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading, Logo & Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-8">
            <div>
              {/* Eyebrow */}
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-gray-400 uppercase mb-4">
                HAVING A CONFUSION ?
              </p>

              {/* Title */}
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-black leading-[1.05] mb-5">
                Connect <br />
                with
              </h2>

              {/* Brand Logo Mark */}
              <div className="mb-8">
                <Logo size={64} />
              </div>
            </div>

            {/* Contact Details Cards */}
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Email & Phone Card */}
                <div className="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-gray-100 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.07)]">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-gray-400 block mb-3">
                    EMAIL &amp; PHONE
                  </span>
                  <a
                    href="mailto:support@alphery.com"
                    className="text-sm font-semibold text-gray-900 hover:text-indigo-600 transition-colors block mb-2"
                  >
                    support@alphery.com
                  </a>
                  <div className="space-y-1 text-xs text-gray-600 font-normal">
                    <a href="tel:+918838362439" className="block hover:text-indigo-600 transition-colors">
                      +91 88383 62439
                    </a>
                    <a href="tel:+919791334944" className="block hover:text-indigo-600 transition-colors">
                      +91 97913 34944
                    </a>
                  </div>
                </div>

                {/* Address Card */}
                <div className="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-gray-100 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.07)]">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-gray-400 block mb-3">
                    ADDRESS
                  </span>
                  <address className="not-italic text-xs text-gray-600 leading-relaxed">
                    3, Bhagatsingh Road,<br />
                    Edayarpalayam, Coimbatore,<br />
                    Tamil Nadu - 641025
                  </address>
                </div>
              </div>

              {/* Socials Card */}
              <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-gray-100 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.07)]">
                <span className="text-[10px] font-bold tracking-wider uppercase text-gray-400 block mb-4">
                  SOCIALS
                </span>
                <div className="flex items-center space-x-6 text-gray-700">
                  {/* Instagram */}
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="p-1 text-gray-700 hover:text-pink-600 hover:scale-110 transition-all duration-200"
                  >
                    <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="1.8" viewBox="0 0 24 24">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </a>
                  {/* X / Twitter */}
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X Twitter"
                    className="p-1 text-gray-700 hover:text-black hover:scale-110 transition-all duration-200"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                  {/* LinkedIn */}
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="p-1 text-gray-700 hover:text-blue-600 hover:scale-110 transition-all duration-200"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                    </svg>
                  </a>
                  {/* Facebook */}
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="p-1 text-gray-700 hover:text-blue-700 hover:scale-110 transition-all duration-200"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7 lg:pl-10 lg:border-l lg:border-gray-200/80">
            {submitted ? (
              <div className="bg-white rounded-3xl p-10 sm:p-14 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.05)] text-center">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-sm text-gray-600 max-w-md mx-auto mb-8">
                  Thank you for reaching out, <span className="font-semibold text-gray-900">{formData.name || 'friend'}</span>. Our team will get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', mobile: '', address: '', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-800 hover:bg-gray-200 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                
                {/* 2x2 Input Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
                  
                  {/* Your Name */}
                  <div className="relative">
                    <label
                      htmlFor="user-name"
                      className="block text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-gray-400 mb-2"
                    >
                      YOUR NAME
                    </label>
                    <input
                      id="user-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="w-full bg-transparent border-b border-gray-200 focus:border-indigo-600 pb-2 text-sm text-gray-900 transition-colors focus:outline-none"
                    />
                  </div>

                  {/* Your Email */}
                  <div className="relative">
                    <label
                      htmlFor="user-email"
                      className="block text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-gray-400 mb-2"
                    >
                      YOUR EMAIL
                    </label>
                    <input
                      id="user-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="w-full bg-transparent border-b border-gray-200 focus:border-indigo-600 pb-2 text-sm text-gray-900 transition-colors focus:outline-none"
                    />
                  </div>

                  {/* Your Mobile Number */}
                  <div className="relative">
                    <label
                      htmlFor="user-mobile"
                      className="block text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-gray-400 mb-2"
                    >
                      YOUR MOBILE NUMBER
                    </label>
                    <input
                      id="user-mobile"
                      name="mobile"
                      type="tel"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="w-full bg-transparent border-b border-gray-200 focus:border-indigo-600 pb-2 text-sm text-gray-900 transition-colors focus:outline-none"
                    />
                  </div>

                  {/* Your Address */}
                  <div className="relative">
                    <label
                      htmlFor="user-address"
                      className="block text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-gray-400 mb-2"
                    >
                      YOUR ADDRESS
                    </label>
                    <input
                      id="user-address"
                      name="address"
                      type="text"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="w-full bg-transparent border-b border-gray-200 focus:border-indigo-600 pb-2 text-sm text-gray-900 transition-colors focus:outline-none"
                    />
                  </div>
                </div>

                {/* What Are You Interested In? Pills */}
                <div>
                  <label className="block text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-gray-400 mb-3.5">
                    WHAT ARE YOU INTERESTED IN?
                  </label>
                  <div className="flex flex-wrap gap-2.5 sm:gap-3">
                    {interestOptions.map((option) => {
                      const isSelected = selectedInterests.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleInterest(option)}
                          className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer select-none ${
                            isSelected
                              ? 'bg-[#D4FF38] text-slate-950 font-semibold shadow-[0_4px_14px_rgba(212,255,56,0.45)] scale-[1.02]'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Tell Us More */}
                <div className="relative">
                  <label
                    htmlFor="user-message"
                    className="block text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-gray-400 mb-2"
                  >
                    TELL US MORE
                  </label>
                  <textarea
                    id="user-message"
                    name="message"
                    rows={2}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder=" "
                    className="w-full bg-transparent border-b border-gray-200 focus:border-indigo-600 pb-2 text-sm text-gray-900 transition-colors focus:outline-none resize-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-[#D4FF38] hover:bg-[#C2F028] text-slate-950 font-extrabold text-xs uppercase tracking-widest px-6 py-3 rounded-full inline-flex items-center gap-2.5 shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>SEND MESSAGE</span>
                    <span className="w-6 h-6 rounded-full bg-slate-950 text-white flex items-center justify-center">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
