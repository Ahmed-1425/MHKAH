
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Splash from './components/Splash';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Vision from './components/Vision';
import StoryDemo from './components/StoryDemo';
import Founders from './components/Founders';
import Footer from './components/Footer';
import { Language } from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const hasSeen = localStorage.getItem('mhkah_splash_seen');
    if (hasSeen) {
      setShowSplash(false);
    }
    
    // Apply RTL/LTR
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const handleFinishSplash = () => {
    localStorage.setItem('mhkah_splash_seen', 'true');
    setShowSplash(false);
  };

  const toggleLang = () => {
    setLang(prev => prev === 'ar' ? 'en' : 'ar');
  };

  return (
    <div className={`min-h-screen bg-mhkah-offwhite font-${lang === 'ar' ? 'cairo' : 'sans'} text-mhkah-dark`}>
      <AnimatePresence mode="wait">
        {showSplash ? (
          <Splash key="splash" onFinish={handleFinishSplash} lang={lang} />
        ) : (
          <Layout lang={lang} toggleLang={toggleLang}>
            <Hero lang={lang} />
            <About lang={lang} />
            <HowItWorks lang={lang} />
            <Vision lang={lang} />
            <StoryDemo lang={lang} />
            <Founders lang={lang} />
            <Footer lang={lang} />
          </Layout>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
