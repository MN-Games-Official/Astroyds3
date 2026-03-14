import { motion } from 'framer-motion';
import { PageHero } from '../components/ui/PageHero';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { Button } from '../components/ui/Button';

export function Contact() {
  return (
    <div className="w-full">
      <PageHero
        headline="Begin the dialogue."
        subheadline="We collaborate with visionaries, institutions, and enterprises that share our commitment to safety, truth, and foundational architecture."
        japaneseTitle="お問い合わせ"
        className="pb-16"
      />

      <SectionWrapper theme="default" className="py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 max-w-6xl mx-auto">

          <div className="lg:col-span-5 space-y-16 lg:pr-12">
             <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
             >
                <div className="text-xs font-sans tracking-widest uppercase opacity-40">Headquarters</div>
                <h3 className="font-serif text-2xl">Astroyds Holding Corp.</h3>
                <p className="font-sans text-sm opacity-70 leading-relaxed">
                  100 Innovation Plaza, Suite 400<br/>
                  San Francisco, CA 94105<br/>
                  United States
                </p>
                <div className="pt-4 text-xs font-sans tracking-widest uppercase opacity-40">
                  hello@astroyds.com
                </div>
             </motion.div>

             <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-6"
             >
                <div className="text-xs font-sans tracking-widest uppercase opacity-40">Direct Lines</div>
                <ul className="space-y-4 font-serif text-lg">
                   <li><a href="mailto:press@astroyds.com" className="hover:text-[var(--accent)] transition-colors flex justify-between border-b border-[var(--border)] pb-2">Press & Media <span className="text-xs font-sans tracking-widest uppercase opacity-40 mt-1">press@</span></a></li>
                   <li><a href="mailto:research@astroyds.com" className="hover:text-[var(--accent)] transition-colors flex justify-between border-b border-[var(--border)] pb-2">Safety Research <span className="text-xs font-sans tracking-widest uppercase opacity-40 mt-1">research@</span></a></li>
                   <li><a href="mailto:partners@astroyds.com" className="hover:text-[var(--accent)] transition-colors flex justify-between border-b border-[var(--border)] pb-2">Enterprise Integration <span className="text-xs font-sans tracking-widest uppercase opacity-40 mt-1">partners@</span></a></li>
                </ul>
             </motion.div>
          </div>

          <div className="lg:col-span-7 lg:pl-12 lg:border-l lg:border-[var(--border)] relative">
             <motion.form
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-8 bg-[var(--surface)] p-8 md:p-12 border border-[var(--border)]"
                onSubmit={(e) => e.preventDefault()}
             >
                <h2 className="font-serif text-3xl mb-12">Submit an Inquiry</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-sans tracking-widest uppercase opacity-40">Full Name</label>
                      <input
                         type="text"
                         id="name"
                         className="w-full bg-transparent border-b border-[var(--border)] py-3 px-0 text-[var(--foreground)] font-serif focus:outline-none focus:border-[var(--foreground)] transition-colors"
                         placeholder="Jane Doe"
                      />
                   </div>
                   <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-sans tracking-widest uppercase opacity-40">Email Address</label>
                      <input
                         type="email"
                         id="email"
                         className="w-full bg-transparent border-b border-[var(--border)] py-3 px-0 text-[var(--foreground)] font-serif focus:outline-none focus:border-[var(--foreground)] transition-colors"
                         placeholder="jane@company.com"
                      />
                   </div>
                </div>

                <div className="space-y-2">
                   <label htmlFor="inquiry" className="text-xs font-sans tracking-widest uppercase opacity-40">Nature of Inquiry</label>
                   <select
                      id="inquiry"
                      className="w-full bg-transparent border-b border-[var(--border)] py-3 px-0 text-[var(--foreground)] font-serif focus:outline-none focus:border-[var(--foreground)] transition-colors appearance-none cursor-pointer"
                   >
                      <option className="bg-[var(--background)]">General Partnership</option>
                      <option className="bg-[var(--background)]">IDLE Enterprise Deployment</option>
                      <option className="bg-[var(--background)]">RIFT Developer Preview</option>
                      <option className="bg-[var(--background)]">BulletPROOF API Access</option>
                      <option className="bg-[var(--background)]">Press Interview</option>
                   </select>
                </div>

                <div className="space-y-2">
                   <label htmlFor="message" className="text-xs font-sans tracking-widest uppercase opacity-40">Message</label>
                   <textarea
                      id="message"
                      rows={4}
                      className="w-full bg-transparent border-b border-[var(--border)] py-3 px-0 text-[var(--foreground)] font-serif focus:outline-none focus:border-[var(--foreground)] transition-colors resize-none"
                      placeholder="Detail your request..."
                   ></textarea>
                </div>

                <div className="pt-8">
                   <Button type="submit" variant="primary" className="w-full md:w-auto">
                     Transmit Request
                   </Button>
                </div>
             </motion.form>
          </div>

        </div>
      </SectionWrapper>
    </div>
  );
}