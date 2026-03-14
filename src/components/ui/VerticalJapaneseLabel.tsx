import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface VerticalJapaneseLabelProps {
  text: string;
  className?: string;
  delay?: number;
}

export function VerticalJapaneseLabel({ text, className, delay = 0 }: VerticalJapaneseLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "writing-vertical-rl font-japanese text-sm opacity-30 tracking-[0.3em] flex items-center justify-center relative",
        className
      )}
    >
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[1px] h-8 bg-[var(--foreground)] opacity-20"></div>
      {text}
      <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[1px] h-8 bg-[var(--foreground)] opacity-20"></div>
    </motion.div>
  );
}