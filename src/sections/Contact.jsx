import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { PERSONAL_INFO } from '../constants';
import { Mail, Phone, Send, ArrowUpRight } from 'lucide-react';
import { LinkedinIcon, GithubIcon, LeetCodeIcon } from '../components/BrandIcons';

const Contact = () => {
  const contactMethods = [
    { 
      name: 'Email', 
      value: PERSONAL_INFO.email, 
      href: `mailto:${PERSONAL_INFO.email}`, 
      icon: Mail,
      color: 'bg-blue-50 text-blue-500'
    },
    { 
      name: 'Phone', 
      value: PERSONAL_INFO.phone, 
      href: `tel:${PERSONAL_INFO.phone}`, 
      icon: Phone,
      color: 'bg-emerald-50 text-emerald-500'
    },
    { 
      name: 'LinkedIn', 
      value: 'Connect with me', 
      href: PERSONAL_INFO.linkedin, 
      icon: LinkedinIcon,
      color: 'bg-sky-50 text-sky-500'
    },
    { 
      name: 'GitHub', 
      value: 'View my code', 
      href: PERSONAL_INFO.github, 
      icon: GithubIcon,
      color: 'bg-slate-100 text-slate-700'
    },
    { 
      name: 'LeetCode', 
      value: 'View my profile', 
      href: PERSONAL_INFO.leetcode, 
      icon: LeetCodeIcon,
      color: 'bg-amber-50 text-amber-600'
    },
  ];

  return (
    <section id="contact" className="bg-navy py-24">
      <div className="section-container">
        <SectionHeader 
          title="Let's Connect" 
          subtitle="I'm open to internships, collaborations, and full-time opportunities."
          light={true}
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {contactMethods.map((method, index) => (
            <motion.a
              key={index}
              href={method.href}
              target={method.href.startsWith('http') ? '_blank' : undefined}
              rel={method.href.startsWith('http') ? 'noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 
                hover:bg-white/10 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${method.color}`}>
                <method.icon size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">{method.name}</p>
                <p className="text-white font-medium text-sm truncate">{method.value}</p>
              </div>
              <ArrowUpRight size={16} className="text-slate-600 group-hover:text-primary transition-colors shrink-0" />
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <p className="text-slate-400 mb-6">Or send me a direct message</p>
          <a href={`mailto:${PERSONAL_INFO.email}`} className="btn-primary text-lg px-10 py-4">
            <Send size={20} /> Say Hello
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
