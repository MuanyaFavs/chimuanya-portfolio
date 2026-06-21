"use client";
import { useEffect, useRef, useState } from "react";

const cases = [
  {
    tag: "Appointment Setting",
    company: "Leo Roofings",
    title: "Cold-Call Pipeline That Booked 15+ Qualified Appointments Weekly",
    challenge:
      "A roofing company needed a steady stream of qualified homeowner appointments for their inspection team — without wasting field crew time on unqualified leads.",
    approach:
      "Ran high-volume outbound cold calling campaigns targeting homeowners. Qualified prospects on the first call using a tight objection-handling framework, confirmed appointments via SMS and email follow-up, and maintained a live pipeline tracker to prevent drop-offs.",
    result: [
      "15+ qualified appointments booked per week in Q1",
      "25% improvement in lead-to-appointment conversion over 6 months",
      "End-to-end pipeline managed independently — zero drop-offs on confirmed slots",
    ],
    accent: "teal",
  },
  {
    tag: "Customer Support",
    company: "Obeduo Enterprise",
    title: "VIP Wine Club Retention Campaign That Recovered $18.5K ARR",
    challenge:
      "A segment of high-value Wine Club subscribers was at risk of churning due to temperature-sensitive shipping issues and unresolved complaints.",
    approach:
      "Conducted personalized outreach to at-risk VIP members, addressing individual pain points with empathy and clear solutions. Simultaneously built a proactive shipment tracking system to catch and resolve delivery problems before customers escalated.",
    result: [
      "$18,500 in annual recurring revenue recovered",
      "84% retention rate among at-risk VIP subscribers",
      "35% reduction in issue resolution time",
      "96% CSAT score maintained throughout the campaign",
    ],
    accent: "amber",
  },
  {
    tag: "Project Coordination",
    company: "Pee Shipping Services",
    title: "CRM-Driven Documentation System That Cut Turnaround Time by 40%",
    challenge:
      "A logistics company was losing hours weekly to manual documentation, slow customs processing, and uncoordinated stakeholder communication across import/export operations.",
    approach:
      "Digitized and centralized project records using CRM and project management tools. Built a documentation workflow that standardized compliance records, coordinated with customs agents proactively, and created visibility across the team.",
    result: [
      "40% reduction in administrative turnaround time",
      "98% document accuracy rate",
      "30% reduction in customs clearance delays",
      "25% improvement in operational efficiency within first months",
    ],
    accent: "teal",
  },
];

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="work" className="py-24 px-6 border-t border-white/5" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <span className="font-mono text-xs text-teal-400 tracking-widest uppercase">
          Featured Work
        </span>
        <h2
          className="mt-3 text-3xl md:text-4xl font-bold text-[#F7F7F5]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Case studies
        </h2>
        <p className="mt-3 text-[#6A6A6A] text-sm max-w-xl">
          Real results from real roles. Click any project to see the full story.
        </p>

        <div className="mt-12 space-y-4">
          {cases.map((c, i) => (
            <div
              key={i}
              className={`border rounded-xl overflow-hidden transition-all duration-300 cursor-pointer ${
                expanded === i
                  ? "border-teal-500/30 bg-[#1A2424]"
                  : "border-white/5 bg-[#1C1C1E] hover:border-white/10"
              } ${inView ? "animate-fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 100}ms` }}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              {/* Header row */}
              <div className="flex items-start justify-between gap-4 p-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-xs text-teal-400 border border-teal-400/30 rounded-full px-2 py-0.5">
                      {c.tag}
                    </span>
                    <span className="text-xs text-[#5A5A5A]">{c.company}</span>
                  </div>
                  <h3 className="text-[#F7F7F5] font-semibold text-base md:text-lg leading-snug">
                    {c.title}
                  </h3>
                </div>
                <span
                  className={`flex-shrink-0 text-teal-400 transition-transform duration-300 mt-1 ${
                    expanded === i ? "rotate-180" : ""
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </div>

              {/* Expanded content */}
              {expanded === i && (
                <div className="px-6 pb-6 border-t border-white/5 pt-5 grid md:grid-cols-3 gap-6">
                  <div>
                    <span className="font-mono text-xs text-[#5A5A5A] uppercase tracking-widest">
                      Challenge
                    </span>
                    <p className="mt-2 text-sm text-[#8A8A8A] leading-relaxed">{c.challenge}</p>
                  </div>
                  <div>
                    <span className="font-mono text-xs text-[#5A5A5A] uppercase tracking-widest">
                      Approach
                    </span>
                    <p className="mt-2 text-sm text-[#8A8A8A] leading-relaxed">{c.approach}</p>
                  </div>
                  <div>
                    <span className="font-mono text-xs text-[#5A5A5A] uppercase tracking-widest">
                      Results
                    </span>
                    <ul className="mt-2 space-y-2">
                      {c.result.map((r) => (
                        <li key={r} className="flex items-start gap-2 text-sm text-[#C0C0C0]">
                          <span className="text-teal-400 flex-shrink-0 mt-0.5">→</span>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
