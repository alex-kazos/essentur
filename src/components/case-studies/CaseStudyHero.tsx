import { motion } from 'framer-motion';
import { Shield, Users, Clock } from 'lucide-react';

export function CaseStudyHero() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-black">
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.2) 0%, transparent 50%)`
          }}
        />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">AgeCheck Spotter</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            If your business sells age-restricted products—whether it's alcohol, tobacco, or any adult product—you know the importance of making sure your customers are the right age.

But how much time are you wasting on checking IDs manually?

For most businesses, manually verifying someone's age takes time, creates long lines, and can lead to mistakes. These delays frustrate customers, and sometimes human error can get you into legal trouble.
          </p>

          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-accent" />
              <span>Percentage-based verification</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-accent" />
              <span>Human-centric Automation</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent" />
              <span>3s Average Check</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="aspect-video rounded-xl overflow-hidden border border-border"
        >
          <img
            src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80"
            alt="AgeCheck Spotter Interface"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}