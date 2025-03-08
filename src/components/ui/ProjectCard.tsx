import { motion } from 'framer-motion';
import { Code2, Users } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './Button';
import { AnimatedProjectIcon } from './AnimatedProjectIcon';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Determine if we're currently viewing this project's detail page
  const isDetailView = 
    (project.id === '2' && location.pathname === '/age-check-spotter') || 
    (project.id === '1' && location.pathname === '/essentur-website');

  const handleViewCaseStudy = () => {
    if (project.id === '2') { // AgeCheck Spotter
      navigate('/age-check-spotter', {
        state: { scrollToTop: true },
      });
    } else if (project.id === '1') { // Essentur Website
      navigate('/essentur-website', {
        state: { scrollToTop: true },
      });
    }
  };

  return (
      <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          transition={{delay: index * 0.2}}
          whileHover={{y: -5}}
          className="bg-card rounded-xl overflow-hidden border border-border group h-full flex flex-col relative"
      >
        <div className="relative p-6 flex-1 flex flex-col">
          <div className="flex flex-col sm:flex-row gap-6 flex-1">
            <div className="flex-shrink-0">
              <AnimatedProjectIcon type={project.type}/>
            </div>

            <motion.div
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                transition={{delay: 0.3}}
                className="flex-1 flex flex-col"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                {project.caseStudy && (
                    <span className="px-2 py-1 text-xs font-medium bg-accent/10 text-accent rounded-lg">
                  Case Study
                </span>
                )}
              </div>
              <p className="text-muted-foreground mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech) => (
                    <span
                        key={tech}
                        className="px-2 py-1 text-sm bg-accent/10 text-accent rounded-lg"
                    >
                  {tech}
                </span>
                ))}
              </div>

              <div className="space-y-2">
                {project.results.map((result) => (
                    <motion.div
                        key={result}
                        className="flex items-center gap-2"
                        whileHover={{x: 5}}
                    >
                      <Users className="h-4 w-4 text-accent"/>
                      <span className="text-sm">{result}</span>
                    </motion.div>
                ))}
              </div>

              <div className="mt-auto pt-6">
                {!isDetailView && (
                  <Button
                      className="flex items-center gap-2 group w-auto justify-center px-3 py-1 text-sm"
                      onClick={handleViewCaseStudy}
                  >
                    <Code2 className="h-4 w-4 transition-transform group-hover:scale-110" />
                    View Case Study
                  </Button>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
  );
}