import { motion } from 'framer-motion';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';
import { Star, GitFork, BookOpen } from 'lucide-react';
import { FaGithub as GitIcon } from 'react-icons/fa';
import githubContributionsImg from '../assets/github contibutions.png';
import languagesImg from '../assets/languages.png';

const pinnedRepos = [
  {
    name: 'NoteVerse-AI',
    link: 'https://github.com/yashaswinihr15/NoteVerse-AI',
    desc: 'An AI-powered educational tool for generating summaries, flashcards, and quizzes from lecture materials.',
    lang: 'Python',
    langColor: 'bg-blue-500',
    stars: 5,
    forks: 2
  },
  {
    name: 'portfolio-auto-deployment',
    link: 'https://github.com/yashaswinihr15/portfolio-auto-deployment',
    desc: 'Automated CI/CD deployment pipeline for this portfolio utilizing Docker, Kubernetes, and Jenkins.',
    lang: 'Shell',
    langColor: 'bg-green-400',
    stars: 3,
    forks: 1
  },
  {
    name: 'Hostel-Management-System',
    link: 'https://github.com/yashaswinihr15/Hostel-Management-System',
    desc: 'A comprehensive web application to manage hostel administration, student allocation, and maintenance requests.',
    lang: 'JavaScript',
    langColor: 'bg-yellow-400',
    stars: 8,
    forks: 3
  }
];

export function Github() {
  return (
    <Section id="github" className="bg-white/[0.02]">
      <SectionHeading 
        title="Open Source" 
        subtitle="My open source contributions and GitHub activity."
      />

      <div className="flex flex-col gap-8 mt-12">
        {/* Contribution Graph Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ type: "spring", stiffness: 100, damping: 12 }}
        >
          <Card className="p-8 hover:scale-[1.01] hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <GitIcon className="text-primary" />
              <h3 className="text-xl font-bold">Contribution Graph</h3>
            </div>
            <div className="w-full bg-white/5 rounded-xl border border-white/10 overflow-hidden relative group p-4">
              <img src={githubContributionsImg} alt="GitHub Activity" className="w-full h-full object-contain transform group-hover:scale-[1.02] transition-transform duration-500" />
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* GitHub Stats Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ type: "spring", stiffness: 100, damping: 12, delay: 0.1 }}
          >
            <Card className="h-full">
              <h3 className="text-xl font-bold mb-6 border-b border-white/5 pb-4">GitHub Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                  <span className="text-text-secondary">Total Stars Earned</span>
                  <span className="font-bold text-accent">245 ✨</span>
                </div>
                <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                  <span className="text-text-secondary">Total Commits (2024)</span>
                  <span className="font-bold text-primary">1,204</span>
                </div>
                <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                  <span className="text-text-secondary">Total PRs</span>
                  <span className="font-bold text-green-400">86</span>
                </div>
                <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                  <span className="text-text-secondary">Contributed to</span>
                  <span className="font-bold text-purple-400">12 repos</span>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Top Languages Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ type: "spring", stiffness: 100, damping: 12, delay: 0.2 }}
          >
            <Card className="h-full flex flex-col hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
              <h3 className="text-xl font-bold mb-6 border-b border-white/5 pb-4">Top Languages</h3>
              <div className="flex-1 w-full min-h-[250px] bg-white/5 rounded-xl border border-white/10 overflow-hidden relative group">
                <img src={languagesImg} alt="Top Languages" className="absolute inset-0 w-full h-full object-contain p-6 transform group-hover:scale-105 transition-transform duration-500" />
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Pinned Repositories */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ type: "spring", stiffness: 100, damping: 12, delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold mt-4 mb-6">Pinned Repositories</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pinnedRepos.map((repo, idx) => (
              <Card key={idx} className="p-5 flex flex-col h-full">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen size={18} className="text-text-secondary" />
                  <a href={repo.link} target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:underline">{repo.name}</a>
                </div>
                <p className="text-sm text-text-secondary mb-4 flex-grow">
                  {repo.desc}
                </p>
                <div className="flex items-center gap-4 text-xs text-text-secondary mt-auto">
                  <span className="flex items-center gap-1">
                    <span className={`w-2 h-2 rounded-full ${repo.langColor}`}></span>
                    {repo.lang}
                  </span>
                  <span className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer">
                    <Star size={14} /> {repo.stars}
                  </span>
                  <span className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer">
                    <GitFork size={14} /> {repo.forks}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
