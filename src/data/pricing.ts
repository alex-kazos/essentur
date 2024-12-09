export const pricingTiers = [
  {
    id: 'integration',
    name: 'Product Integration',
    price: '$2,990',
    timeline: 'Average integration timeline: 1-2 weeks',
    description: 'Seamlessly integrate our AI solutions with your existing systems through our async collaboration platform, with optional meetings when needed.',
    features: [
      'Custom API development',
      'Real-time sync',
      '24/7 monitoring',
      'Optional video calls'
    ],
    cta: 'Coming Soon'
  },
  {
    id: 'custom',
    name: 'Product Development',
    price: 'Custom',
    timeline: 'MVP under 30 business days',
    description: 'Build a fully customized, production-ready product tailored to your specific needs with our experienced team.',
    features: [
      'Product Strategy Consulting',
      'Business Case Development',
      'Full-stack development',
      'Custom UI Design',
      'Scalable infrastructure',
      'Weekly alignment meetings (Optional)',
      'Available Support Options'
    ],
    cta: 'Book a 30\' Call'
  }
] as const;