import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { ACHIEVEMENTS } from '../constants';
import { Trophy } from 'lucide-react';

const Achievements = () => {
  return (
    <section id="achievements" className="section-container">
      <SectionHeader 
        title="Achievements" 
        subtitle="Recognitions and certifications I've earned."
      />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {ACHIEVEMENTS.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="group flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-100 hover:border-primary/20 transition-all duration-300"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.03)' }}
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 group-hover:gradient-bg group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300">
              <item.icon size={22} />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-navy text-sm truncate">{item.title}</h3>
              <p className="text-xs text-muted mt-0.5">{item.org}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
