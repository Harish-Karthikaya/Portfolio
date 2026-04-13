import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { PERSONAL_INFO, EDUCATION } from '../constants';
import { GraduationCap, MapPin, Calendar, Sparkles } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Projects Built', value: '5+' },
    { label: 'Internships', value: '2' },
    { label: 'Certifications', value: '6+' },
    { label: 'CGPA', value: '8.4' },
  ];

  return (
    <section id="about" className="section-container">
      <SectionHeader 
        title="About Me" 
        subtitle="A snapshot of who I am and what drives me."
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
        {/* Bio + Stats — 3 cols */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-3 space-y-8"
        >
          <p className="text-lg text-slate-600 leading-relaxed">
            {PERSONAL_INFO.about}
          </p>

          {/* Stat pills */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-4 rounded-2xl bg-slate-50 border border-slate-100"
              >
                <p className="text-2xl font-extrabold gradient-text">{stat.value}</p>
                <p className="text-xs text-muted font-medium mt-1 uppercase tracking-wide">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Languages */}
          <div className="flex flex-wrap gap-2">
            <Sparkles size={16} className="text-primary mt-1" />
            {PERSONAL_INFO.languages.map((lang, i) => (
              <span key={i} className="tag">{lang}</span>
            ))}
          </div>
        </motion.div>

        {/* Education Timeline — 2 cols */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <h3 className="text-lg font-bold text-navy mb-6 flex items-center gap-2">
            <GraduationCap size={20} className="text-primary" /> Education
          </h3>
          
          <div className="space-y-6">
            {EDUCATION.map((edu, index) => (
              <div key={index} className="relative pl-6 border-l-2 border-primary/20 pb-4 last:pb-0">
                <div className="absolute top-1 left-0 -translate-x-1/2 w-3 h-3 gradient-bg rounded-full" />
                <h4 className="font-bold text-navy">{edu.institution}</h4>
                <p className="text-primary text-sm font-medium">{edu.degree}</p>
                {edu.minor && <p className="text-slate-500 text-xs font-semibold mt-1 italic">{edu.minor}</p>}
                <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {edu.period}</span>
                  <span className="flex items-center gap-1"><MapPin size={12} /> {edu.location}</span>
                </div>
                <span className="inline-block mt-2 text-sm font-bold text-navy bg-slate-50 px-3 py-1 rounded-lg">{edu.grade}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
