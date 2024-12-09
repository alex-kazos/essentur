import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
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
      className="h-full flex flex-col bg-card rounded-3xl border border-border overflow-hidden"
    >
      <div className="p-6 sm:p-8 flex flex-col h-full">
        <div className="mb-8">
          <h3 className="text-xl sm:text-2xl font-bold mb-4">{tier.name}</h3>
          <div className="flex items-baseline mb-4">
            <span className="text-3xl sm:text-4xl font-bold">{tier.price}</span>
          </div>
          <div className="inline-flex px-3 py-1 rounded-full bg-accent/10 text-accent text-sm mb-2">
            {tier.timeline}
          </div>
          <p className="text-muted-foreground mt-4 text-sm sm:text-base">{tier.description}</p>
        </div>

        <div className="flex-grow">
          <ul className="space-y-4 mb-8">
            {tier.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base">{feature}</span>
              </li>
            ))}
          </ul>

          {tier.additionalInfo && (
            <p className="text-sm text-accent mb-8">{tier.additionalInfo}</p>
          )}
        </div>

        <div className="mt-auto">
          {tier.id === 'custom' ? (
            <Button 
              data-cal-link="mvasilakis/essentur-intro"
              data-cal-namespace="essentur-intro"
              data-cal-config='{"layout":"month_view"}'
              className="w-full rounded-xl py-4 sm:py-6 text-base sm:text-lg font-medium cursor-pointer"
            >
              {tier.cta}
            </Button>
          ) : (
            <Button 
              onClick={handleClick}
              className={`w-full rounded-xl py-4 sm:py-6 text-base sm:text-lg font-medium ${
                tier.cta === 'Coming Soon' 
                  ? 'bg-black/50 text-muted-foreground cursor-not-allowed hover:bg-black/50'
                  : ''
              }`}
              disabled={tier.cta === 'Coming Soon'}
            >
              {tier.cta}
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}