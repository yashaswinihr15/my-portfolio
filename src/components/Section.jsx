import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export function Section({ children, id, className, fullHeight = false }) {
  return (
    <section 
      id={id}
      className={cn(
        "py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full",
        fullHeight && "min-h-screen flex flex-col justify-center",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </section>
  );
}
