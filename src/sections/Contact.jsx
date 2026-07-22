import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function Contact() {
  return (
    <Section id="contact">
      <SectionHeading 
        title="Get In Touch" 
        subtitle="Have a project in mind or just want to say hi? I'd love to hear from you."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -40, scale: 0.9 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ type: "spring", stiffness: 100, damping: 12 }}
          className="space-y-8"
        >
          <div>
            <h3 className="text-2xl font-bold mb-6">Let's talk about everything!</h3>
            <p className="text-text-secondary">
              Don't like forms? Send me an email. 👋
            </p>
          </div>

          <div className="space-y-6">
            <Card className="flex items-center gap-4 p-4" hover={false}>
              <div className="bg-primary/20 p-3 rounded-lg text-primary">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-text-secondary text-sm">Email</h4>
                <p className="font-medium text-text-main">yashaswinihr03@example.com</p>
              </div>
            </Card>

            <Card className="flex items-center gap-4 p-4" hover={false}>
              <div className="bg-accent/20 p-3 rounded-lg text-accent">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-text-secondary text-sm">Phone</h4>
                <p className="font-medium text-text-main">+1 (555) 123-4567</p>
              </div>
            </Card>

            <Card className="flex items-center gap-4 p-4" hover={false}>
              <div className="bg-primary/20 p-3 rounded-lg text-primary">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-text-secondary text-sm">Location</h4>
                <p className="font-medium text-text-main">Mysore,India</p>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Contact Form Placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.9 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ type: "spring", stiffness: 100, damping: 12, delay: 0.2 }}
        >
          <Card className="p-8">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-text-secondary">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="ABC"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-text-secondary">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="abc@example.com"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-text-secondary">Your Message</label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="How can I help you?"
                ></textarea>
              </div>
              
              <Button variant="primary" className="w-full gap-2 py-3">
                Send Message
                <Send size={18} />
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}
