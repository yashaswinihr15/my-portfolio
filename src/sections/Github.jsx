import { motion } from 'framer-motion';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { Card } from '../components/Card';
import { Star, GitFork, BookOpen } from 'lucide-react';
import { FaGithub as GitIcon } from 'react-icons/fa';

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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <GitIcon className="text-primary" />
              <h3 className="text-xl font-bold">Contribution Graph</h3>
            </div>
            <div className="w-full h-40 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center text-text-secondary overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiPjwvcmVjdD4KPHBhdGggZD0iTTAgMEw4IDhaTTAgOEw4IDBaIiBzdHJva2U9IiNmZmYiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiPjwvcGF0aD4KPC9zdmc+')] opacity-20"></div>
              <span>GitHub Activity Graph Placeholder</span>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* GitHub Stats Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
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
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="h-full">
              <h3 className="text-xl font-bold mb-6 border-b border-white/5 pb-4">Top Languages</h3>
              <div className="flex flex-col h-full justify-center gap-6">
                <div className="w-full h-40 bg-white/5 rounded-full border border-white/10 flex items-center justify-center text-text-secondary">
                  <span>Languages Chart Placeholder</span>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Pinned Repositories Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mt-4 mb-6">Pinned Repositories</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <Card key={item} className="p-5 flex flex-col h-full">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen size={18} className="text-text-secondary" />
                  <a href="#" className="font-bold text-primary hover:underline">repo-name-{item}</a>
                </div>
                <p className="text-sm text-text-secondary mb-4 flex-grow">
                  A short description of the repository and what it does.
                </p>
                <div className="flex items-center gap-4 text-xs text-text-secondary mt-auto">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                    JavaScript
                  </span>
                  <span className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer">
                    <Star size={14} /> 12
                  </span>
                  <span className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer">
                    <GitFork size={14} /> 4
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
