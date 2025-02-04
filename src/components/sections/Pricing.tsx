import { motion } from 'framer-motion';
import { pricingTiers } from '@/data/pricing';
import { PricingCard } from '../ui/PricingCard';

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold mb-4">Let's Work Together!</h1>

          {/*<h2 className="text-3xl font-bold mb-4">Our Solutions</h2>*/}
          {/*<p className="text-muted-foreground max-w-2xl mx-auto mb-8">*/}
          {/*  Choose the perfect solution for your project needs*/}
          {/*</p>*/}
        </motion.div>

        <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <div key={tier.id} className="flex-1 min-w-0 w-full md:max-w-[480px]">
              <PricingCard tier={tier} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}