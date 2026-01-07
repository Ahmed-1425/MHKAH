
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';

interface SplashProps {
  onFinish: () => void;
  lang: Language;
}

const Splash: React.FC<SplashProps> = ({ onFinish, lang }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 4500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-mhkah-offwhite p-4"
      onClick={onFinish}
    >
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#4F6E43_0%,_transparent_70%)] opacity-30"></div>
      </div>
      
      <div className="relative w-full max-w-[300px] sm:max-w-md md:max-w-2xl lg:max-w-4xl flex justify-center">
        <motion.img
          initial={{ scale: 0.5, opacity: 0, rotateY: 90 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          transition={{ duration: 2.5, ease: "circOut" }}
          src="https://i.postimg.cc/Xp7TbQzD/a9497882-50c5-4d02-a197-aa8945ebea5f.png"
          alt="MHKAH Monumental Logo"
          className="w-full h-auto object-contain relative z-10 filter drop-shadow-[0_30px_60px_rgba(44,74,36,0.4)]"
        />
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 3, opacity: 0.2 }}
          transition={{ duration: 4 }}
          className="absolute inset-0 bg-mhkah-secondary rounded-full blur-[180px]"
        ></motion.div>
      </div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 1.5 }}
        className="text-center mt-16"
      >
        <h1 className="text-5xl sm:text-7xl md:text-9xl font-black text-mhkah-dark mb-6 tracking-[0.2em] uppercase">
          {lang === 'ar' ? 'مِحكاة' : 'MHKAH'}
        </h1>
        <div className="h-2 w-32 sm:w-48 bg-mhkah-sand mx-auto mb-8 rounded-full shadow-2xl"></div>
        <p className="text-mhkah-secondary text-lg sm:text-2xl md:text-4xl tracking-[0.4em] md:tracking-[0.8em] uppercase font-black opacity-90">
          {lang === 'ar' ? 'تجربة تُعاش' : 'A LIVED EXPERIENCE'}
        </p>
      </motion.div>

      <div className="absolute bottom-20 w-64 md:w-96 h-[3px] bg-mhkah-dark/10 overflow-hidden rounded-full">
        <motion.div
          initial={{ left: '-100%' }}
          animate={{ left: '100%' }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-mhkah-dark to-transparent"
        />
      </div>
    </motion.div>
  );
};

export default Splash;
