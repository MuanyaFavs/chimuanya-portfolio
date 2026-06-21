"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    setTimeout(() => el.classList.add("loaded"), 50);
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 overflow-hidden"
      id="hero"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#2DD4BF 1px, transparent 1px), linear-gradient(90deg, #2DD4BF 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-teal-400/5 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={containerRef}
        className="relative z-10 max-w-6xl mx-auto w-full [&.loaded_.line-1]:animate-fade-up [&.loaded_.line-2]:animate-fade-up [&.loaded_.line-3]:animate-fade-up [&.loaded_.line-4]:animate-fade-up [&.loaded_.line-5]:animate-fade-up"
      >
        {/* Eyebrow */}
        <div className="line-1 opacity-0 flex items-center gap-3 mb-6">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-teal-400 tracking-widest uppercase border border-teal-400/30 rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse inline-block" />
            Available for Remote Work · Immediate Start
          </span>
        </div>

        {/* Main headline */}
        <h1
          className="line-2 opacity-0 animate-delay-100"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="block text-5xl md:text-7xl lg:text-8xl font-bold text-[#F7F7F5] leading-[1.05] tracking-tight">
            Appointment Setter
          </span>
          <span className="block text-5xl md:text-7xl lg:text-8xl font-light italic text-teal-400 leading-[1.05] tracking-tight">
            who closes the gap
          </span>
          <span className="block text-5xl md:text-7xl lg:text-8xl font-bold text-[#F7F7F5] leading-[1.05] tracking-tight">
            between lead & call.
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="line-3 opacity-0 animate-delay-200 mt-8 text-lg md:text-xl text-[#7A7A7A] max-w-2xl leading-relaxed">
          Chimuanya Favour Igboanugo — Remote specialist in outbound appointment
          setting, customer support, and project operations. 25% conversion
          lift. 96% CSAT. Consistent.
        </p>

        {/* CTAs */}
        <div className="line-4 opacity-0 animate-delay-300 mt-10 flex flex-wrap gap-4">
          <a
            href="#work"
            className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-[#0D0D0D] font-semibold px-7 py-3.5 rounded text-sm transition-all duration-200 hover:shadow-xl hover:shadow-teal-500/30 hover:-translate-y-0.5"
          >
            View My Work
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="mailto:favourchimu@gmail.com"
            className="inline-flex items-center gap-2 border border-white/20 hover:border-teal-400/50 text-[#F7F7F5] hover:text-teal-300 px-7 py-3.5 rounded text-sm transition-all duration-200"
          >
            Hire Me
          </a>
        </div>

        {/* Quick stats row */}
        <div className="line-5 opacity-0 animate-delay-400 mt-16 flex flex-wrap gap-8 border-t border-white/5 pt-8">
          {[
            { value: "15+", label: "Appointments / week" },
            { value: "25%", label: "Conversion rate lift" },
            { value: "96%", label: "CSAT score" },
            { value: "2+", label: "Years remote" },
          ].map(({ value, label }) => (
            <div key={label}>
              <span
                className="block text-3xl font-bold text-teal-400"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {value}
              </span>
              <span className="block text-xs text-[#5A5A5A] mt-1 uppercase tracking-widest font-mono">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
