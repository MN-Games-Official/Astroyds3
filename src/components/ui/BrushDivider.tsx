import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function BrushDivider({ className, delay = 0 }: { className?: string, delay?: number }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn("w-full brush-divider origin-center", className)}
    />
  );
}