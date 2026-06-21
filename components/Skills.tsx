"use client";
import { useEffect, useRef, useState } from "react";

const skillGroups = [
  {
    category: "Sales & Outreach",
    icon: "📞",
    skills: [
      "Cold Calling & Outbound Dialing",
      "Objection Handling",
      "Lead Qualification",
      "Appointment Setting",
      "Follow-up Cadences (Phone, SMS, Email)",
      "Pipeline Management",
    ],
  },
  {
    category: "Customer Success",
    icon: "🤝",
    skills: [
      "Customer Retention Strategies",
      "VIP Account Management",
      "Complaint Resolution",
      "CSAT Maintenance",
      "Proactive Issue Tracking",
      "Multichannel Support",
    ],
  },
  {
    category: "Operations & PM",
    icon: "⚙️",
    skills: [
      "CRM Management",
      "Document Management",
      "Project Coordination",
      "Risk Management",
      "Agile Methodology",
      "Import/Export Coordination",
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "🛠",
    skills: [
      "Google Workspace (Docs, Sheets, Drive)",
      "CRM Systems",
      "Dialer Platforms",
      "Slack",
      "Trello / Asana",
      "Email Marketing Tools",
    ],
  },
  {
    category: "Soft Skills",
    icon: "✨",
    skills: [
      "Active Listening",
      "Persuasive Communication",
      "Time Management",
      "Team Leadership",
      "Adaptability",
      "Detail-Oriented Execution",
    ],
  },
];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" className="py-24 px-6 border-t border-white/5" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <span className="font-mono text-xs text-teal-400 tracking-widest uppercase">
          Capabilities
        </span>
        <h2
          className="mt-3 text-3xl md:text-4xl font-bold text-[#F7F7F5]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Skills
        </h2>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map(({ category, icon, skills }, i) => (
            <div
              key={category}
              className={`bg-[#1C1C1E] border border-white/5 rounded-xl p-6 hover:border-teal-500/20 transition-all duration-200 group ${
                inView ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xl">{icon}</span>
                <h3 className="font-semibold text-[#F7F7F5] text-sm">{category}</h3>
              </div>
              <ul className="space-y-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm text-[#7A7A7A] flex items-start gap-2 group-hover:text-[#8A8A8A] transition-colors"
                  >
                    <span className="text-teal-400/40 flex-shrink-0 mt-0.5 text-xs">▸</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
