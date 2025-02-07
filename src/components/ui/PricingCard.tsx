import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Github, Lightbulb } from 'lucide-react';
import { Button } from './Button';
import { useAuth } from '@/contexts/AuthContext';
import type { PricingTier } from '@/types';

interface PricingCardProps {
  tier: PricingTier;
  index: number;
}

export function PricingCard({ tier, index }: PricingCardProps) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleClick = () => {
    if (tier.id === 'custom') {
      // The button will be handled by Cal.com
      return;
    }

    if (tier.cta === 'Coming Soon') {
      return;
    }

    if (user) {
      if (tier.id === 'integration') {
        navigate('/custom-projects');
      } else if (tier.id === 'mvp') {
        navigate('/mvp30');
      }
    } else {
      navigate('/auth');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
      className="h-full w-full max-w-5xl mx-auto"
    >
      <div className="flex flex-col gap-12">
        {/* Header with description */}
        <div>
          <h3 className="text-3xl sm:text-4xl font-bold mb-6">{tier.name}</h3>
          <p className="text-lg text-muted-foreground leading-relaxed">{tier.description}</p>
        </div>

        {/* Features */}
        <div className="space-y-6">
          {tier.features.map((feature) => (
            <motion.div
              key={feature.id}
              className={`relative overflow-hidden rounded-3xl p-8 transition-colors duration-300 ${
                feature.icon === 'Code' 
                  ? 'bg-blue-500/10 hover:bg-blue-500/20' 
                  : 'bg-emerald-500/10 hover:bg-emerald-500/20'
              }`}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Background Icon */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 opacity-10">
                {feature.icon === 'Code' ? (
                  <Github className="w-48 h-48" />
                ) : (
                  <Lightbulb className="w-48 h-48" />
                )}
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row gap-6 items-start">
                <div className="flex-shrink-0">
                  {/*<div className={`px-5 py-2.5 rounded-xl text-base font-medium ${*/}
                  {/*  feature.icon === 'Code' */}
                  {/*    ? 'bg-blue-500/10 text-blue-500' */}
                  {/*    : 'bg-emerald-500/10 text-emerald-500'*/}
                  {/*}`}>*/}
                  {/*  {feature.icon}*/}
                  {/*</div>*/}
                </div>
                <div>
                  <h4 className="text-xl sm:text-2xl font-semibold mb-3">{feature.title}</h4>
                  <p className="text-base sm:text-lg text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="w-full">
          {tier.id === 'custom' ? (
            <Button 
              data-cal-link="mvasilakis/essentur-intro"
              data-cal-namespace="essentur-intro"
              data-cal-config='{"layout":"month_view"}'
              className="w-full py-6 text-lg rounded-2xl"
            >
              {tier.cta}
            </Button>
          ) : (
            <Button
              data-cal-link="mvasilakis/essentur-intro"
              data-cal-namespace="essentur-intro"
              data-cal-config='{"layout":"month_view"}'
              className="cursor-pointer"
              size="lg"
              className="w-full py-6 text-lg font-medium rounded-2xl bg-white hover:bg-white text-black"
            >
              {tier.cta}
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}