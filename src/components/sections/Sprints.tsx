import { motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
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

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = container.clientWidth * 0.8; // Scroll 80% of the container width
    const targetScroll = container.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
    
    container.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    });
  };

  return (
    <section 
      id="sprints" 
      className="min-h-[100svh] flex items-center bg-black overflow-hidden py-8 sm:py-12 lg:py-16"
    >
      <div className="w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-left mb-8 sm:mb-10 lg:mb-12"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              See how we work and what you can expect. Results. Quick.
            </h1>
          </motion.div>
        </div>

        <div className="relative max-w-[100vw]">
          <div
            ref={scrollContainerRef}
            className="w-full overflow-hidden scrollbar-hide"
            style={{
              scrollBehavior: 'smooth',
              msOverflowStyle: 'none',
              scrollbarWidth: 'none',
              '::-webkit-scrollbar': {
                display: 'none'
              }
            }}
          >
            <div className="flex gap-3 sm:gap-4 md:gap-6 lg:gap-8 px-3 sm:px-4 md:px-[calc((100vw-1280px)/2)] min-w-max">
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
                    width: 'clamp(240px, calc(85vw - 2rem), 500px)',
                    '@media (min-width: 640px)': {
                      width: 'clamp(280px, calc(75vw - 2rem), 500px)'
                    },
                    '@media (min-width: 768px)': {
                      width: 'clamp(320px, calc(45vw - 2rem), 500px)'
                    },
                    '@media (min-width: 1024px)': {
                      width: 'clamp(380px, calc(40vw - 2rem), 500px)'
                    }
                  }}
                  className="snap-start p-2 sm:p-3"
                >
                  <motion.div 
                    className="h-full flex flex-col bg-card rounded-2xl sm:rounded-3xl border border-border overflow-hidden transition-colors duration-300 hover:border-accent/50"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="p-4 sm:p-5 md:p-6 lg:p-8 flex flex-col h-full">
                      <div className="mb-4 sm:mb-6 lg:mb-8">
                        <div className="min-h-[2.5rem] sm:min-h-[3rem] flex items-center">
                          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-accent">
                            Sprint {sprint.id}
                          </h3>
                        </div>
                        <div className="min-h-[2.5rem] sm:min-h-[3rem] flex items-center">
                          <h5 className="text-lg sm:text-xl md:text-2xl font-semibold">
                            {sprint.title}
                          </h5>
                        </div>
                      </div>

                      <div className="flex-grow">
                        <ul className="space-y-2.5 sm:space-y-3 md:space-y-4">
                          {sprint.features.map((feature) => (
                            <li 
                              key={feature} 
                              className="flex items-start gap-2 sm:gap-3 md:gap-4"
                            >
                              <Check className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-accent flex-shrink-0 mt-1" />
                              <span className="text-xs sm:text-sm md:text-base lg:text-lg">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center mt-6 sm:mt-8 gap-2 sm:gap-3">
            <button
              onClick={() => scroll('left')}
              className="p-2 sm:p-3 bg-accent hover:bg-accent/80 rounded-full text-black transition-colors"
              aria-label="Previous sprint"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 sm:p-3 bg-accent hover:bg-accent/80 rounded-full text-black transition-colors"
              aria-label="Next sprint"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
