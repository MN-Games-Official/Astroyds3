import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { ArrowRight } from 'lucide-react';

interface CompanyCardProps {
  title: string;
  category: string;
  description: string;
  href: string;
  className?: string;
  kanji?: string;
}

export function CompanyCard({ title, category, description, href, className, kanji }: CompanyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn("group block relative h-full", className)}
    >
      <Link to={href} className="block h-full relative overflow-hidden bg-[var(--surface)] border border-[var(--border)] p-8 md:p-10 transition-all duration-500 hover:bg-[var(--foreground)] hover:text-[var(--background)] hover:border-[var(--foreground)]">

        {kanji && (
           <div className="absolute top-4 right-4 text-6xl opacity-[0.03] group-hover:opacity-[0.08] font-japanese transition-opacity duration-700 pointer-events-none">
              {kanji}
           </div>
        )}

        <div className="relative z-10 flex flex-col h-full justify-between">
          <div>
            <div className="text-xs font-sans tracking-widest uppercase opacity-40 mb-4 group-hover:opacity-70 transition-opacity">
              {category}
            </div>
            <h3 className="text-3xl md:text-4xl font-serif mb-4 group-hover:translate-x-2 transition-transform duration-500">
              {title}
            </h3>
            <p className="text-sm font-sans opacity-70 max-w-[85%] leading-relaxed group-hover:opacity-90">
              {description}
            </p>
          </div>

          <div className="mt-12 flex items-center justify-between opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
            <span className="text-xs font-sans tracking-widest uppercase">Explore Ecosystem</span>
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}