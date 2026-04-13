import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { SKILLS } from '../constants';

const Skills = () => {
  return (
    <section id="skills" className="bg-navy py-24">
      <div className="section-container">
        <SectionHeader 
          title="Technical Skills" 
          subtitle="Technologies and tools I work with."
          light={true}
        />
        
        <div className="space-y-10">
          {SKILLS.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
            >
              {/* Category label */}
              <div className="flex items-center gap-3 md:w-48 shrink-0">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-white">
                  <category.icon size={20} />
                </div>
                <span className="text-sm font-bold text-slate-300 uppercase tracking-widest">{category.category}</span>
              </div>
              
              {/* Skill pills */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <motion.span 
                    key={sIdx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 + sIdx * 0.05 }}
                    className="px-5 py-2.5 bg-white/5 border border-white/10 text-slate-300 rounded-xl text-sm font-medium 
                    hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
