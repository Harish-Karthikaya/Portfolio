import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { EXPERIENCE } from '../constants';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="section-container">
      <SectionHeader 
        title="Experience" 
        subtitle="Internships that shaped my practical skills."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {EXPERIENCE.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="card group relative overflow-hidden"
          >
            {/* Top gradient bar */}
            <div className="absolute top-0 left-0 right-0 h-1 gradient-bg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <Briefcase size={22} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-navy">{exp.role}</h3>
                <p className="text-primary font-semibold">{exp.company}</p>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed mb-5">
              {exp.description}
            </p>

            <div className="flex flex-wrap gap-3 text-xs text-muted">
              <span className="flex items-center gap-1 bg-slate-50 px-3 py-1.5 rounded-lg">
                <Calendar size={12} /> {exp.period}
              </span>
              <span className="flex items-center gap-1 bg-slate-50 px-3 py-1.5 rounded-lg">
                <MapPin size={12} /> {exp.location}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
