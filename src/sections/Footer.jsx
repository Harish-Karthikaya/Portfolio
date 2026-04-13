import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from '../components/BrandIcons';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-navy border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 text-sm">
          <span className="text-slate-300 font-semibold">{PERSONAL_INFO.name}</span>
        </p>
        
        <div className="flex items-center gap-4">
          <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="text-slate-600 hover:text-primary transition-colors">
            <GithubIcon size={18} />
          </a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-slate-600 hover:text-primary transition-colors">
            <LinkedinIcon size={18} />
          </a>
          <a href={PERSONAL_INFO.leetcode} target="_blank" rel="noreferrer" className="text-slate-600 hover:text-accent transition-colors">
            <LeetCodeIcon size={18} />
          </a>
        </div>
        
        <p className="text-slate-600 text-xs">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
