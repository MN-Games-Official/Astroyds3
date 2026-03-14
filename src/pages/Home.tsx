import { motion } from 'framer-motion';
import { PageHero } from '../components/ui/PageHero';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { VerticalJapaneseLabel } from '../components/ui/VerticalJapaneseLabel';
import { RevealText } from '../components/ui/RevealText';
import { BrushDivider } from '../components/ui/BrushDivider';
import { CompanyCard } from '../components/ui/CompanyCard';
import { Button } from '../components/ui/Button';

export function Home() {
  return (
    <div className="w-full">
      <PageHero
        headline="Building the future, so you don't have to."
        subheadline="Astroyds is a premium holding company orchestrating safe intelligence, verifiable truth, and developer flow. We build foundational systems to push humanity forward."
        japaneseTitle="創造と安全"
      />

      {/* Manifesto / Philosophy Section */}
      <SectionWrapper theme="surface" id="philosophy">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
          <div className="md:col-span-3">
             <VerticalJapaneseLabel text="哲学と原則" delay={0.2} className="hidden md:flex" />
             <div className="text-xs font-sans tracking-widest uppercase opacity-40 md:hidden mb-4">Philosophy</div>
          </div>

          <div className="md:col-span-8 md:col-start-4">
             <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight leading-[1.1] mb-12">
               <RevealText delay={0.1}>Technology should move humanity forward with care, not drag it behind complexity.</RevealText>
             </h2>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-sans text-sm opacity-70 leading-relaxed text-balance">
                <motion.div
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true, margin: "-50px" }}
                   transition={{ duration: 0.8, delay: 0.4 }}
                >
                   We believe the future should be powerful, comprehensible, and fundamentally safe. Astroyds builds systems designed not only to accelerate progress, but to deserve it. Precision, safety, and elegance are not constraints. They are our standard.
                </motion.div>
                <motion.div
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true, margin: "-50px" }}
                   transition={{ duration: 0.8, delay: 0.6 }}
                >
                   By acting as a parent company to highly specialized ventures—from safe compute engines to truth verification networks—we orchestrate a unified ecosystem of progress. Minimal noise. Maximum signal.
                </motion.div>
             </div>

             <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mt-12"
             >
                <Button asLink href="/about" variant="outline">Read the Manifesto</Button>
             </motion.div>
          </div>
        </div>
      </SectionWrapper>

      <BrushDivider />

      {/* Featured Companies Section */}
      <SectionWrapper id="ecosystem" className="py-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
           <div className="max-w-2xl">
              <div className="text-xs font-sans tracking-widest uppercase opacity-40 mb-6">The Ecosystem</div>
              <h2 className="text-4xl md:text-5xl font-serif tracking-tight leading-[1.1]">
                <RevealText>A portfolio of foundational ventures.</RevealText>
              </h2>
           </div>
           <Button asLink href="/companies" variant="ghost" className="hidden md:inline-flex shrink-0">
             View Complete Ecosystem →
           </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <CompanyCard
            title="IDLE"
            category="Compute Engine"
            description="Intelligence, re-engineered for safety and efficiency. A CPU-based foundational logic engine."
            href="/companies/idle"
            kanji="知性"
          />
          <CompanyCard
            title="RIFT"
            category="Developer Flow"
            description="Development without the drag. A frictionless programming experience with immense built-in power."
            href="/companies/rift"
            kanji="流動"
          />
          <CompanyCard
            title="BulletPROOF"
            category="Verification Network"
            description="Verifying the world, before the world reacts. The ultimate signal-over-noise trust engine."
            href="/companies/bulletproof"
            kanji="真実"
          />
        </div>

        <div className="mt-12 md:hidden">
           <Button asLink href="/companies" variant="outline" className="w-full">
             View Complete Ecosystem
           </Button>
        </div>
      </SectionWrapper>

      {/* Pinned Cinematic Narrative (CSS sticky alternative for smooth mobile) */}
      <SectionWrapper theme="dark" className="min-h-screen flex items-center overflow-visible py-0 md:py-0 relative">
        <div className="absolute inset-0 bg-paper-texture opacity-10 mix-blend-overlay pointer-events-none"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">

           <div className="hidden md:flex flex-col justify-center border-r border-white/10 pr-16 sticky top-0 h-screen">
              <VerticalJapaneseLabel text="安全性への取り組み" delay={0.2} className="absolute left-0 text-white/20" />
              <div className="text-[var(--accent)] font-sans text-xs tracking-widest uppercase mb-6">Research & Safety</div>
              <h2 className="text-5xl lg:text-6xl font-serif tracking-tight text-white leading-[1.1] text-shadow-premium">
                Pushing humanity forward for a better, safer future, now.
              </h2>
           </div>

           <div className="flex flex-col justify-center py-32 md:py-0 md:pl-24 space-y-32">

              <motion.div
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, margin: "-100px" }}
                 transition={{ duration: 0.8 }}
                 className="space-y-6"
              >
                 <div className="text-4xl font-serif text-white">01. Architecting Trust</div>
                 <p className="font-sans text-white/60 leading-relaxed text-sm">
                   Trust is not inherited; it is engineered. Through rigorous architectural choices, we ensure our subcompanies prioritize verification over velocity, and safety over scale.
                 </p>
              </motion.div>

              <motion.div
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, margin: "-100px" }}
                 transition={{ duration: 0.8 }}
                 className="space-y-6"
              >
                 <div className="text-4xl font-serif text-white">02. Computational Restraint</div>
                 <p className="font-sans text-white/60 leading-relaxed text-sm">
                   We avoid the gravity well of unchecked parameter scaling. IDLE represents our commitment to CPU-based deterministic logic—proving that intelligence can be highly capable without becoming opaque.
                 </p>
              </motion.div>

              <motion.div
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, margin: "-100px" }}
                 transition={{ duration: 0.8 }}
                 className="space-y-6"
              >
                 <div className="text-4xl font-serif text-white">03. The Editorial Future</div>
                 <p className="font-sans text-white/60 leading-relaxed text-sm">
                   Technology should feel like a premium publication: curated, deeply intentional, and free from noise. We apply museum-level whitespace to code, culture, and product.
                 </p>
              </motion.div>

              <div className="pt-8">
                <Button asLink href="/research" variant="outline" className="border-white/20 text-white hover:bg-white hover:text-black hover:border-white">
                  Read our Safety Papers
                </Button>
              </div>

           </div>
        </div>
      </SectionWrapper>
    </div>
  );
}