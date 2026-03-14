import { motion } from 'framer-motion';
import { PageHero } from '../components/ui/PageHero';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { RevealText } from '../components/ui/RevealText';
import { BrushDivider } from '../components/ui/BrushDivider';

export function About() {
  return (
    <div className="w-full bg-[var(--background)]">
      <PageHero
        headline="We build the foundation so you can build the future."
        subheadline="Astroyds is a visionary parent company bridging the gap between extreme safety and extreme capability. We orchestrate ventures that redefine intelligence, flow, and truth."
        japaneseTitle="我々について"
      />

      <SectionWrapper theme="default" className="py-24">
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
            <div className="lg:col-span-4 lg:pr-12 border-r border-transparent lg:border-[var(--border)] relative">
               <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8 }}
                  className="sticky top-32 space-y-6"
               >
                  <div className="text-xs font-sans tracking-widest uppercase opacity-40">Our Mission</div>
                  <h2 className="text-4xl font-serif leading-tight">Technology as stewardship.</h2>
                  <div className="w-12 h-[1px] bg-[var(--foreground)] opacity-20"></div>
                  <p className="font-sans text-sm opacity-70 leading-relaxed text-balance">
                    The next era of computation cannot be built on reckless acceleration. It must be built on trust, comprehensible logic, and profound simplicity.
                  </p>
               </motion.div>
            </div>

            <div className="lg:col-span-8 lg:pl-12 lg:ml-8 space-y-24">

               <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
               >
                  <h3 className="text-2xl font-serif mb-6 flex items-center gap-4">
                     <span className="text-[var(--accent)] text-lg opacity-80">01</span>
                     Safety as a Principle
                  </h3>
                  <div className="font-sans text-base opacity-80 leading-relaxed space-y-6 columns-1 md:columns-2 gap-12">
                     <p>
                        We do not view safety as an add-on or a compliance checklist. Safety is the architectural foundation of every venture we launch. At Astroyds, we believe that true power lies in control. A system that cannot be understood cannot be trusted, and a system that cannot be trusted is a liability masquerading as innovation.
                     </p>
                     <p>
                        Our compute engine, IDLE, was born from this exact philosophy: substituting the opaque “black box” of generalized AI with deterministic, highly efficient CPU logic that is inherently predictable and immensely capable.
                     </p>
                  </div>
               </motion.div>

               <BrushDivider />

               <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
               >
                  <h3 className="text-2xl font-serif mb-6 flex items-center gap-4">
                     <span className="text-[var(--accent)] text-lg opacity-80">02</span>
                     The Parent Company Model
                  </h3>
                  <div className="font-sans text-base opacity-80 leading-relaxed space-y-6 columns-1 md:columns-2 gap-12">
                     <p>
                        Astroyds operates as a premium holding company, allowing our sub-ventures—IDLE, RIFT, and BulletPROOF—to remain laser-focused on their specific domains without diluting their brand or technical purity.
                     </p>
                     <p>
                        We provide the philosophical blueprint, the capital, the safety research, and the design language. They provide the breakthroughs. This structure allows us to tackle disparate, foundational problems (developer flow vs. media verification) while maintaining a cohesive commitment to quality and calm.
                     </p>
                  </div>
               </motion.div>

               <BrushDivider />

               <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
               >
                  <h3 className="text-2xl font-serif mb-6 flex items-center gap-4">
                     <span className="text-[var(--accent)] text-lg opacity-80">03</span>
                     Design as Strategy
                  </h3>
                  <div className="font-sans text-base opacity-80 leading-relaxed space-y-6 columns-1 md:columns-2 gap-12">
                     <p>
                        We embrace a Japanese-inspired design methodology not as an aesthetic overlay, but as a strategic tool. The concept of "Ma" (間)—meaningful empty space—governs our approach to product interfaces and API design.
                     </p>
                     <p>
                        By aggressively stripping away noise, we amplify signal. A cluttered UI suggests a cluttered architecture. Our premium, museum-like restraint communicates the quiet confidence of systems that simply work.
                     </p>
                  </div>
               </motion.div>

            </div>
         </div>
      </SectionWrapper>

      {/* Manifesto Pull Quote */}
      <SectionWrapper theme="surface" className="py-40">
         <div className="max-w-4xl mx-auto text-center">
            <motion.div
               initial={{ scale: 0.95, opacity: 0 }}
               whileInView={{ scale: 1, opacity: 1 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
               className="relative"
            >
               <div className="absolute -top-16 left-1/2 -translate-x-1/2 text-8xl font-serif opacity-10 leading-none">"</div>
               <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.2] tracking-tight">
                 <RevealText>Astroyds builds systems designed not only to accelerate progress, but to deserve it.</RevealText>
               </h2>
               <div className="mt-12 text-xs font-sans tracking-[0.2em] uppercase opacity-50">
                  The Astroyds Manifesto
               </div>
            </motion.div>
         </div>
      </SectionWrapper>
    </div>
  );
}