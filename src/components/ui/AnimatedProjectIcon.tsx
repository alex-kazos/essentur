import { motion } from 'framer-motion';
import { LayoutDashboard, Activity, Boxes } from 'lucide-react';

const icons = {
  portal: LayoutDashboard,
  healthcare: Activity,
  default: Boxes
} as const;

type ProjectType = keyof typeof icons;

const pulseAnimation = {
  scale: [1, 1.05, 1],
  opacity: [0.8, 1, 0.8],
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

const rotateAnimation = {
  rotate: [0, 360],
  transition: {
    duration: 20,
    repeat: Infinity,
    ease: "linear"
  }
};

const iconAnimation = {
  scale: [1, 1.1, 1],
  transition: {
    duration: 1.5,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

interface AnimatedProjectIconProps {
  type: ProjectType;
  className?: string;
}

export function AnimatedProjectIcon({ type, className = '' }: AnimatedProjectIconProps) {
  const Icon = icons[type] || icons.default;

  return (
    <motion.div
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`relative p-6 rounded-2xl bg-accent/10 ${className}`}
    >
      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 bg-accent/5 rounded-2xl"
        animate={pulseAnimation}
      />
      
      {/* Rotating ring */}
      <motion.div
        className="absolute inset-0 border-2 border-accent/20 rounded-2xl"
        animate={rotateAnimation}
      />
      
      {/* Icon */}
      <motion.div
        animate={iconAnimation}
        whileHover={{ scale: 1.2 }}
        transition={{ duration: 0.2 }}
      >
        <Icon className="h-12 w-12 text-accent relative z-10" />
      </motion.div>
    </motion.div>
  );
}