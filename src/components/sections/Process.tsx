import { motion } from 'framer-motion';
import { MessageSquare, Lightbulb, Rocket } from 'lucide-react';

const steps = [
  {
    icon: Lightbulb,
    title: 'Define Product Scope',
    description: 'Schedule a call to discuss your vision and define the optimal scope for your product.'
  },
  {
    icon: MessageSquare,
    title: 'Access Our Slack',
    description: 'Get instant access to your dedicated Slack channel to work with our team and project updates.'
  },
  {
    icon: Rocket,
    title: 'Start Building',
    description: 'Begin the development process with our experienced team - no contracts, cancel anytime.'
  }
];

export function Process() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Our Simple Approach</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience hassle-free product development with our streamlined process
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="relative bg-card/50 p-8 rounded-3xl border border-border/50 hover:border-accent/50 transition-colors group w-full md:w-1/3"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="bg-black p-3 rounded-2xl border-2 border-accent">
                  <step.icon className="h-7 w-7 text-accent" />
                </div>
              </div>
              
              <div className="text-center mt-6">
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>

              <div className="absolute top-[45%] right-0 hidden md:block">
                {index < steps.length - 1 && (
                  <div className="w-8 h-0.5 bg-accent/20 translate-x-full" />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]" />
      </div>
    </section>
  );
}