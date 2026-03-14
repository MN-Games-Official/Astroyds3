import { PageHero } from '../components/ui/PageHero';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { CompanyCard } from '../components/ui/CompanyCard';

export function Companies() {
  return (
    <div className="w-full bg-[var(--background)]">
      <PageHero
        headline="A portfolio of foundational ventures."
        subheadline="Astroyds operates a deeply curated ecosystem of specialized technology companies. Each venture is built on the same architectural principles: extreme safety, comprehensible logic, and premium design."
        japaneseTitle="企業群"
      />

      <SectionWrapper theme="default" className="py-24 pt-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

          <CompanyCard
            title="IDLE"
            category="Compute Engine"
            description="Intelligence, re-engineered for safety and efficiency. IDLE is a CPU-based foundational logic engine built to replace opaque AI with deterministic, comprehensible, and immense computational power."
            href="/companies/idle"
            kanji="知性"
            className="md:col-span-2 lg:col-span-1 lg:h-[60vh]"
          />

          <CompanyCard
            title="RIFT"
            category="Developer Flow"
            description="Development without the drag. RIFT is a frictionless programming experience engineered to eliminate boilerplate, accelerate creation, and restore the sheer joy of building software."
            href="/companies/rift"
            kanji="流動"
            className="lg:col-span-1 lg:h-[60vh]"
          />

          <CompanyCard
            title="BulletPROOF"
            category="Verification Network"
            description="Verifying the world, before the world reacts. In an era of infinite noise, BulletPROOF is the ultimate trust engine, leveraging deterministic logic to evaluate, verify, and secure truth."
            href="/companies/bulletproof"
            kanji="真実"
            className="md:col-span-2 lg:col-span-2 lg:h-[50vh]"
          />

        </div>
      </SectionWrapper>
    </div>
  );
}