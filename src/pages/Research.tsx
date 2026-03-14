import { motion } from 'framer-motion';
import { PageHero } from '../components/ui/PageHero';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { BrushDivider } from '../components/ui/BrushDivider';
import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { cn } from '../lib/utils';

interface ResearchCardProps {
  title: string;
  category: string;
  date: string;
  excerpt: string;
  featured?: boolean;
}

function ResearchCard({ title, category, date, excerpt, featured = false }: ResearchCardProps) {
  return (
    <Link to="#" className={cn(
      "group block border-[var(--border)] transition-all duration-300 hover:bg-[var(--surface)] p-8",
      featured ? "border-2 md:col-span-2 bg-[var(--surface)]/50" : "border"
    )}>
      <div className="flex justify-between items-start mb-6">
        <div className="text-xs font-sans tracking-widest uppercase opacity-40">{category}</div>
        <div className="text-xs font-sans tracking-widest uppercase opacity-40">{date}</div>
      </div>

      <h3 className={cn("font-serif mb-4 group-hover:text-[var(--accent)] transition-colors", featured ? "text-3xl md:text-4xl" : "text-xl md:text-2xl")}>
        {title}
      </h3>

      <p className="font-sans text-sm opacity-70 leading-relaxed mb-8">
        {excerpt}
      </p>

      <div className="flex items-center gap-2 text-xs font-sans tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
        <span>Read Paper</span>
        <ArrowRight className="w-4 h-4" />
      </div>
    </Link>
  );
}

export function Research() {
  return (
    <div className="w-full">
      <PageHero
        headline="Research as responsibility."
        subheadline="At Astroyds, we treat safety research as the prerequisite for progress. We publish our findings on computational ethics, deterministic logic, and cryptographically verified networks."
        japaneseTitle="研究と安全性"
        className="pb-16"
      />

      <SectionWrapper theme="default" className="py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <ResearchCard
            title="The Deterministic Imperative: Replacing Statistical Guesswork in Mission-Critical Systems"
            category="Computation"
            date="Oct 2026"
            excerpt="An architectural breakdown of the IDLE engine, demonstrating how discarding floating-point parameter estimation in favor of structured CPU logic guarantees a 0% hallucination rate without compromising capability."
            featured={true}
          />

          <ResearchCard
            title="Cryptographic Lineage in the Era of Infinite Synthesis"
            category="Verification"
            date="Aug 2026"
            excerpt="Detailing the BulletPROOF protocol: how distributed consensus and zero-knowledge proofs can create an editorial firewall against synthetic media."
          />

          <ResearchCard
            title="Flow State as a Quantifiable Metric in IDE Architecture"
            category="Developer Systems"
            date="Jun 2026"
            excerpt="Analyzing the cognitive load of configuration vs. creation. The foundational research that led to RIFT's zero-config, insta-compile paradigm."
          />

          <ResearchCard
            title="The Ma (間) Protocol: Meaningful Empty Space in API Design"
            category="Design Systems"
            date="Apr 2026"
            excerpt="Applying ancient Japanese architectural principles to modern API structures. Why stripping away functionality paradoxically increases system utility."
          />

          <ResearchCard
            title="Energy Density of Deterministic Logic vs. LLM Matrix Multiplication"
            category="Sustainability"
            date="Jan 2026"
            excerpt="A comprehensive energy audit revealing that IDLE operations require 98% less joules per complex query compared to equivalent foundational models."
          />

        </div>
      </SectionWrapper>

      <BrushDivider />

      <SectionWrapper theme="surface" className="py-32" id="safety">
         <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4 mb-16">
               <div className="text-xs font-sans tracking-widest uppercase opacity-40">Open Source Protocol</div>
               <h2 className="text-4xl font-serif">The Astroyds Safety Standard (A.S.S.)</h2>
               <p className="font-sans text-sm opacity-70 leading-relaxed max-w-2xl mx-auto">
                 We have open-sourced our internal auditing framework for deterministic computation. It is available for any enterprise to implement.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               {[
                  { label: "Core Principles PDF", size: "2.4 MB" },
                  { label: "Logic Verification Matrix", size: "1.1 MB" },
                  { label: "Deployment Guidelines", size: "4.8 MB" }
               ].map((doc, i) => (
                  <motion.div
                     key={i}
                     initial={{ opacity: 0, y: 10 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.1 }}
                     className="border border-[var(--border)] p-6 bg-[var(--background)] hover:border-[var(--foreground)] transition-colors cursor-pointer group flex flex-col justify-between"
                  >
                     <div className="mb-8">
                        <Download className="w-5 h-5 opacity-40 mb-4 group-hover:text-[var(--accent)] group-hover:opacity-100 transition-colors" />
                        <div className="font-serif text-lg">{doc.label}</div>
                     </div>
                     <div className="text-xs font-sans tracking-widest opacity-40 uppercase">{doc.size}</div>
                  </motion.div>
               ))}
            </div>
         </div>
      </SectionWrapper>
    </div>
  );
}