export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-[#3A3A3A]">
          © {new Date().getFullYear()} Chimuanya Favour Igboanugo
        </span>
        <div className="flex items-center gap-6">
          <a
            href="mailto:favourchimu@gmail.com"
            className="font-mono text-xs text-[#5A5A5A] hover:text-teal-400 transition-colors"
          >
            Email
          </a>
          <a
            href="https://wa.me/2347044110737"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[#5A5A5A] hover:text-teal-400 transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="tel:+2347044110737"
            className="font-mono text-xs text-[#5A5A5A] hover:text-teal-400 transition-colors"
          >
            +234 704 411 0737
          </a>
        </div>
      </div>
    </footer>
  );
}
