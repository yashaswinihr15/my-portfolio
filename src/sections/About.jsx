import { motion } from 'framer-motion';
import { GraduationCap, Target, Award, Code2, BrainCircuit, Zap } from 'lucide-react';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';

export function About() {
  const highlights = [
    { icon: <Code2 className="text-primary" size={24} />, title: "10+", desc: "Personal Projects" },
    { icon: <Target className="text-accent" size={24} />, title: "400+", desc: "GitHub Contributions" },
    { icon: <BrainCircuit className="text-primary" size={24} />, title: "AI & Full Stack", desc: "Developer" },
    { icon: <Zap className="text-accent" size={24} />, title: "Fast Learner", desc: "Problem Solver" },
    { icon: <GraduationCap className="text-primary" size={24} />, title: "CS Student", desc: "NIE Mysuru" }
  ];

  return (
    <Section id="about">
      <SectionHeading 
        title="About Me" 
        subtitle="Get to know me better, my background, and what drives me."
      />

      <div className="max-w-4xl mx-auto mt-12">
        {/* Content */}
        <motion.div 
          className="space-y-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        >
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-text-main">
              Transforming ideas into digital reality
            </h3>
            <p className="text-text-secondary leading-relaxed mb-6">
              I am a passionate Frontend Developer with a strong focus on creating beautiful, intuitive, and highly functional user interfaces. With expertise in React, JavaScript, and modern CSS frameworks, I bridge the gap between design and engineering.
            </p>
            <p className="text-text-secondary leading-relaxed">
              My career objective is to continuously grow as a software engineer while building products that make a meaningful impact. I thrive in collaborative environments where innovation and clean code are valued.
            </p>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4">
            {highlights.map((item, index) => (
              <Card key={index} className="flex flex-col items-center text-center p-4" hover={false}>
                <div className="mb-3 bg-white/5 p-3 rounded-xl inline-block">
                  {item.icon}
                </div>
                <h4 className="font-bold text-text-main">{item.title}</h4>
                <p className="text-sm text-text-secondary mt-1">{item.desc}</p>
              </Card>
            ))}
          </div>

          {/* Education */}
          <div className="pt-4 border-t border-white/10">
            <h4 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <GraduationCap className="text-primary" size={20} />
              Education
            </h4>
            <div className="glass p-5 rounded-xl border-l-4 border-l-primary">
              <h5 className="font-bold text-lg text-text-main">B.E. Computer Science and Engineering</h5>
              <p className="text-primary text-sm font-medium my-1">The National Institute of Engineering, Mysuru • Expected 2027</p>
              <p className="text-sm text-text-secondary mt-2">
                Coursework includes Data Structures, Algorithms, OOP, and Cybersecurity.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
