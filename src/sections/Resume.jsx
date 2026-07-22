import { motion } from 'framer-motion';
import { Download, Eye, FileText } from 'lucide-react';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function Resume() {
  return (
    <Section id="resume">
      <SectionHeading 
        title="Resume" 
        subtitle="Review my experience, education, and skills in detail."
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto mt-12"
      >
        <Card className="p-8 md:p-12 text-center flex flex-col items-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
            <FileText size={40} />
          </div>
          
          <h3 className="text-2xl font-bold mb-4">My Professional Resume</h3>
          
          <p className="text-text-secondary mb-8 max-w-xl">
            Download my resume to see my detailed work history, educational background, and technical skills. Or preview it directly in your browser.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
            <Button variant="primary" className="gap-2 w-full sm:w-auto">
              <Download size={18} />
              Download PDF
            </Button>
            <Button variant="outline" className="gap-2 w-full sm:w-auto">
              <Eye size={18} />
              Preview Resume
            </Button>
          </div>
        </Card>
      </motion.div>
    </Section>
  );
}
