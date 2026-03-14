import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { Button } from './Button';
import { RevealText } from './RevealText';
import { VerticalJapaneseLabel } from './VerticalJapaneseLabel';

interface PageHeroProps {
  headline: string;
  subheadline: string;
  japaneseTitle?: string;
  className?: string;
  showScrollIndicator?: boolean;
}

export function PageHero({ headline, subheadline, japaneseTitle, className, showScrollIndicator = true }: PageHeroProps) {
  return (
    <section className={cn("relative min-h-[90vh] flex items-center pt-24 pb-32 overflow-hidden", className)}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">

        {japaneseTitle && (
          <div className="hidden md:flex md:col-span-1 justify-center relative">
            <VerticalJapaneseLabel text={japaneseTitle} delay={0.4} />
          </div>
        )}

        <div className="md:col-span-10 flex flex-col justify-center">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif tracking-tight leading-[1.1] mb-8 max-w-4xl">
              <RevealText delay={0.1}>{headline}</RevealText>
            </h1>

            <p className="text-lg md:text-xl font-sans opacity-70 max-w-2xl leading-relaxed text-balance mb-12">
              <RevealText delay={0.2} as="span">{subheadline}</RevealText>
            </p>

            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
               className="flex flex-col sm:flex-row gap-6"
            >
              <Button asLink href="/companies" size="lg">Explore Ecosystem</Button>
              <Button asLink href="/research" variant="ghost" size="lg">View Research</Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {showScrollIndicator && (
         <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center opacity-40 hover:opacity-100 transition-opacity"
         >
            <span className="text-[10px] font-sans tracking-[0.2em] uppercase mb-4 writing-vertical-rl">Scroll</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-[var(--foreground)] to-transparent opacity-50 relative overflow-hidden">
               <motion.div
                  animate={{ y: [0, 48, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="w-[1px] h-1/2 bg-[var(--foreground)] absolute top-0 left-0"
               />
            </div>
         </motion.div>
      )}
    </section>
  );
}