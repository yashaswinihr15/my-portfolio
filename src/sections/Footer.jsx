import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { Button } from '../components/Button';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-white/10 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-white/5 pb-8 mb-8">
          <div>
            <a href="#home" className="font-bold text-2xl tracking-tight text-text-main">
              Portfolio<span className="text-primary">.</span>
            </a>
            <p className="text-text-secondary mt-2 text-sm max-w-xs">
              Building beautiful, interactive, and modern digital experiences.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="p-3 bg-white/5 rounded-lg text-text-secondary hover:text-primary hover:bg-primary/10 transition-colors">
              <FaGithub size={20} />
            </a>
            <a href="#" className="p-3 bg-white/5 rounded-lg text-text-secondary hover:text-primary hover:bg-primary/10 transition-colors">
              <FaLinkedin size={20} />
            </a>
            <a href="#" className="p-3 bg-white/5 rounded-lg text-text-secondary hover:text-primary hover:bg-primary/10 transition-colors">
              <FaTwitter size={20} />
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-secondary">
          <p>&copy; {currentYear} Yashaswini H R. All rights reserved.</p>
          
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to Top ↑
          </Button>
        </div>
      </div>
    </footer>
  );
}
