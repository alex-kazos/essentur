import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import { ProjectCard } from '../ui/ProjectCard';

export const Portfolio = () => {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Our Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover how we've helped businesses transform their ideas into successful products
          </p>
        </motion.div>

        <div className="flex flex-wrap -mx-4">
          {projects.map((project, index) => (
              <div key={project.id} className="w-full md:w-1/2 px-4 mb-8">
                <ProjectCard project={project} index={index}/>
              </div>
          ))}
        </div>
      </div>
    </section>
  );
}