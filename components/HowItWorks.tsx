
import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

const HowItWorks: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="how" className="py-32 bg-mhkah-dark text-mhkah-offwhite relative overflow-hidden">
      {/* Visual fix for "Black Screen": Add a subtle background image and glowing orbs */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1595113316349-9fa4ee24f884?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center"></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-mhkah-secondary/20 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-mhkah-sand/10 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            {t.howItWorks}
          </h2>
          <div className="h-1.5 w-32 bg-mhkah-sand mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-6xl mx-auto space-y-16">
          {t.howSteps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: lang === 'ar' ? 80 : -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: "circOut" }}
              className="flex items-center gap-8 md:gap-16 group"
            >
              <div className="flex-shrink-0 w-24 h-24 md:w-32 md:h-32 bg-mhkah-offwhite text-mhkah-dark rounded-[2.5rem] flex items-center justify-center text-4xl md:text-6xl font-black shadow-[0_20px_40px_rgba(0,0,0,0.3)] group-hover:rotate-6 transition-transform duration-500">
                {step.icon}
              </div>
              <div className="flex-grow pb-12 border-b border-mhkah-offwhite/5 last:border-0">
                <span className="text-mhkah-sand text-xl font-black mb-4 block uppercase tracking-[0.3em] opacity-80">
                  {lang === 'ar' ? `المرحلة ${idx + 1}` : `Phase ${idx + 1}`}
                </span>
                <h3 className="text-2xl md:text-4xl font-black leading-tight group-hover:text-mhkah-sand transition-colors">
                  {step.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
