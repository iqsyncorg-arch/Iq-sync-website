import React, { useState } from 'react';
import { Cpu, Zap, Shield, GitBranch, Terminal, RefreshCw } from 'lucide-react';

export default function Features() {
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      icon: <Cpu className="w-6 h-6 text-purple-400" />,
      title: "Real-Time Context Synchronization",
      description: "IQ Sync continually maps your entire codebase, active workspace files, and dependency graph so every AI suggestion is 100% contextual.",
      metric: "0.02s Sync Delay",
      tag: "Context Engine"
    },
    {
      icon: <Zap className="w-6 h-6 text-blue-400" />,
      title: "Automated Flow State AI",
      description: "Eliminate repetitive context switching. IQ Sync automatically generates unit tests, refactors boilerplate, and resolves complex lints.",
      metric: "4.2x Production Speed",
      tag: "Productivity"
    },
    {
      icon: <Shield className="w-6 h-6 text-emerald-400" />,
      title: "Zero Data Leakage & Privacy",
      description: "Enterprise-grade SOC2 Type II compliance. Your code telemetry is encrypted end-to-end and never used to train public base models.",
      metric: "SOC2 & ISO 27001",
      tag: "Security"
    },
    {
      icon: <GitBranch className="w-6 h-6 text-indigo-400" />,
      title: "Multi-Repo Intelligence",
      description: "Cross-reference microservices and monorepos seamlessly. Analyze dependencies and API signatures across all connected projects.",
      metric: "Monorepo Ready",
      tag: "Architecture"
    }
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden" style={{ background: '#ffffff' }}>
      <div className="container relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-purple-600 mb-3">
            Engineered for High-Velocity Teams
          </h2>
          <p className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4" style={{ color: '#000000' }}>
            Intelligence synchronized at the speed of thought.
          </p>
          <p className="text-base sm:text-lg" style={{ color: '#525252' }}>
            Stop pasting logs and explaining code architecture. IQ Sync keeps your team in perfect alignment.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="p-8 group relative overflow-hidden hover:translate-y-[-4px] transition-all"
              style={{
                background: '#f9fafb',
                border: '1px solid #e5e7eb',
                borderRadius: '16px',
              }}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: '#f3f4f6', border: '1px solid #e5e7eb', color: '#374151' }}>
                  {feature.tag}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-purple-600 transition-colors" style={{ color: '#000000' }}>
                {feature.title}
              </h3>
              
              <p className="text-sm leading-relaxed mb-6" style={{ color: '#6b7280' }}>
                {feature.description}
              </p>

              <div className="pt-4 flex items-center justify-between text-xs font-mono" style={{ borderTop: '1px solid #e5e7eb', color: '#7c3aed' }}>
                <span>{feature.metric}</span>
                <span className="group-hover:text-black transition-colors" style={{ color: '#9ca3af' }}>Learn more &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
