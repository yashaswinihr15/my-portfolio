import { motion } from 'framer-motion';

export function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-16 flex flex-col items-center text-center">
      <motion.h2 
        className="text-3xl md:text-4xl font-bold mb-4 inline-block relative"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {title}
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-accent rounded-full"></span>
      </motion.h2>
      {subtitle && (
        <motion.p 
          className="text-text-secondary max-w-2xl mt-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
