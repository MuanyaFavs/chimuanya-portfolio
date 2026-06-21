"use client";
import { useEffect, useRef, useState } from "react";

const tools = [
  "CRM Systems",
  "Google Workspace",
  "Dialer Tools",
  "Slack",
  "Trello / Asana",
  "SMS & Email Outreach",
  "Coursera (6x Google PM)",
  "Call Center Academy",
];

const metrics = [
  {
    stat: "$18.5K",
    description: "Annual recurring revenue recovered through VIP customer re-engagement",
    icon: "💰",
  },
  {
    stat: "84%",
    description: "Retention rate for at-risk high-value subscribers (Wine Club)",
    icon: "🤝",
  },
  {
    stat: "35%",
    description: "Reduction in issue resolution time via proactive tracking system",
    icon: "⚡",
  },
  {
    stat: "40%",
    description: "Cut in administrative turnaround time through optimized CRM workflows",
    icon: "📋",
  },
  {
    stat: "98%",
    description: "Document accuracy rate maintained across project compliance records",
    icon: "✅",
  },
  {
    stat: "30%",
    description: "Reduction in customs clearance delays through efficient documentation",
    icon: "🚚",
  },
];

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export default function Proof() {
  const { ref, inView } = useInView();

  return (
    <section id="proof" className="py-24 px-6 border-t border-white/5" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <span className="font-mono text-xs text-teal-400 tracking-widest uppercase">
          Results that speak
        </span>
        <h2
          className="mt-3 text-3xl md:text-4xl font-bold text-[#F7F7F5]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Real numbers. Real impact.
        </h2>

        {/* Metrics grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {metrics.map(({ stat, description, icon }, i) => (
            <div
              key={stat}
              className={`group relative bg-[#1C1C1E] border border-white/5 rounded-xl p-6 hover:border-teal-500/30 hover:bg-[#1E2A2A] transition-all duration-300 ${
                inView ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-teal-500/0 to-teal-500/0 group-hover:from-teal-500/5 group-hover:to-transparent transition-all duration-300" />
              <span className="text-2xl mb-3 block">{icon}</span>
              <span
                className="block text-4xl font-bold text-teal-400 mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stat}
              </span>
              <p className="text-sm text-[#7A7A7A] leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        {/* Tools + availability */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {/* Tools */}
          <div className="bg-[#1C1C1E] border border-white/5 rounded-xl p-6">
            <h3 className="font-mono text-xs text-teal-400 tracking-widest uppercase mb-4">
              Tools & Platforms
            </h3>
            <div className="flex flex-wrap gap-2">
              {tools.map((t) => (
                <span
                  key={t}
                  className="text-xs bg-white/5 border border-white/10 text-[#C0C0C0] px-3 py-1.5 rounded-full hover:border-teal-400/40 hover:text-teal-300 transition-all duration-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Availability card */}
          <div className="bg-gradient-to-br from-teal-500/10 to-teal-600/5 border border-teal-500/20 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="font-mono text-xs text-green-400 tracking-widest uppercase">
                  Available Now
                </span>
              </div>
              <h3
                className="text-2xl font-bold text-[#F7F7F5] mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Ready to start immediately
              </h3>
              <p className="text-sm text-[#7A7A7A]">
                Open to full-time remote, contract, and freelance roles.
                Timezone flexible — UTC+1 (Nigeria).
              </p>
            </div>
            <a
              href="mailto:favourchimu@gmail.com"
              className="mt-6 inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-[#0D0D0D] font-semibold text-sm px-5 py-2.5 rounded transition-all duration-200 self-start"
            >
              Get in Touch
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
