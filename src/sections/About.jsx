import { motion } from 'framer-motion';
import { GraduationCap, Target, Award, ArrowRight } from 'lucide-react';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';

export function About() {
  const highlights = [
    { icon: <Award className="text-primary" size={24} />, title: "5+ Years", desc: "Experience" },
    { icon: <Target className="text-accent" size={24} />, title: "30+ Projects", desc: "Completed" },
    { icon: <GraduationCap className="text-primary" size={24} />, title: "B.S. Comp Sci", desc: "University of Tech" }
  ];

  return (
    <Section id="about">
      <SectionHeading 
        title="About Me" 
        subtitle="Get to know me better, my background, and what drives me."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
        {/* Left Side: Image */}
        <motion.div 
          className="lg:col-span-5 relative"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative rounded-2xl overflow-hidden aspect-[4/5] glass border-2 border-white/5">
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent z-10"></div>
            {/* Image Placeholder */}
            <div className="w-full h-full bg-card/50 flex flex-col items-center justify-center text-text-secondary">
              <span className="text-6xl mb-4">📸</span>
              <span>About Image Placeholder</span>
            </div>
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl -z-10"></div>
        </motion.div>

        {/* Right Side: Content */}
        <motion.div 
          className="lg:col-span-7 space-y-8"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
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
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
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
              <h5 className="font-bold text-lg text-text-main">Bachelor of Science in Computer Science</h5>
              <p className="text-primary text-sm font-medium my-1">University of Technology • 2018 - 2022</p>
              <p className="text-sm text-text-secondary mt-2">
                Graduated with honors. Coursework included Data Structures, Algorithms, Web Development, and Software Engineering.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
