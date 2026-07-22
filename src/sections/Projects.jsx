import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

// Placeholders for future data
const projectsPlaceholder = [
  { id: 1, title: 'Project Title One' },
  { id: 2, title: 'Project Title Two' },
  { id: 3, title: 'Project Title Three' }
];

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading 
        title="Featured Projects" 
        subtitle="Some of my recent work that showcases my skills and passion for development."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {projectsPlaceholder.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="h-full flex flex-col p-0 overflow-hidden group">
              {/* Image Placeholder */}
              <div className="relative aspect-video bg-white/5 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60 z-10"></div>
                <div className="w-full h-full flex items-center justify-center text-text-secondary group-hover:scale-105 transition-transform duration-500">
                  <span className="text-4xl">🖼️</span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-text-main mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-text-secondary text-sm mb-6 flex-grow">
                  A brief description of the project goes here. It should explain the purpose, features, and the problem it solves.
                </p>
                
                {/* Tech Badges Placeholder */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {['React', 'Tailwind', 'Node.js'].map((tech, i) => (
                    <span key={i} className="text-xs font-medium px-2 py-1 bg-white/5 text-accent rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Actions */}
                <div className="flex items-center gap-3 mt-auto">
                  <Button variant="secondary" size="sm" className="flex-1 gap-2">
                    <FaGithub size={16} />
                    Code
                  </Button>
                  <Button variant="primary" size="sm" className="flex-1 gap-2">
                    <ExternalLink size={16} />
                    Demo
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
