
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Language, StoryEntry } from '../types';
import { TRANSLATIONS } from '../constants';

const StoryDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [formData, setFormData] = useState({ name: '', type: t.types[0], plant: t.plants[0] });
  const [story, setStory] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [album, setAlbum] = useState<StoryEntry[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('mhkah_demo_stories');
    if (saved) setAlbum(JSON.parse(saved));
  }, []);

  const generateStory = () => {
    if (!formData.name) return;
    setIsGenerating(true);
    setStory(null);

    // Dynamic Logic: Linking Name, Type, and Plant into a variety of templates
    const templates = {
      ar: [
        `في قلب مزارعنا، وبجوار ${formData.plant} العظيمة، وجد ${formData.name} نفسه اليوم بطلاً لحكاية جديدة. كونه ${formData.type}، استطاع أن يرى في عروق هذه الأرض ما لا يراه الآخرون... حكاية مِحكاة تبدأ منك اليوم.`,
        `تحت ظلال ${formData.plant} الوارفة، همست الطبيعة لـ ${formData.name} بسرّ قديم. بدأت رحلة الـ ${formData.type} هنا، حيث كل غصن يحكي حكاية إرثٍ سعودي أصيل يمتد عبر الأجيال.`,
        `اليوم في مِحكاة، التقى الـ ${formData.type} ${formData.name} برفيقه الجديد: ${formData.plant}. لم تكن مجرد نبتة، بل كانت بوابة لعالم من الذكريات التي ستكبر معك في كل زيارة قادمة.`,
        `بينما كانت الشمس تداعب أوراق ${formData.plant}، خط ${formData.name} أولى خطواته كـ ${formData.type} في هذه الأرض المباركة. مِحكاة وثقت هذه اللحظة لتكون بداية لقصة لن تنتهي بانتهاء الزيارة.`
      ],
      en: [
        `In the heart of the groves, beside the majestic ${formData.plant}, ${formData.name} emerged as the hero of a new tale. As a ${formData.type}, you perceived secrets in this land that others missed... Your MHKAH journey begins today.`,
        `Beneath the lush shade of the ${formData.plant}, nature whispered an ancient secret to ${formData.name}. The ${formData.type}'s journey started here, where every branch narrates a Saudi legacy spanning generations.`,
        `Today at MHKAH, the ${formData.type} ${formData.name} met a new companion: the ${formData.plant}. It wasn't just a plant; it was a gateway to memories that will flourish with every return.`,
        `As the sun caressed the leaves of the ${formData.plant}, ${formData.name} took their first steps as a ${formData.type} on this blessed soil. MHKAH captured this moment, the start of an endless story.`
      ]
    };

    const pool = templates[lang];
    // Random selection mixed with input-based variation for "AI-like" feeling
    const result = pool[Math.floor(Math.random() * pool.length)];

    setTimeout(() => {
      setStory(result);
      setIsGenerating(false);
      const newEntry: StoryEntry = {
        id: Date.now().toString(),
        name: formData.name,
        type: formData.type,
        plant: formData.plant,
        content: result,
        date: new Date().toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US')
      };
      const updated = [newEntry, ...album].slice(0, 4); // Keep last 4 for clean UI
      setAlbum(updated);
      localStorage.setItem('mhkah_demo_stories', JSON.stringify(updated));
    }, 2000);
  };

  const scrollToActual = () => {
    const footer = document.querySelector('footer');
    if (footer) footer.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="demo" className="py-24 md:py-40 bg-mhkah-offwhite relative px-4 sm:px-8">
      <div className="container mx-auto">
        {/* Header Section */}
        <div className="max-w-5xl mx-auto text-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl md:text-8xl font-black text-mhkah-dark mb-8 leading-tight"
          >
            {t.demoTitle}
          </motion.h2>
          
          <div className="max-w-3xl mx-auto mb-12">
            <p className="text-lg md:text-3xl text-mhkah-deep/70 leading-relaxed mb-10 font-medium">
              {t.demoDesc}
            </p>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="bg-white p-8 md:p-12 rounded-[2.5rem] mb-8 shadow-xl border-2 border-mhkah-secondary/10"
            >
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="text-3xl">⚠️</span>
                <p className="text-mhkah-secondary font-black text-xl md:text-2xl">
                  {t.demoDisclaimer}
                </p>
              </div>
              <button 
                onClick={scrollToActual}
                className="group flex items-center gap-3 mx-auto text-mhkah-dark font-black underline text-xl md:text-2xl hover:text-mhkah-secondary transition-all"
              >
                <span>{t.demoGoToActual}</span>
                <motion.span animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity }}>↓</motion.span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Interaction Grid */}
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 md:gap-20 items-stretch mb-32">
          {/* Input Panel */}
          <div className="lg:col-span-5 space-y-10 bg-white p-8 sm:p-12 md:p-16 rounded-[3.5rem] shadow-2xl border border-mhkah-dark/5 flex flex-col justify-between">
            <div className="space-y-10">
              <div>
                <label className="block text-xl font-black text-mhkah-dark mb-4">{t.formName}</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder={lang === 'ar' ? 'أدخل اسمك الكريم' : 'Enter your name'}
                  className="w-full px-8 py-6 rounded-2xl bg-mhkah-offwhite/50 border-2 border-transparent focus:border-mhkah-secondary focus:bg-white outline-none transition-all text-xl font-bold shadow-inner"
                />
              </div>

              <div>
                <label className="block text-xl font-black text-mhkah-dark mb-4">{t.formType}</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {t.types.map(type => (
                    <button
                      key={type}
                      onClick={() => setFormData({...formData, type})}
                      className={`px-6 py-5 rounded-2xl border-2 transition-all font-black text-lg ${formData.type === type ? 'bg-mhkah-dark text-white border-mhkah-dark shadow-xl scale-[1.02]' : 'bg-white border-mhkah-offwhite text-mhkah-dark hover:border-mhkah-secondary'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xl font-black text-mhkah-dark mb-4">{t.formPlant}</label>
                <div className="relative">
                  <select 
                    value={formData.plant}
                    onChange={(e) => setFormData({...formData, plant: e.target.value})}
                    className="w-full px-8 py-6 rounded-2xl bg-mhkah-offwhite/50 border-2 border-transparent focus:border-mhkah-secondary focus:bg-white outline-none appearance-none text-xl font-black cursor-pointer shadow-inner"
                  >
                    {t.plants.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                  <div className={`absolute ${lang === 'ar' ? 'left-8' : 'right-8'} top-1/2 -translate-y-1/2 pointer-events-none text-mhkah-dark/30 text-2xl`}>▼</div>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={generateStory}
              disabled={isGenerating || !formData.name}
              className={`w-full mt-12 py-8 rounded-[2rem] font-black text-2xl shadow-2xl transition-all ${isGenerating ? 'bg-mhkah-offwhite text-mhkah-secondary cursor-wait' : 'bg-mhkah-dark text-white hover:bg-mhkah-secondary hover:shadow-mhkah-secondary/30'}`}
            >
              {isGenerating ? (lang === 'ar' ? 'نسج الحكاية...' : 'Weaving...') : t.generateBtn}
            </motion.button>
          </div>

          {/* Result Display */}
          <div className="lg:col-span-7">
            <div className="bg-mhkah-dark/[0.03] rounded-[4rem] p-10 sm:p-16 md:p-24 relative min-h-[500px] h-full flex flex-col justify-center border-[6px] border-dashed border-mhkah-dark/10 overflow-hidden backdrop-blur-sm">
              <AnimatePresence mode="wait">
                {isGenerating ? (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                    className="text-center relative z-10"
                  >
                    <div className="w-32 h-32 border-[8px] border-mhkah-secondary border-t-transparent rounded-full animate-spin mx-auto mb-10 shadow-2xl"></div>
                    <p className="text-3xl italic font-black text-mhkah-secondary animate-pulse">
                      {lang === 'ar' ? 'الذكاء الاصطناعي المحلي ينسج خيوط حكايتك...' : 'Local AI is crafting your story...'}
                    </p>
                  </motion.div>
                ) : story ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-10 relative z-10 text-center"
                  >
                    <div className="flex justify-center text-8xl mb-4 drop-shadow-xl">✨</div>
                    <p className="text-3xl md:text-5xl italic text-mhkah-dark leading-relaxed font-serif font-semibold">
                      "{story}"
                    </p>
                    <div className="pt-12 border-t-2 border-mhkah-dark/5 flex flex-col sm:flex-row justify-between items-center gap-6 text-xl font-black text-mhkah-secondary/60">
                      <span className="flex items-center gap-4">
                        <span className="w-4 h-4 rounded-full bg-mhkah-sand shadow-lg shadow-mhkah-sand/50"></span>
                        {formData.name}
                      </span>
                      <span className="bg-white/50 px-6 py-2 rounded-full shadow-sm tracking-tight">{new Date().toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US')}</span>
                    </div>
                  </motion.div>
                ) : (
                  <div className="text-center text-mhkah-deep/20 relative z-10 p-8">
                    <span className="text-[10rem] block mb-10 opacity-10 animate-float">📖</span>
                    <p className="text-2xl md:text-3xl font-black">
                      {lang === 'ar' ? 'املأ المحاكاة لتعيش سحر التجربة' : 'Fill simulation to live the experience'}
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Album Section */}
        {album.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-7xl mx-auto"
          >
            <div className="flex items-center gap-6 mb-12">
              <h3 className="text-3xl md:text-5xl font-black text-mhkah-dark">{t.albumTitle}</h3>
              <div className="h-1 flex-grow bg-mhkah-dark/5"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {album.map((entry, idx) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, rotate: idx % 2 === 0 ? -2 : 2 }}
                  whileInView={{ opacity: 1, rotate: 0 }}
                  whileHover={{ y: -10, rotate: idx % 2 === 0 ? 1 : -1 }}
                  className="bg-white p-8 rounded-[2rem] shadow-xl border border-mhkah-dark/5 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-2 h-full bg-mhkah-sand"></div>
                  <div className="mb-6 flex justify-between items-start">
                    <span className="text-4xl">🍃</span>
                    <span className="text-xs font-black text-mhkah-secondary/40 uppercase tracking-widest">{entry.date}</span>
                  </div>
                  <h4 className="font-black text-xl text-mhkah-dark mb-4">{entry.name}</h4>
                  <p className="text-mhkah-deep/60 line-clamp-4 text-sm font-medium leading-relaxed italic">
                    "{entry.content}"
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default StoryDemo;
