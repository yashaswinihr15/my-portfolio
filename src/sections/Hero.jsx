import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { Section } from '../components/Section';

export function Hero() {
  return (
    <Section id="home" fullHeight className="pt-32 relative">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] -z-10 pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="inline-block px-4 py-2 rounded-full glass border border-primary/30 text-primary text-sm font-medium">
            👋 Welcome to my portfolio
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Hi, I'm <br />
            <span className="text-gradient">John Doe</span>
          </h1>
          
          <div className="text-xl md:text-2xl font-medium text-text-secondary h-8 flex items-center">
            {/* Simple typing animation simulation with Framer Motion */}
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2, ease: "linear", repeat: Infinity, repeatType: "reverse", repeatDelay: 1 }}
              className="overflow-hidden whitespace-nowrap border-r-2 border-primary pr-1 block"
            >
              Senior Frontend Developer
            </motion.span>
          </div>
          
          <p className="text-lg text-text-secondary max-w-lg leading-relaxed">
            I craft responsive, accessible, and engaging digital experiences using modern web technologies. Let's build something amazing together.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <Button variant="primary" className="gap-2 group">
              View Projects 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="gap-2">
              <Download size={18} />
              Download CV
            </Button>
          </div>
        </motion.div>

        {/* Right Side: Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* Animated glowing border */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent opacity-50 blur-lg"
            ></motion.div>
            
            {/* Image container */}
            <div className="absolute inset-2 bg-card rounded-full border-4 border-background overflow-hidden shadow-2xl flex items-center justify-center">
              {/* Replace with actual image later */}
              <div className="w-full h-full bg-gradient-to-br from-card to-background flex items-center justify-center text-text-secondary flex-col gap-2">
                <span className="text-4xl">👨‍💻</span>
                <span className="text-sm font-medium">Profile Image</span>
              </div>
            </div>
            
            {/* Floating badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 -left-6 glass px-4 py-2 rounded-xl flex items-center gap-2"
            >
              <span className="text-yellow-400">⚡</span>
              <span className="font-medium text-sm">React JS</span>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-16 -right-6 glass px-4 py-2 rounded-xl flex items-center gap-2"
            >
              <span className="text-blue-400">🌊</span>
              <span className="font-medium text-sm">Tailwind CSS</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
