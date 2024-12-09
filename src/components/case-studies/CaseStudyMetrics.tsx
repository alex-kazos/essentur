import { motion } from 'framer-motion';
import { Code2, Laptop, Server } from 'lucide-react';

const technologies = [
  {
    title: 'Frontend',
    icon: Laptop,
    items: [
      'Vite',
      'React',
      'Tailwind CSS',
      'shadcn/ui',
      'Framer Motion'
    ]
  },
  {
    title: 'Backend',
    icon: Server,
    items: [
      'Flask',
      'OpenCV',
      'face-recognition',
      'NumPy',
      'SQLAlchemy'
    ]
  },
  {
    title: 'Development',
    icon: Code2,
    items: [
      'TypeScript',
      'Python',
      'Docker',
      'Git',
      'GitHub Actions'
    ]
  }
];

export function CaseStudyMetrics() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Built with Cutting-Edge Technology</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We used the latest tech to make sure AgeCheck Spotter is fast, reliable, and easy to integrate into your business
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-xl border border-border p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <tech.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold">{tech.title}</h3>
              </div>

              <ul className="space-y-3">
                {tech.items.map((item) => (
                  <motion.li
                    key={item}
                    className="flex items-center gap-2"
                    whileHover={{ x: 4 }}
                  >
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    <span className="text-sm">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-16 text-center"
        >
          <h3 className="text-xl font-semibold mb-4">Public Documentation and Project URL</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We believe in making our technology accessible. To help you implement AgeCheck Spotter or build your own version, we've created full documentation for this project.
          </p>
          <a 
            href="https://github.com/alex-kazos/age-check-spotter"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline mt-4 inline-block"
          >
            Explore the full AgeCheck Spotter documentation and source code here
          </a>
        </motion.div>
      </div>
    </section>
  );
}