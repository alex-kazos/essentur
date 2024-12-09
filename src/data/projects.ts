export const projects = [
  {
    id: '1',
    title: 'Our Website',
    type: 'portal',
    description: 'As an AI-first product studio, we applied our expertise to create our own website, powered by a custom CMS designed and maintained entirely in-house. This approach allowed us to reduce costs, ensure full control over customizations, and present our solutions in a visually compelling way.',
    technologies: ['React', 'TypeScript', 'Supabase', 'TailwindCSS'],
    testimonial: null,
    results: [
      'Custom CMS with real-time updates',
      'Seamless content management workflow'
    ],
    caseStudy: false
  },
  {
    id: '2',
    title: 'AgeCheck Spotter',
    type: 'healthcare',
    description: 'An AI-driven age verification system that helps businesses automate compliance checks. Fast, accurate, and works with your existing setup.',
    technologies: ['Computer Vision', 'Machine Learning', 'React', 'Node.js'],
    testimonial: null,
    results: [
      '3s average verification time',
      '>65% reduction in checkout time'
    ],
    caseStudy: true
  }
] as const;