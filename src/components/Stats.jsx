import React from 'react';

export default function Stats() {
  const stats = [
    { label: "Series B Funding", value: "$20M", subtext: "Backed by Top VCs" },
    { label: "Dev Output Boost", value: "10x", subtext: "Measured in Pull Requests" },
    { label: "Context Accuracy", value: "99.9%", subtext: "Zero Hallucination Pipeline" },
    { label: "Active Engineers", value: "50K+", subtext: "Across 1,200+ Org Workspaces" }
  ];

  return (
    <section className="py-16 border-y border-white/10 bg-black/40 backdrop-blur-lg">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-white via-purple-200 to-blue-400 bg-clip-text text-transparent mb-1">
                {stat.value}
              </span>
              <span className="text-sm font-semibold text-slate-200 mb-0.5">
                {stat.label}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {stat.subtext}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
