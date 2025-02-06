export const pricingTiers = [
  {
    id: 'speed',
    name: 'We Value Speed',
    description: 'At Essentur, speed is key. After the Strategy Kick-off, we keep things moving by communicating primarily through Slack, sharing updates every two days and making quick decisions together. We deliver results without delay.',
    features: [
      {
        id: 'code',
        icon: 'Code',
        title: 'Final deliverable includes code in GitHub',
        description: 'and access to third-party platforms.'
      },
      {
        id: 'mvp',
        icon: 'MVP',
        title: 'We guarantee delivery within 30 days',
        description: 'including revisions that don\'t alter the core scope.'
      }
    ],
    cta: 'Book a 15\' Discovery Call to Kick Things off!'
  }
] as const;