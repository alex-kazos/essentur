import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useRef } from 'react';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';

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
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useHorizontalScroll({
    ref: scrollContainerRef,
    speed: 1.5
  });

  return (
    <section 
      id="sprints" 
      className="py-24 bg-black overflow-hidden"
    >
      <div className="h-screen flex flex-col justify-center">
        <div className="w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-left mb-16"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                See how we work and what you can expect. Results. Quick.
              </h1>
            </motion.div>
          </div>

          <div 
            ref={scrollContainerRef}
            className="w-full overflow-x-auto hide-scrollbar"
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              scrollBehavior: 'smooth'
            }}
          >
            <div className="flex gap-4 md:gap-6 lg:gap-8 px-4 md:px-[calc((100vw-1280px)/2)] min-w-max">
              {sprints.map((sprint, index) => (
                <motion.div
                  key={sprint.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    delay: index * 0.2,
                    duration: 0.4,
                    type: "spring",
                    stiffness: 100
                  }}
                  style={{
                    flex: '0 0 auto',
                    width: 'clamp(280px, calc(85vw - 2rem), 600px)',
                    '@media (min-width: 768px)': {
                      width: 'clamp(400px, calc(45vw - 2rem), 600px)'
                    }
                  }}
                  className="snap-start p-3"
                >
                  <motion.div 
                    className="h-full flex flex-col bg-card rounded-3xl border border-border overflow-hidden transition-colors duration-300 hover:border-accent/50"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="p-6 sm:p-8 lg:p-10 flex flex-col h-full">
                      <div className="mb-8 lg:mb-10">
                        <motion.div 
                          className="min-h-[3rem] sm:min-h-[4rem] flex items-center"
                          whileHover={{ x: 10 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <h3 className="text-2xl sm:text-3xl font-bold text-accent">
                            Sprint {sprint.id}
                          </h3>
                        </motion.div>
                        <div className="min-h-[3rem] sm:min-h-[4rem] flex items-center">
                          <h5 className="text-xl sm:text-2xl font-semibold">
                            {sprint.title}
                          </h5>
                        </div>
                      </div>

                      <div className="flex-grow">
                        <ul className="space-y-4 sm:space-y-6">
                          {sprint.features.map((feature) => (
                            <motion.li 
                              key={feature} 
                              className="flex items-start gap-3 sm:gap-4"
                              whileHover={{ x: 10 }}
                              transition={{ type: "spring", stiffness: 300 }}
                            >
                              <Check className="h-5 w-5 sm:h-6 sm:w-6 text-accent flex-shrink-0 mt-1" />
                              <span className="text-sm sm:text-base lg:text-lg">{feature}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
