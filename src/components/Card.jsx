import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export function Card({ children, className, hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -5 } : undefined}
      transition={{ duration: 0.2 }}
      className={cn(
        "glass rounded-2xl p-6 transition-all duration-300",
        hover && "hover:border-primary/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)]",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
