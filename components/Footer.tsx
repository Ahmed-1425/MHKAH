
import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

const Footer: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="relative bg-mhkah-offwhite pt-32 pb-16 md:pb-32 overflow-hidden px-6">
      {/* Dynamic Wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden rotate-180 leading-[0]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-32 md:h-64 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-7xl mx-auto bg-mhkah-dark rounded-[4rem] md:rounded-[8rem] p-12 md:p-32 text-center text-mhkah-offwhite mb-32 md:mb-52 shadow-[0_80px_160px_-40px_rgba(44,74,36,0.7)] relative overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[60rem] h-[60rem] bg-mhkah-secondary/20 rounded-full blur-[150px]"></div>
          <div className="absolute -bottom-40 -left-40 w-[40rem] h-[40rem] bg-mhkah-sand/10 rounded-full blur-[100px]"></div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative z-20"
          >
            <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black mb-10 md:mb-16 leading-[1.1] tracking-tight">
              {t.finalCtaTitle}
            </h2>
            <p className="text-xl sm:text-2xl md:text-4xl lg:text-5xl text-mhkah-offwhite/60 mb-16 md:mb-32 max-w-5xl mx-auto leading-relaxed">
              {t.finalCtaDesc}
            </p>
            
            {/* Highly clickable anchor button */}
            <motion.a 
              whileHover={{ scale: 1.05, y: -12 }}
              whileTap={{ scale: 0.95 }}
              href="https://mhkah.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block relative z-30 px-12 py-6 md:px-24 md:py-12 bg-mhkah-sand text-mhkah-dark rounded-[2.5rem] md:rounded-[4rem] text-2xl md:text-5xl font-black hover:bg-white transition-all shadow-[0_30px_70px_-15px_rgba(209,169,128,0.8)] cursor-pointer"
            >
              {t.finalCtaBtn}
            </motion.a>
          </motion.div>
        </div>

        <div className="flex flex-col items-center gap-16 md:gap-32">
          <div className="flex flex-col items-center text-center group">
            <motion.img 
              whileInView={{ scale: [0.8, 1], opacity: [0, 1] }}
              src="https://i.postimg.cc/Xp7TbQzD/a9497882-50c5-4d02-a197-aa8945ebea5f.png" 
              alt="Huge Monumental Logo" 
              className="w-48 h-48 sm:w-64 sm:h-64 md:w-[25rem] md:h-[25rem] object-contain mb-12 md:mb-20 drop-shadow-[0_25px_50px_rgba(0,0,0,0.3)] transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="space-y-6">
              <p className="font-black text-5xl sm:text-7xl md:text-[10rem] text-mhkah-dark leading-none tracking-tighter">مِحكاة | MHKAH</p>
              <div className="h-2 w-32 md:w-64 bg-mhkah-sand mx-auto rounded-full"></div>
              <p className="text-lg sm:text-2xl md:text-5xl text-mhkah-secondary/40 uppercase tracking-[0.5em] font-black">The Art of Living Stories</p>
            </div>
          </div>

          <div className="text-center w-full max-w-5xl">
             <div className="h-[2px] w-full bg-mhkah-dark/10 mb-12"></div>
             <p className="text-lg md:text-2xl font-black text-mhkah-deep/40 tracking-[0.2em] uppercase">
               © {new Date().getFullYear()} MHKAH PROJECT. {lang === 'ar' ? 'جميع الحقوق محفوظة' : 'All Rights Reserved'}
             </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
