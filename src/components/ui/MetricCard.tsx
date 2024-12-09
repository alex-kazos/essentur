import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  metric: {
    label: string;
    value: string;
    icon: LucideIcon;
    description: string;
  };
  index: number;
}

export const MetricCard = ({ metric, index }: MetricCardProps) => {
  const { icon: Icon, label, value, description } = metric;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
      className="relative p-6 bg-card rounded-xl border border-border"
    >
      <div className="flex items-center justify-between mb-4">
        <Icon className="h-8 w-8 text-accent" />
        <motion.span 
          className="text-3xl font-bold"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.3 }}
        >
          {value}
        </motion.span>
      </div>
      <h3 className="text-lg font-semibold mb-2">{label}</h3>
      <p className="text-muted-foreground">{description}</p>
    </motion.div>
  );
};