"use client";
import { useEffect, useRef, useState } from "react";

const experience = [
  {
    role: "Appointment Setter",
    company: "Leo Roofings",
    period: "2025 — Present",
    type: "Remote",
    bullets: [
      "Executed high-volume outbound cold calling campaigns targeting homeowners, booking 15+ qualified roofing inspection appointments every week throughout Q1",
      "Owned the full appointment pipeline — initial outreach, objection handling, confirmation, and follow-up via phone, SMS, and email",
      "Improved lead-to-appointment conversion rate by 25% within six months through refined call scripting and consistent follow-up cadences",
    ],
  },
  {
    role: "Customer Support Specialist",
    company: "Obeduo Enterprise",
    period: "2025 — Present",
    type: "Remote",
    bullets: [
      "Re-engaged at-risk VIP Wine Club subscribers through personalized outreach, recovering $18,500 in annual recurring revenue and retaining 84% of the at-risk segment",
      "Resolved temperature-controlled shipping issues proactively using a custom tracking system, cutting resolution time by 35%",
      "Maintained a 96% CSAT score while handling complex logistics complaints across phone, email, and chat",
    ],
  },
  {
    role: "Assistant Project Manager",
    company: "Pee Shipping Services Ltd",
    period: "2023 — 2025",
    type: "Remote / Hybrid",
    bullets: [
      "Digitized project records and compliance documentation using CRM and PM tools, cutting administrative turnaround time by 40% and achieving 98% document accuracy",
      "Coordinated import/export operations with customs agents and logistics partners, reducing clearance delays by 30% within the first quarter",
      "Supported cross-functional project execution, improving team operational efficiency by 25% within the first months",
    ],
  },
];

const certifications = [
  {
    title: "Foundations of Project Management",
    issuer: "Google / Coursera",
    date: "Dec 4, 2025",
    verify: "https://coursera.org/verify/PD4QBDVA0KYO",
  },
  {
    title: "Project Initiation: Starting a Successful Project",
    issuer: "Google / Coursera",
    date: "Dec 14, 2025",
    verify: "https://coursera.org/verify/G5VJDIQM95FW",
  },
  {
    title: "Project Planning: Putting It All Together",
    issuer: "Google / Coursera",
    date: "Dec 21, 2025",
    verify: "https://coursera.org/verify/3TA531DVRM6X",
  },
  {
    title: "Project Execution: Running the Project",
    issuer: "Google / Coursera",
    date: "Jan 17, 2026",
    verify: "https://coursera.org/verify/1VYBFX2XZM33",
  },
  {
    title: "Agile Project Management",
    issuer: "Google / Coursera",
    date: "Jan 25, 2026",
    verify: "https://coursera.org/verify/PFPMU821FL72",
  },
  {
    title: "Capstone: Applying Project Management in the Real World",
    issuer: "Google / Coursera",
    date: "Jun 9, 2026",
    verify: "https://coursera.org/verify/YYUO098FFEI6",
  },
  {
    title: "Accelerate Your Job Search with AI",
    issuer: "Google / Coursera",
    date: "Jun 10, 2026",
    verify: "https://coursera.org/verify/OTJM96UGLRUT",
  },
  {
    title: "Cold Calling / Appointment Setter",
    issuer: "Call Center Academy",
    date: "2025",
    verify: null,
  },
];

export default function Experience() {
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
    <section id="experience" className="py-24 px-6 border-t border-white/5" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <span className="font-mono text-xs text-teal-400 tracking-widest uppercase">Background</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#F7F7F5]" style={{ fontFamily: "var(--font-display)" }}>
          Experience & Training
        </h2>

        <div className="mt-12 space-y-8">
          {experience.map((job, i) => (
            <div key={i} className={`grid md:grid-cols-[200px_1fr] gap-4 md:gap-8 ${inView ? "animate-fade-up" : "opacity-0"}`} style={{ animationDelay: `${i * 100}ms` }}>
              <div className="md:pt-1">
                <p className="font-mono text-xs text-[#5A5A5A] uppercase tracking-widest">{job.period}</p>
                <p className="font-mono text-xs text-teal-400/60 mt-1">{job.type}</p>
              </div>
              <div className="bg-[#1C1C1E] border border-white/5 rounded-xl p-6 hover:border-teal-500/20 transition-all duration-200">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-semibold text-[#F7F7F5] text-base">{job.role}</h3>
                    <p className="text-sm text-teal-400 mt-0.5">{job.company}</p>
                  </div>
                  <span className="font-mono text-xs text-[#5A5A5A] border border-white/10 rounded-full px-2 py-0.5 flex-shrink-0 whitespace-nowrap">{job.type}</span>
                </div>
                <ul className="space-y-3">
                  {job.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-[#7A7A7A] leading-relaxed">
                      <span className="text-teal-400 flex-shrink-0 mt-0.5 text-xs">→</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-16 ${inView ? "animate-fade-up animate-delay-400" : "opacity-0"}`}>
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-xl font-bold text-[#F7F7F5]" style={{ fontFamily: "var(--font-display)" }}>Certifications</h3>
            <span className="font-mono text-xs text-teal-400 border border-teal-400/30 rounded-full px-2 py-0.5">{certifications.length} earned</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {certifications.map((cert, i) => (
              <div key={i} className="group flex items-start justify-between gap-3 bg-[#1C1C1E] border border-white/5 rounded-xl p-5 hover:border-teal-500/20 transition-all duration-200">
                <div className="flex items-start gap-3">
                  <span className="text-teal-400 flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </span>
                  <div>
                    <p className="text-sm text-[#D0D0D0] font-medium leading-snug">{cert.title}</p>
                    <p className="text-xs text-[#5A5A5A] mt-1">{cert.issuer} · {cert.date}</p>
                  </div>
                </div>
                {cert.verify && (
                  <a href={cert.verify} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 text-xs font-mono text-teal-400/60 hover:text-teal-400 border border-teal-400/20 hover:border-teal-400/50 rounded-full px-2 py-1 transition-all duration-200 whitespace-nowrap">
                    Verify ↗
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 bg-[#1C1C1E] border border-white/5 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <span className="text-2xl">🎓</span>
              <div>
                <h4 className="font-semibold text-[#F7F7F5]">Heavy Mobile Equipment Maintenance Engineering</h4>
                <p className="text-sm text-teal-400 mt-0.5">Metallurgical Training Institute, Onitsha, Anambra State</p>
                <p className="font-mono text-xs text-[#5A5A5A] mt-1">2020 — 2023</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}