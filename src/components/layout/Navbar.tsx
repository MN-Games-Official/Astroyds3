import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun, ChevronDown } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../lib/utils';

const navLinks = [
  { name: 'Research', path: '/research' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const subCompanies = [
  { name: 'IDLE', path: '/companies/idle', desc: 'Safety-first computation' },
  { name: 'RIFT', path: '/companies/rift', desc: 'Frictionless developer flow' },
  { name: 'BulletPROOF', path: '/companies/bulletproof', desc: 'Truth verification engine' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [companiesOpen, setCompaniesOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setCompaniesOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 w-full z-50 transition-all duration-500',
          scrolled ? 'bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--border)]/50 py-4' : 'bg-transparent py-6'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">

          <Link to="/" className="text-2xl font-serif tracking-tight z-50 relative">
            <span className="font-semibold">Astroyds</span>
            <span className="text-xs absolute -bottom-3 right-0 opacity-50 font-sans tracking-widest">アストロイズ</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-sans text-sm font-medium">
            <div
              className="relative group cursor-pointer"
              onMouseEnter={() => setCompaniesOpen(true)}
              onMouseLeave={() => setCompaniesOpen(false)}
            >
              <Link to="/companies" className="flex items-center gap-1 hover:text-[var(--accent)] transition-colors py-2">
                Companies <ChevronDown className="w-3 h-3 opacity-50" />
              </Link>

              {/* Mega Menu Dropdown */}
              <AnimatePresence>
                {companiesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full left-1/2 -translate-x-1/2 w-[400px] pt-4"
                  >
                    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-sm p-2 shadow-2xl glass-panel relative overflow-hidden">
                       <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--foreground)] to-transparent opacity-10"></div>
                       <div className="grid grid-cols-1 gap-1">
                          {subCompanies.map((company) => (
                            <Link
                              key={company.name}
                              to={company.path}
                              className="block p-4 hover:bg-[var(--background)] transition-colors group/item"
                            >
                              <div className="flex justify-between items-center mb-1">
                                <span className="font-serif text-lg">{company.name}</span>
                                <span className="text-[var(--accent)] opacity-0 group-hover/item:opacity-100 transition-opacity transition-transform translate-x-[-10px] group-hover/item:translate-x-0">→</span>
                              </div>
                              <p className="text-xs opacity-60 font-sans">{company.desc}</p>
                            </Link>
                          ))}
                       </div>
                       <div className="mt-2 pt-2 border-t border-[var(--border)]/50 px-4 pb-2">
                          <Link to="/companies" className="text-xs opacity-60 hover:opacity-100 transition-opacity">
                            View all ecosystems
                          </Link>
                       </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="hover:text-[var(--accent)] transition-colors py-2"
              >
                {link.name}
              </Link>
            ))}

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-[var(--surface)] transition-colors ml-4"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                </motion.div>
              </AnimatePresence>
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4 z-50">
            <button onClick={toggleTheme} className="p-2">
               {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[var(--background)] flex flex-col justify-center px-8"
          >
             <div className="absolute inset-0 bg-paper-texture opacity-50 pointer-events-none"></div>

             <div className="flex flex-col gap-6 font-serif text-4xl mt-20 relative z-10">
                <Link to="/companies" className="hover:text-[var(--accent)] transition-colors">Ecosystem</Link>
                <div className="pl-6 flex flex-col gap-4 text-2xl opacity-60 font-sans border-l border-[var(--border)]">
                   {subCompanies.map(c => (
                     <Link key={c.name} to={c.path} className="hover:text-[var(--accent)]">{c.name}</Link>
                   ))}
                </div>
                {navLinks.map((link) => (
                  <Link key={link.name} to={link.path} className="hover:text-[var(--accent)] transition-colors">
                    {link.name}
                  </Link>
                ))}
             </div>

             <div className="absolute bottom-12 left-8 text-xs font-sans tracking-widest opacity-40 uppercase">
                Astroyds Parent Company
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}