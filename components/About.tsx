
import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

const About: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="about" className="py-24 bg-mhkah-offwhite">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black mb-8 text-mhkah-dark"
          >
            {t.whatIsTitle}
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <p className="text-xl md:text-2xl text-mhkah-deep leading-relaxed">
              {t.whatIsDesc}
            </p>
            <div className="h-1 w-24 bg-mhkah-sand mx-auto mt-8"></div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
           {[1,2,3].map((i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="bg-white/50 backdrop-blur p-8 rounded-3xl border border-mhkah-dark/5 hover:border-mhkah-sand/50 transition-all shadow-lg"
             >
                <div className="w-12 h-12 bg-mhkah-dark rounded-xl flex items-center justify-center text-mhkah-offwhite mb-6">
                  {i === 1 ? '🌿' : i === 2 ? '🤖' : '🗺️'}
                </div>
                <h3 className="text-xl font-bold mb-4">
                  {lang === 'ar' ? 
                    (i === 1 ? 'بيئة طبيعية' : i === 2 ? 'ذكاء اصطناعي' : 'تجربة مخصصة') :
                    (i === 1 ? 'Natural Environment' : i === 2 ? 'AI Powered' : 'Custom Experience')
                  }
                </h3>
                <p className="text-mhkah-deep/70">
                   {lang === 'ar' ? 
                    'نستغل جمال مزارع الحمضيات السعودية لتكون مسرحاً لقصتك.' :
                    'We leverage the beauty of Saudi citrus farms to serve as your story stage.'
                  }
                </p>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default About;
