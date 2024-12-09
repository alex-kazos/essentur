import { motion } from 'framer-motion';
import { Brain, Zap, Shield, Users } from 'lucide-react';

const strategies = [
  {
    icon: Brain,
    title: 'AI-First Approach',
    description: 'Leveraging cutting-edge computer vision and machine learning models for real-time age estimation with high accuracy.',
    points: [
      'Custom-trained neural networks',
      'Real-time processing optimization',
      'Continuous model improvement'
    ]
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    description: 'Engineered for speed without compromising accuracy, ensuring seamless integration into existing workflows.',
    points: [
      'Edge computing implementation',
      'Parallel processing architecture',
      'Optimized API response times'
    ]
  },
  {
    icon: Shield,
    title: 'Compliance & Security',
    description: 'Built with privacy and regulatory compliance at its core, ensuring safe and legal operation.',
    points: [
      'GDPR compliance by design',
      'Data encryption at rest and in transit',
      'Regular security audits'
    ]
  },
  {
    icon: Users,
    title: 'User Experience',
    description: 'Designed for minimal friction while maintaining robust verification standards.',
    points: [
      'Intuitive verification flow',
      'Clear user feedback',
      'Multi-platform support'
    ]
  }
];

export function StrategyBreakdown() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Strategy Breakdown</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our comprehensive approach to solving age verification challenges
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {strategies.map((strategy, index) => (
            <motion.div
              key={strategy.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card p-8 rounded-xl border border-border"
            >
              <strategy.icon className="h-8 w-8 text-accent mb-4" />
              <h3 className="text-xl font-bold mb-3">{strategy.title}</h3>
              <p className="text-muted-foreground mb-6">{strategy.description}</p>
              <ul className="space-y-3">
                {strategy.points.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    <span className="text-sm">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}