import { motion } from 'framer-motion';
import { PageHero } from '../components/ui/PageHero';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { BrushDivider } from '../components/ui/BrushDivider';
import { Button } from '../components/ui/Button';
import { Scale, Fingerprint, Eye } from 'lucide-react';

export function CompanyBulletproof() {
  return (
    <div className="w-full">
      <PageHero
        headline="Verifying the world, before the world reacts."
        subheadline="In an era of infinite noise, BulletPROOF is the ultimate trust engine, leveraging deterministic logic to evaluate, verify, and secure truth."
        japaneseTitle="真実の検証"
        className="pb-16"
      />

      <SectionWrapper theme="surface" className="py-24" overflow="visible">
         <div className="max-w-4xl mx-auto p-12 bg-white dark:bg-[#111] shadow-2xl border border-[var(--border)] relative overflow-hidden flex flex-col items-center text-center">

            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none text-9xl font-serif leading-none select-none">
               真
            </div>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--foreground)] to-transparent opacity-20 mb-12"></div>

            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1.2, ease: "easeOut" }}
               viewport={{ once: true }}
               className="space-y-6 relative z-10"
            >
               <div className="w-16 h-16 rounded-full border border-[var(--accent)] flex items-center justify-center mx-auto mb-8 bg-[var(--accent)]/5 text-[var(--accent)]">
                  <Fingerprint className="w-8 h-8" />
               </div>

               <h3 className="text-3xl font-serif uppercase tracking-[0.2em] opacity-80 mb-4">Cryptographic Provenance</h3>
               <p className="font-sans text-sm opacity-60 uppercase tracking-widest text-balance max-w-lg mx-auto leading-loose">
                 Information without lineage is merely suggestion. BulletPROOF attaches immutable mathematical proof to media, statements, and data points.
               </p>
            </motion.div>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--foreground)] to-transparent opacity-20 mt-12"></div>
         </div>
      </SectionWrapper>

      <SectionWrapper className="py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">

           <div className="space-y-12 order-2 md:order-1">
              <div className="grid grid-cols-1 gap-12">
                 <div className="flex items-start gap-6">
                    <Scale className="w-8 h-8 shrink-0 opacity-40 mt-1 text-[var(--accent)]" />
                    <div>
                       <h4 className="font-serif text-2xl mb-4">Signal Over Noise</h4>
                       <p className="font-sans text-base opacity-70 leading-relaxed">
                         The internet has solved the problem of distribution, but it broke the system of verification. BulletPROOF acts as an editorial firewall, aggressively filtering out synthetic generation and unverified claims.
                       </p>
                    </div>
                 </div>

                 <div className="flex items-start gap-6">
                    <Eye className="w-8 h-8 shrink-0 opacity-40 mt-1 text-[var(--accent)]" />
                    <div>
                       <h4 className="font-serif text-2xl mb-4">The Verification Network</h4>
                       <p className="font-sans text-base opacity-70 leading-relaxed">
                         By utilizing distributed ledger technology combined with IDLE's deterministic logic, BulletPROOF cross-references events across thousands of independent nodes before authorizing a piece of information as "verified".
                       </p>
                    </div>
                 </div>
              </div>
           </div>

           <div className="order-1 md:order-2 space-y-8">
              <motion.div
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="space-y-6"
              >
                 <div className="text-xs font-sans tracking-widest uppercase opacity-40">The Mission</div>
                 <h2 className="text-4xl md:text-5xl font-serif leading-[1.1]">The infrastructure of trust.</h2>
                 <p className="font-sans text-lg opacity-80 leading-relaxed">
                   In a world where seeing is no longer believing, a new layer of infrastructure is required. BulletPROOF is designed for newsrooms, financial institutions, and communication platforms that cannot afford the cost of falsehoods.
                 </p>
                 <p className="font-sans text-lg opacity-80 leading-relaxed">
                   It is not merely a fact-checker. It is a mathematical guarantee of origin.
                 </p>
              </motion.div>
           </div>

        </div>
      </SectionWrapper>

      <BrushDivider />

      <SectionWrapper className="py-32 text-center flex flex-col items-center">
         <h2 className="text-3xl font-serif mb-8">Secure your information pipeline.</h2>
         <Button asLink href="/contact" size="lg" variant="primary">Integrate BulletPROOF API</Button>
      </SectionWrapper>

    </div>
  );
}