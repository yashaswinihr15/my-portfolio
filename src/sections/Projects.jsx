import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import noteverseImg from '../assets/noteverse.png';
import cicdImg from '../assets/cicd.png';
import hostelhubImg from '../assets/hostelhub.png';

const projectsList = [
  { 
    id: 1, 
    title: 'NoteVerse AI',
    desc: 'An AI-powered educational tool for generating summaries, flashcards, and quizzes from lecture materials.',
    tech: ['React', 'FastAPI', 'MongoDB', 'Groq API'],
    image: noteverseImg,
    codeLink: 'https://github.com/yashaswinihr15/NoteVerse-AI',
    demoLink: 'https://github.com/yashaswinihr15/NoteVerse-AI'
  },
  { 
    id: 2, 
    title: 'Portfolio Auto Deployment',
    desc: 'Automated CI/CD deployment pipeline for this portfolio utilizing Docker, Kubernetes, and Jenkins.',
    tech: ['Docker', 'Kubernetes', 'Jenkins', 'React'],
    image: cicdImg,
    codeLink: 'https://github.com/yashaswinihr15/portfolio-auto-deployment',
    demoLink: 'https://github.com/yashaswinihr15/portfolio-auto-deployment'
  },
  { 
    id: 3, 
    title: 'Hostel Management System',
    desc: 'A comprehensive web application to manage hostel administration, student allocation, and maintenance requests.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL'],
    image: hostelhubImg,
    codeLink: 'https://github.com/yashaswinihr15/Hostel-Management-System',
    demoLink: 'https://github.com/yashaswinihr15/Hostel-Management-System'
  }
];

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading 
        title="Featured Projects" 
        subtitle="Some of my recent work that showcases my skills and passion for development."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {projectsList.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
          >
            <Card className="h-full flex flex-col p-0 overflow-hidden group">
              {/* Image */}
              <div className="relative aspect-video bg-white/5 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60 z-10 pointer-events-none"></div>
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-text-main mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-text-secondary text-sm mb-6 flex-grow">
                  {project.desc}
                </p>
                
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-medium px-2 py-1 bg-white/5 text-accent rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Actions */}
                <div className="flex items-center gap-3 mt-auto">
                  <Button variant="secondary" size="sm" className="flex-1 gap-2" onClick={() => window.open(project.codeLink, '_blank')}>
                    <FaGithub size={16} />
                    Code
                  </Button>
                  <Button variant="primary" size="sm" className="flex-1 gap-2" onClick={() => window.open(project.demoLink, '_blank')}>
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
