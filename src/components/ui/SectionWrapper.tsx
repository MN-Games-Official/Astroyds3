import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '../../lib/utils';

export function SectionWrapper({
  children,
  className,
  id,
  theme = 'default',
  overflow = 'hidden'
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  theme?: 'default' | 'surface' | 'dark' | 'light';
  overflow?: 'hidden' | 'visible';
}) {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [50, 0, 0, -50]);

  const themes = {
    default: "bg-transparent text-[var(--foreground)]",
    surface: "bg-[var(--surface)] text-[var(--foreground)]",
    dark: "bg-[#0a0a0a] text-[#fdfaf6] dark:bg-[var(--background)]",
    light: "bg-[#fdfaf6] text-[#1a1a1a] dark:bg-[var(--surface)]",
  };

  return (
    <motion.section
      id={id}
      ref={ref}
      style={{ opacity, y }}
      className={cn(
        "relative py-24 md:py-32 w-full",
        overflow === 'hidden' && 'overflow-hidden',
        themes[theme],
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        {children}
      </div>
    </motion.section>
  );
}