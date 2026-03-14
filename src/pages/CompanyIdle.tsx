import { motion } from 'framer-motion';
import { PageHero } from '../components/ui/PageHero';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { BrushDivider } from '../components/ui/BrushDivider';
import { Button } from '../components/ui/Button';
import { Cpu, ShieldCheck, Activity } from 'lucide-react';

export function CompanyIdle() {
  return (
    <div className="w-full">
      <PageHero
        headline="Intelligence, re-engineered for safety and efficiency."
        subheadline="IDLE is a CPU-based foundational logic engine built to replace opaque AI with deterministic, comprehensible, and immense computational power."
        japaneseTitle="論理エンジン"
        className="pb-16"
      />

      {/* Abstract Visualization */}
      <SectionWrapper theme="surface" className="py-24" overflow="visible">
         <div className="relative w-full aspect-video md:aspect-[21/9] bg-[#0a0a0a] border border-[#1a1a1a] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-paper-texture opacity-10"></div>

            <div className="absolute inset-0 flex items-center justify-center opacity-30">
               <div className="w-[80%] h-[80%] border border-white/10 rounded-full flex items-center justify-center animate-spin-slow" style={{ animationDuration: '60s' }}>
                  <div className="w-[80%] h-[80%] border border-white/20 rounded-full flex items-center justify-center animate-spin-reverse-slow" style={{ animationDuration: '40s' }}>
                     <div className="w-[80%] h-[80%] border border-white/30 rounded-full flex items-center justify-center"></div>
                  </div>
               </div>
            </div>

            <motion.div
               initial={{ scale: 0.8, opacity: 0 }}
               whileInView={{ scale: 1, opacity: 1 }}
               transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
               viewport={{ once: true }}
               className="relative z-10 p-12 bg-black/50 backdrop-blur-xl border border-white/10 text-white font-serif text-3xl tracking-widest text-center flex flex-col items-center gap-6"
            >
               <Cpu className="w-12 h-12 text-white/50" />
               I.D.L.E.
               <div className="text-[10px] font-sans opacity-50 tracking-[0.4em]">Intelligent Data & Logic Engine</div>
            </motion.div>
         </div>
      </SectionWrapper>

      <SectionWrapper className="py-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
           <div className="md:col-span-4 space-y-8 sticky top-32">
              <div className="text-xs font-sans tracking-widest uppercase opacity-40">Core Philosophy</div>
              <h2 className="text-4xl font-serif">The era of the black box is over.</h2>
           </div>

           <div className="md:col-span-8 space-y-16">
              <motion.div
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="space-y-6"
              >
                 <p className="font-sans text-lg opacity-80 leading-relaxed">
                   Current paradigms of artificial intelligence rely on vast, inscrutable neural networks requiring massive GPU clusters. They provide answers without reasoning. They offer probability without certainty. IDLE flips this paradigm.
                 </p>
                 <p className="font-sans text-lg opacity-80 leading-relaxed">
                   By utilizing highly optimized deterministic CPU logic rather than statistical guessing, IDLE processes data, interprets inputs, and executes commands with mathematical certainty. It is inherently safe because it is inherently comprehensible.
                 </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                 <div className="p-8 border border-[var(--border)] bg-[var(--surface)]/50 space-y-6">
                    <ShieldCheck className="w-8 h-8 opacity-50" />
                    <h4 className="font-serif text-xl">Absolute Auditability</h4>
                    <p className="font-sans text-sm opacity-70 leading-relaxed">Every decision branch can be traced, reviewed, and mathematically verified. There are no hallucinations in deterministic logic.</p>
                 </div>
                 <div className="p-8 border border-[var(--border)] bg-[var(--surface)]/50 space-y-6">
                    <Activity className="w-8 h-8 opacity-50" />
                    <h4 className="font-serif text-xl">CPU Efficiency</h4>
                    <p className="font-sans text-sm opacity-70 leading-relaxed">By discarding floating-point matrix multiplication in favor of structured data logic, IDLE runs efficiently on standard enterprise infrastructure.</p>
                 </div>
              </div>
           </div>
        </div>
      </SectionWrapper>

      <BrushDivider />

      <SectionWrapper className="py-32 text-center flex flex-col items-center">
         <h2 className="text-3xl font-serif mb-8">Deploy certainty into your infrastructure.</h2>
         <Button asLink href="/contact" size="lg">Request Technical Documentation</Button>
      </SectionWrapper>

    </div>
  );
}