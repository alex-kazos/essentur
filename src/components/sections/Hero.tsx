import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Box, Globe, LayoutDashboard, LineChart, MessageSquare, Users, Building2, Store, Smartphone } from 'lucide-react';
import { Button } from '../ui/Button';

const categories = [
  {
    id: 'micro-apps',
    title: 'Plug-in Micro Apps',
    icon: Box,
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'web-apps',
    title: 'Web Apps',
    icon: Globe,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'dashboards',
    title: 'Custom Dashboards',
    icon: LayoutDashboard,
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'analytics',
    title: 'AI-Powered Analytics',
    icon: LineChart,
    color: 'from-orange-500 to-yellow-500'
  },
  {
    id: 'chatbots',
    title: 'Customer Service Chatbots',
    icon: MessageSquare,
    color: 'from-red-500 to-pink-500'
  },
  {
    id: 'crm',
    title: 'CRM',
    icon: Users,
    color: 'from-indigo-500 to-purple-500'
  },
  {
    id: 'portals',
    title: 'Portals',
    icon: Building2,
    color: 'from-teal-500 to-green-500'
  },
  {
    id: 'marketplaces',
    title: 'Marketplaces',
    icon: Store,
    color: 'from-blue-500 to-indigo-500'
  },
  {
    id: 'consumer-app',
    title: 'Consumer App',
    icon: Smartphone,
    color: 'from-violet-500 to-fuchsia-500'
  }
];

export const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);

  const scrollToPricing = () => {
    const pricingSection = document.querySelector('#pricing');
    pricingSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-black">
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.2) 0%, transparent 50%)`,
            y
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]" />
      </div>
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12 sm:py-16 md:py-20">
        <div className="flex flex-col items-center justify-center space-y-6 xs:space-y-8 sm:space-y-10 md:space-y-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/80 leading-[1.2] px-2"
          >
            AI-First Product Studio
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base xs:text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-[1.6] px-4 sm:px-6 md:px-8"
          >
            Turn your ideas into a working product in just 30 days. AI-first, fast and built to scale your business affordably. Prefer ready-made tools? We've got you covered—no wasted time, just smarter growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <Button 
              size="lg" 
              className="group text-sm xs:text-base sm:text-lg rounded-full px-6 xs:px-8 sm:px-10 py-4 xs:py-5 sm:py-6"
              onClick={scrollToPricing}
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4 xs:h-5 xs:w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>

        {/* Category Slider - Optimized for Mobile */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-12 xs:mt-16 sm:mt-20 lg:mt-24 w-full overflow-hidden"
        >
          <div className="flex gap-3 xs:gap-4 sm:gap-8 overflow-hidden">
            <motion.div 
              animate={{ x: [0, '-100%'] }}
              transition={{ 
                duration: 100,
                repeat: Infinity,
                ease: "linear",
                repeatType: "loop"
              }}
              className="flex gap-3 xs:gap-4 sm:gap-8 min-w-max"
            >
              {[...categories, ...categories].map((category, index) => (
                <div 
                  key={`${category.id}-${index}`}
                  className="relative w-28 xs:w-36 sm:w-64 h-20 xs:h-24 sm:h-32 rounded-xl xs:rounded-2xl overflow-hidden group"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                  <div className="relative h-full flex flex-col items-center justify-center p-2 xs:p-3 sm:p-4 md:p-6 bg-black/50 backdrop-blur-sm">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="mb-1 xs:mb-2 sm:mb-3"
                    >
                      <category.icon className="h-4 w-4 xs:h-5 xs:w-5 sm:h-8 sm:w-8 text-white" />
                    </motion.div>
                    <p className="text-xs xs:text-sm sm:text-base font-medium text-white text-center leading-tight truncate max-w-full">{category.title}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};