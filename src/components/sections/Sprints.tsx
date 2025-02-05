import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface SprintCard {
  id: number;
  title: string;
  features: string[];
}

const sprints: SprintCard[] = [
  {
    id: 1,
    title: 'Product Strategy',
    features: [
      '1-hour session to define scope, priorities & business alignment',
      'Get a Project Cost Estimate & detailed roadmap'
    ]
  },
  {
    id: 2,
    title: 'Product Design',
    features: [
      'Craft user-friendly designs aligned with your brand',
      'Ensure intuitive navigation, smooth user flows & cross-device accessibility'
    ]
  },
  {
    id: 3,
    title: 'Web App Development',
    features: [
      'Build high-performance web apps from designs',
      'Integrate databases, analytics & payment systems',
      'Refine code for scalability, security & performance'
    ]
  },
  {
    id: 4,
    title: 'AI API Integration',
    features: [
      'Connect with OpenAI, Anthropic, Gemini & more',
      'Implement data encryption & privacy protection'
    ]
  }
];

export function Sprints() {
  return (
    <section id="sprints" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-left mb-16"
        >
          <h1 className="text-6xl font-bold mb-4">
            See how we work and what you can expect. Results. Quick.
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {sprints.map((sprint, index) => (
            <motion.div
              key={sprint.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="h-full flex flex-col bg-card rounded-3xl border border-border overflow-hidden"
            >
            <div className="p-6 sm:p-8 flex flex-col h-full">
              <div className="mb-8">
                <div className="min-h-[4rem] flex items-center">
                  <h3 className="text-2xl font-bold">
                    Sprint {sprint.id}
                  </h3>
                </div>
                <div className="min-h-[4rem] flex items-center">
                  <h5 className="text-xl font-semibold">
                    {sprint.title}
                  </h5>
                </div>
              </div>

                <div className="flex-grow">
                  <ul className="space-y-4">
                    {sprint.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm sm:text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
