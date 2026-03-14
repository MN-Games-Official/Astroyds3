import { motion } from 'framer-motion';
import { PageHero } from '../components/ui/PageHero';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { BrushDivider } from '../components/ui/BrushDivider';
import { Button } from '../components/ui/Button';
import { Terminal, Code, Cpu } from 'lucide-react';

export function CompanyRift() {
  return (
    <div className="w-full">
      <PageHero
        headline="Development without the drag."
        subheadline="RIFT is a frictionless programming experience engineered to eliminate boilerplate, accelerate creation, and restore the sheer joy of building software."
        japaneseTitle="流動的な開発"
        className="pb-16"
      />

      <SectionWrapper theme="dark" className="py-32" overflow="visible">
         <div className="max-w-5xl mx-auto rounded-xl border border-white/20 bg-[#0d0d0d] shadow-2xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

            <div className="flex items-center px-4 py-3 border-b border-white/10 bg-white/5 space-x-2 relative z-10">
               <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
               <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
               <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
               <div className="mx-auto text-xs font-sans opacity-40">rift-lang-terminal</div>
            </div>

            <motion.div
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               transition={{ duration: 1.5, ease: "easeInOut" }}
               viewport={{ once: true }}
               className="p-8 md:p-12 font-mono text-sm md:text-base text-white/80 space-y-4 relative z-10"
            >
               <div className="text-white/40">// Zero configuration setup.</div>
               <motion.div
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  transition={{ delay: 0.5, duration: 1.5, ease: "linear" }}
                  viewport={{ once: true }}
                  className="whitespace-nowrap overflow-hidden border-r-2 border-white pr-2"
               >
                  <span className="text-blue-400">import</span> {"{ core, auth, db }"} <span className="text-blue-400">from</span> "@rift/std";
               </motion.div>
               <br/>
               <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 2.2 }}
                  viewport={{ once: true }}
                  className="text-green-400"
               >
                  <span className="text-purple-400">function</span> <span className="text-yellow-200">startApplication</span>() {"{"}
               </motion.div>
               <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 2.5 }}
                  viewport={{ once: true }}
                  className="pl-8"
               >
                  <span className="text-purple-400">const</span> app = core.init({"{"} secure: true {"}"});<br/>
                  app.use(auth.provider());<br/>
                  app.connect(db.sqlite());<br/>
                  <br/>
                  <span className="text-blue-400">return</span> app.listen(3000);
               </motion.div>
               <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 2.8 }}
                  viewport={{ once: true }}
               >
                  {"}"}
               </motion.div>
            </motion.div>
         </div>
      </SectionWrapper>

      <SectionWrapper className="py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">

           <div className="space-y-12">
              <motion.div
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="space-y-6"
              >
                 <div className="text-xs font-sans tracking-widest uppercase opacity-40">The Problem</div>
                 <h2 className="text-4xl font-serif">Tooling has outgrown intention.</h2>
                 <p className="font-sans text-lg opacity-80 leading-relaxed">
                   Modern software development is a mess of boilerplate, misaligned versions, configuration hell, and broken dependency chains. The time between idea and execution has expanded to accommodate tooling that was supposed to save time.
                 </p>
                 <p className="font-sans text-lg opacity-80 leading-relaxed">
                   RIFT treats flow state as a first-class metric. It is a unified environment built on a drastically simplified paradigm: the standard library should actually be standard.
                 </p>
              </motion.div>
           </div>

           <div className="grid grid-cols-1 gap-8">
              <div className="flex items-start gap-6 border-b border-[var(--border)] pb-8">
                 <Terminal className="w-6 h-6 shrink-0 opacity-50 mt-1" />
                 <div>
                    <h4 className="font-serif text-xl mb-3">Batteries Included</h4>
                    <p className="font-sans text-sm opacity-70 leading-relaxed">Auth, database ORMs, state management, and routing are built directly into the standard library. No more agonizing over which third-party package to trust.</p>
                 </div>
              </div>

              <div className="flex items-start gap-6 border-b border-[var(--border)] pb-8">
                 <Code className="w-6 h-6 shrink-0 opacity-50 mt-1" />
                 <div>
                    <h4 className="font-serif text-xl mb-3">Surgical Syntax</h4>
                    <p className="font-sans text-sm opacity-70 leading-relaxed">A refined syntax layer inspired by the brevity of Python, the safety of Rust, and the universal reach of JavaScript.</p>
                 </div>
              </div>

              <div className="flex items-start gap-6 pb-8">
                 <Cpu className="w-6 h-6 shrink-0 opacity-50 mt-1" />
                 <div>
                    <h4 className="font-serif text-xl mb-3">Insta-Compile Architecture</h4>
                    <p className="font-sans text-sm opacity-70 leading-relaxed">Zero-configuration build tools utilizing multi-threaded compilation. Your code runs the moment you save it.</p>
                 </div>
              </div>
           </div>

        </div>
      </SectionWrapper>

      <BrushDivider />

      <SectionWrapper className="py-32 text-center flex flex-col items-center">
         <h2 className="text-3xl font-serif mb-8">Ready to reclaim your time?</h2>
         <Button asLink href="/contact" size="lg">Join the Developer Preview</Button>
      </SectionWrapper>

    </div>
  );
}