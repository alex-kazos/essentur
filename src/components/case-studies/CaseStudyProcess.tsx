import { motion } from 'framer-motion';
import { FileSearch, Code, Database, LineChart } from 'lucide-react';

const phases = [
  {
    icon: FileSearch,
    title: 'Research & Planning',
    duration: '2 weeks',
    tasks: [
      'Market analysis',
      'Technical requirements gathering',
      'Compliance research',
      'Architecture planning'
    ]
  },
  {
    icon: Code,
    title: 'Development',
    duration: '6 weeks',
    tasks: [
      'Core AI model development',
      'API implementation',
      'Frontend integration',
      'Performance optimization'
    ]
  },
  {
    icon: Database,
    title: 'Testing & Deployment',
    duration: '3 weeks',
    tasks: [
      'Unit and integration testing',
      'Security audits',
      'Beta testing',
      'Production deployment'
    ]
  },
  {
    icon: LineChart,
    title: 'Monitoring & Optimization',
    duration: 'Ongoing',
    tasks: [
      'Performance monitoring',
      'User feedback collection',
      'Model refinement',
      'System optimization'
    ]
  }
];

export function CaseStudyProcess() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Development Process</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A detailed look at how we built and deployed AgeCheck Spotter
          </p>
        </motion.div>

        <div className="space-y-8">
          {phases.map((phase, index) => (
            <motion.div
              key={phase.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex flex-col md:flex-row gap-8 items-start"
            >
              <div className="md:w-1/3">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-accent/10 rounded-xl">
                    <phase.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold">{phase.title}</h3>
                    <p className="text-sm text-muted-foreground">{phase.duration}</p>
                  </div>
                </div>
              </div>
              
              <div className="md:w-2/3 bg-card p-6 rounded-xl border border-border">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {phase.tasks.map((task) => (
                    <li key={task} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                      <span className="text-sm">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}