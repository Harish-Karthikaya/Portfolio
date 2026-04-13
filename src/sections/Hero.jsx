import React from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, MapPin, ArrowDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { LeetCodeIcon } from '../components/BrandIcons';
import { PERSONAL_INFO } from '../constants';

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-navy overflow-hidden flex items-center">
      {/* Animated gradient orbs */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px] animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="max-w-6xl mx-auto px-6 py-20 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Text content — takes 7 columns */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm text-slate-300">Open to internships & opportunities</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
              Hey, I'm{' '}
              <span className="gradient-text">Harish</span>
              <br />
              <span className="text-3xl md:text-4xl lg:text-4xl font-semibold text-slate-400 mt-2 block">
                ECE Undergrad & Software Developer
              </span>
            </h1>

            <p className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed lg:mx-0 mx-auto">
              Building practical solutions at the intersection of AI, IoT, and Cloud. 
              Passionate about turning ideas into working systems.
            </p>

            <div className="flex flex-wrap gap-4 mb-12 justify-center lg:justify-start">
              <a href="/Harish_Resume.pdf" download className="btn-primary">
                <Download size={18} /> Download Resume
              </a>
              <a href="#projects" className="btn-outline border-white/20 text-white hover:bg-white/10 hover:text-white hover:border-white/30">
                View Projects
              </a>
            </div>

            <div className="flex items-center gap-5 justify-center lg:justify-start">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-primary transition-colors duration-300">
                <GithubIcon size={22} />
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-primary transition-colors duration-300">
                <LinkedinIcon size={22} />
              </a>
              <a href={PERSONAL_INFO.leetcode} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-accent transition-colors duration-300">
                <LeetCodeIcon size={22} />
              </a>
              <span className="w-px h-6 bg-slate-700" />
              <span className="flex items-center gap-1.5 text-sm text-slate-500">
                <MapPin size={14} /> {PERSONAL_INFO.location}
              </span>
            </div>
          </motion.div>

          {/* Photo — takes 5 columns */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative">
              {/* Glow behind image */}
              <div className="absolute inset-0 gradient-bg rounded-3xl blur-2xl opacity-20 scale-110" />
              
              {/* Photo container */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden border-2 border-white/10 shadow-2xl">
                <img 
                  src="/harish.jpg" 
                  alt="Harish Karthikaya B R"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating stats badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-4 -right-4 glass-dark border border-white/10 rounded-2xl px-5 py-3 shadow-xl"
              >
                <p className="text-xs text-slate-400 font-medium">CGPA</p>
                <p className="text-2xl font-bold text-white">8.4</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="absolute -top-4 -left-4 glass-dark border border-white/10 rounded-2xl px-5 py-3 shadow-xl"
              >
                <p className="text-xs text-slate-400 font-medium">KPRIET</p>
                <p className="text-sm font-bold text-white">B.E. ECE</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#about" className="flex flex-col items-center gap-2 text-slate-500 hover:text-primary transition-colors">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ArrowDown size={16} className="animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
