import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { PROJECTS } from '../constants';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';

const Projects = () => {
  return (
    <section id="projects" className="bg-slate-50/50 py-24">
      <div className="section-container">
        <SectionHeader 
          title="Projects" 
          subtitle="Problems I've solved through code and hardware."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="card group flex flex-col h-full relative overflow-hidden"
            >
              {/* Icon with gradient bg */}
              <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center text-white mb-5 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
                <project.icon size={26} />
              </div>
              
              <h3 className="text-xl font-bold text-navy mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              
              <p className="text-slate-500 text-sm mb-5 flex-grow leading-relaxed">
                {project.description}
              </p>
              
              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((tag, tIdx) => (
                  <span key={tIdx} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              
              {/* Links row */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                <a href="#" className="text-muted hover:text-primary transition-colors flex items-center gap-1.5 text-sm font-medium">
                  <GithubIcon size={15} /> Code
                </a>
                <a href="#" className="text-muted hover:text-primary transition-colors flex items-center gap-1.5 text-sm font-medium ml-auto">
                  View <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
