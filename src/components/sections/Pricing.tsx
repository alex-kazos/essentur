import { motion } from 'framer-motion';
import { pricingTiers } from '@/data/pricing';
import { PricingCard } from '../ui/PricingCard';

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-24 lg:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16 sm:mb-20"
        >
          <h2 className="text-5xl font-bold mb-4">Let's Work Together!</h2>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <PricingCard key={tier.id} tier={tier} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}