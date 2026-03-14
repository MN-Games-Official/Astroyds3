import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="w-full bg-[var(--surface)] text-[var(--foreground)] border-t border-[var(--border)] pt-24 pb-12 px-6 md:px-12 mt-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-paper-texture opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">

        {/* Brand Column */}
        <div className="md:col-span-1 space-y-6">
          <Link to="/" className="text-3xl font-serif tracking-tight flex items-end">
            Astroyds<span className="text-[var(--accent)] font-sans text-xs mb-1 ml-1 leading-none uppercase">®</span>
          </Link>
          <p className="text-sm font-sans opacity-70 text-balance leading-relaxed">
            Building the future, so you don't have to. A premium parent company orchestrating safe intelligence, verifiable truth, and developer flow.
          </p>
          <div className="pt-4 text-xs tracking-widest uppercase opacity-40 font-sans">
            創造と安全 (Creation & Safety)
          </div>
        </div>

        {/* Links Columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:col-span-3">

          <div className="space-y-4">
            <h4 className="text-xs font-sans tracking-widest uppercase opacity-40 mb-6">Ecosystem</h4>
            <ul className="space-y-3 font-serif text-sm">
              <li><Link to="/companies/idle" className="hover:text-[var(--accent)] transition-colors">IDLE</Link></li>
              <li><Link to="/companies/rift" className="hover:text-[var(--accent)] transition-colors">RIFT</Link></li>
              <li><Link to="/companies/bulletproof" className="hover:text-[var(--accent)] transition-colors">BulletPROOF</Link></li>
              <li><Link to="/companies" className="hover:text-[var(--accent)] transition-colors">View All Ventures</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-sans tracking-widest uppercase opacity-40 mb-6">Initiatives</h4>
            <ul className="space-y-3 font-serif text-sm">
              <li><Link to="/research" className="hover:text-[var(--accent)] transition-colors">Research & Safety</Link></li>
              <li><Link to="/about" className="hover:text-[var(--accent)] transition-colors">Our Philosophy</Link></li>
              <li><Link to="/about#manifesto" className="hover:text-[var(--accent)] transition-colors">The Manifesto</Link></li>
            </ul>
          </div>

          <div className="space-y-4 col-span-2 md:col-span-1 mt-8 md:mt-0">
            <h4 className="text-xs font-sans tracking-widest uppercase opacity-40 mb-6">Connect</h4>
            <ul className="space-y-3 font-serif text-sm">
              <li><Link to="/contact" className="hover:text-[var(--accent)] transition-colors">General Inquiry</Link></li>
              <li><Link to="/contact" className="hover:text-[var(--accent)] transition-colors">Press & Media</Link></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[var(--accent)] transition-colors">GitHub Repository</a></li>
            </ul>
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-[var(--border)]/30 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans opacity-40 relative z-10">
        <div>&copy; {new Date().getFullYear()} Astroyds Holding Corp. All rights reserved.</div>
        <div className="flex gap-4">
          <Link to="#" className="hover:opacity-100 transition-opacity">Privacy Policy</Link>
          <Link to="#" className="hover:opacity-100 transition-opacity">Terms of Service</Link>
          <Link to="#" className="hover:opacity-100 transition-opacity">Ethics Code</Link>
        </div>
      </div>
    </footer>
  );
}