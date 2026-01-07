
import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  lang: Language;
  toggleLang: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, lang, toggleLang }) => {
  return (
    <div className="relative overflow-x-hidden">
      <header className="fixed top-0 left-0 right-0 z-40 bg-mhkah-offwhite/95 backdrop-blur-2xl border-b border-mhkah-dark/5 shadow-sm">
        <div className="container mx-auto px-4 md:px-8 h-24 md:h-32 flex items-center justify-between">
          <div className="flex items-center gap-4 md:gap-8">
            <img 
              src="https://i.postimg.cc/Xp7TbQzD/a9497882-50c5-4d02-a197-aa8945ebea5f.png" 
              alt="Logo" 
              className="w-16 h-16 md:w-24 md:h-24 object-contain drop-shadow-md"
            />
            <span className="text-2xl md:text-4xl font-black text-mhkah-dark tracking-tighter">
              {lang === 'ar' ? 'مِحكاة' : 'MHKAH'}
            </span>
          </div>

          <nav className="hidden xl:flex items-center gap-12">
            <a href="#about" className="hover:text-mhkah-secondary transition-all font-black text-xl">
              {lang === 'ar' ? 'عن المشروع' : 'About'}
            </a>
            <a href="#demo" className="hover:text-mhkah-secondary transition-all font-black text-xl">
              {lang === 'ar' ? 'المحاكي' : 'Simulator'}
            </a>
            <a href="#founders" className="hover:text-mhkah-secondary transition-all font-black text-xl">
              {lang === 'ar' ? 'المؤسسون' : 'Founders'}
            </a>
          </nav>

          <button
            onClick={toggleLang}
            className="px-6 py-2 md:px-10 md:py-4 rounded-2xl border-[3px] border-mhkah-dark text-mhkah-dark hover:bg-mhkah-dark hover:text-mhkah-offwhite transition-all duration-500 font-black text-base md:text-xl shadow-lg active:scale-95"
          >
            {lang === 'ar' ? 'EN' : 'AR'}
          </button>
        </div>
      </header>
      <main className="pt-24 md:pt-32">
        {children}
      </main>
    </div>
  );
};

export default Layout;
