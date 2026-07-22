import { motion } from 'framer-motion';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';
import { Code2, Layout, Database, Server, PenTool, Cloud } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: <Code2 className="text-primary" />,
    skills: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Python']
  },
  {
    title: 'Frontend',
    icon: <Layout className="text-accent" />,
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion']
  },
  {
    title: 'Backend',
    icon: <Server className="text-primary" />,
    skills: ['Node.js', 'Express', 'Django', 'REST APIs']
  },
  {
    title: 'Databases',
    icon: <Database className="text-accent" />,
    skills: ['MongoDB', 'Redis', 'Firebase', 'MySQL']
  },
  {
    title: 'Tools',
    icon: <PenTool className="text-primary" />,
    skills: ['Git', 'Webpack', 'Vite', 'Figma', 'Postman']
  },
  {
    title: 'DevOps',
    icon: <Cloud className="text-accent" />,
    skills: ['Docker', 'AWS', 'CI/CD', 'Vercel', 'Netlify']
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 12 }
  }
};

export function Skills() {
  return (
    <Section id="skills" className="bg-white/[0.02]">
      <SectionHeading 
        title="My Skills" 
        subtitle="A comprehensive list of the technologies and tools I work with."
      />

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {skillCategories.map((category, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Card className="h-full border-t-2 border-t-transparent hover:border-t-primary transition-all duration-300">
              <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                <div className="bg-white/5 p-2 rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              
              <ul className="space-y-3">
                {category.skills.map((skill, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/50 inline-block"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
