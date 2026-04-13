import React from 'react';
import { motion } from 'framer-motion';

const SectionHeader = ({ title, subtitle, light = false }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-16"
    >
      <div className="blue-line" />
      <h2 className={`text-4xl font-extrabold tracking-tight mb-3 ${light ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-xl ${light ? 'text-slate-400' : 'text-muted'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
