"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const traits = [
    { label: "Communication", desc: "Fluent, professional English — written and spoken. Comfortable on cold calls, in email, and over chat." },
    { label: "Reliability", desc: "Consistent follow-through. I manage end-to-end pipelines without micromanagement." },
    { label: "Remote-Ready", desc: "Two years of fully remote and hybrid roles. Self-directed, organized, and always reachable." },
    { label: "Fast Learner", desc: "Google Project Management certified (6 courses). Trained in cold calling and CRM operations." },
  ];

  return (
    <section id="about" className="py-24 px-6 border-t border-white/5" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <span className="font-mono text-xs text-teal-400 tracking-widest uppercase">About</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#F7F7F5] leading-snug" style={{ fontFamily: "var(--font-display)" }}>
          I turn conversations<br />
          <span className="italic text-teal-400">into outcomes.</span>
        </h2>

        <div className="mt-12 grid md:grid-cols-2 gap-16 items-start">
          <div className={inView ? "animate-fade-up" : "opacity-0"}>
            <div className="relative w-48 h-48 md:w-56 md:h-56 mb-8 rounded-2xl overflow-hidden border border-teal-500/20 shadow-xl shadow-teal-500/10">
              <Image src="/profile.png" alt="Chimuanya Favour Igboanugo" fill className="object-cover object-top" priority />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
            </div>
            <p className="text-[#7A7A7A] leading-relaxed text-base">I'm Chimuanya — a remote professional who bridges the space between a lead and a booked call, between a frustrated customer and a resolved ticket, between a chaotic project and an on-time delivery.</p>
            <p className="mt-4 text-[#7A7A7A] leading-relaxed text-base">My background spans outbound appointment setting at scale, high-stakes customer retention, and project coordination across logistics and shipping. I bring structure, speed, and a genuine commitment to results.</p>
            <p className="mt-4 text-[#7A7A7A] leading-relaxed text-base">I don't need hand-holding to perform. Give me the target, the tools, and the team — I'll deliver.</p>
            <div className="flex gap-3 pt-6 flex-wrap">
              <a href="mailto:favourchimu@gmail.com" className="text-xs font-mono text-teal-400 border border-teal-400/30 rounded-full px-3 py-1.5 hover:bg-teal-400/10 transition-all duration-200">favourchimu@gmail.com</a>
              <a href="tel:+2347044110737" className="text-xs font-mono text-[#7A7A7A] border border-white/10 rounded-full px-3 py-1.5 hover:border-white/20 transition-all duration-200">+234 704 411 0737</a>
            </div>
          </div>

          <div className={`space-y-4 ${inView ? "animate-fade-up animate-delay-200" : "opacity-0"}`}>
            {traits.map(({ label, desc }) => (
              <div key={label} className="flex gap-4 bg-[#1C1C1E] border border-white/5 rounded-xl p-5 hover:border-teal-500/20 transition-all duration-200">
                <span className="text-teal-400 mt-0.5 flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </span>
                <div>
                  <h4 className="font-semibold text-[#F7F7F5] text-sm">{label}</h4>
                  <p className="text-[#6A6A6A] text-sm mt-1 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}