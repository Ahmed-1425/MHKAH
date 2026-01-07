
import { Founder } from './types';

export const TRANSLATIONS = {
  ar: {
    heroTitle: "مِحكاة... تجربة تُحيي حكايات الأرض بعيون الابتكار",
    heroDesc: "تجاوز حدود الزيارة التقليدية؛ نحن نصوغ لك رحلة غامرة في قلب مزارع السعودية، حيث يتحول كل غصن إلى فصلٍ في قصتك الشخصية، مدفوعةً بذكاء اصطناعي يفهم شغفك.",
    tryNow: "ابدأ رحلتك",
    howItWorks: "اكتشف التجربة",
    heroTagline: "تقنية ذكية • إرث أصيل • سياحة مستدامة",
    whatIsTitle: "عن مِحكاة",
    whatIsDesc: "مِحكاة ليست مجرد منصة، بل هي رفيقك الرقمي في مزارع الحمضيات. عبر وكيل ذكاء اصطناعي متطور، نقوم بتحويل البيانات المكانية وتفاعلاتك الحية إلى قصص فريدة تُحفظ في ذاكرتك وتكتمل مع كل عودة.",
    howSteps: [
      { title: "دوّن حضورك", icon: "👤" },
      { title: "اختر منظورك (طفل / عائلة / سائح)", icon: "🎭" },
      { title: "التقط تفاصيل الطبيعة", icon: "📸" },
      { title: "دع الذكاء الاصطناعي ينسج حكايتك", icon: "✨" },
      { title: "خلّد قصتك للزيارات القادمة", icon: "📖" }
    ],
    visionTitle: "إيقاظ العملاق النائم في السياحة الزراعية",
    visionDesc: "تلتزم مِحكاة بريادة التحول في قطاع السياحة الريفية بما يتماشى مع رؤية السعودية 2030، محولةً المزارع التقليدية إلى وجهات ثقافية واقتصادية نابضة بالحياة عبر دمج التقنية العميقة بالإرث الطبيعي.",
    visionCard1: "أثر استراتيجي",
    visionCard2: "إرث سعودي أصيل",
    demoTitle: "محراب الحكايات",
    demoDesc: "هذه مسودة محاكاة لقصتك الأولى لتوضيح كيفية عمل النظام فقط.",
    demoDisclaimer: "ملاحظة: هذه مجرد محاكاة تفاعلية. لتجربة الواقع المعزز والذكاء الاصطناعي الفعلي في المزرعة، يرجى التوجه للقسم بالأسفل.",
    demoGoToActual: "الذهاب للتجربة الفعلية بالأسفل",
    formName: "الاسم الكريم",
    formType: "نمط الزيارة",
    formPlant: "عنصر الطبيعة",
    generateBtn: "صياغة الحكاية",
    types: ["مستكشف صغير", "عائلة", "سائح عالمي"],
    plants: ["شجرة ليمون عتيقة", "برتقال يافع", "عبق النعناع", "نخلة شامخة"],
    albumTitle: "أرشيف حكاياتك",
    foundersTitle: "رؤية المؤسسين",
    finalCtaTitle: "جاهز تعيش التجربة الفعلية؟",
    finalCtaDesc: "الآن يمكنك الانتقال للتطبيق الحقيقي وبدء حكايتك في المزارع.",
    finalCtaBtn: "انطلق للتجربة الفعلية الآن",
    contact: "تواصل الآن",
    close: "إغلاق",
    viewBrief: "عرض نبذة"
  },
  en: {
    heroTitle: "MHKAH: Breathing Life into the Land’s Untold Stories",
    heroDesc: "Go beyond the ordinary. We craft immersive journeys in the heart of Saudi farms, where every leaf becomes a chapter in your personal story, powered by AI that understands your curiosity.",
    tryNow: "Begin Journey",
    howItWorks: "Discover the Vision",
    heroTagline: "Smart Tech • Pure Heritage • Sustainable Tourism",
    whatIsTitle: "About MHKAH",
    whatIsDesc: "MHKAH is more than a platform; it is your digital narrator in citrus groves. Through an advanced AI agent, we transform spatial data and live interactions into unique tales that stay with you and grow with every visit.",
    howSteps: [
      { title: "Register Presence", icon: "👤" },
      { title: "Choose Lens (Child / Family / Tourist)", icon: "🎭" },
      { title: "Capture Nature's Details", icon: "📸" },
      { title: "Let AI Weave Your Tale", icon: "✨" },
      { title: "Immortalize Your Story", icon: "📖" }
    ],
    visionTitle: "Awakening the Agritourism Giant",
    visionDesc: "MHKAH is committed to pioneering rural tourism in line with Saudi Vision 2030, transforming traditional farms into vibrant cultural and economic destinations by merging deep tech with natural heritage.",
    visionCard1: "Strategic Impact",
    visionCard2: "100% Saudi Heritage",
    demoTitle: "The Story Sanctuary",
    demoDesc: "This is a draft simulation to demonstrate how the system works.",
    demoDisclaimer: "Note: This is only an interactive simulation. For the actual AI & AR farm experience, please scroll to the section below.",
    demoGoToActual: "Go to Actual Experience below",
    formName: "Full Name",
    formType: "Visit Mode",
    formPlant: "Nature Element",
    generateBtn: "Craft My Story",
    types: ["Young Explorer", "Family", "Global Tourist"],
    plants: ["Ancient Lemon Tree", "Young Orange", "Fragrant Mint", "Majestic Palm"],
    albumTitle: "Your Story Archive",
    foundersTitle: "The Visionaries",
    finalCtaTitle: "Ready for the Real Experience?",
    finalCtaDesc: "Now you can proceed to the real application and start your story in the farms.",
    finalCtaBtn: "Go to Actual Experience Now",
    contact: "Connect Now",
    close: "Close",
    viewBrief: "View Brief"
  }
};

export const FOUNDERS: Founder[] = [
  {
    id: "ahmed",
    name: { ar: "أحمد بن خالد الرشيد", en: "Ahmed Khalid Alrasheed" },
    image: "https://i.postimg.cc/0KwMX25H/PHOTO-2025-04-09-11-20-52.jpg",
    bio: {
      ar: "أنا أحمد بن خالد الرشيد، طالب علوم حاسب في جامعة شقراء، ومهندس ذكاء اصطناعي، ومطور iOS، ومطور برمجيات متكامل. أعمل على تطوير حلول تقنية مبتكرة تجمع بين الذكاء الاصطناعي والتطوير الحديث في مجالات السياحة الذكية، والخدمات الرقمية، وريادة الأعمال لتحقيق أثر عملي ومستدام.\n\nحققت المركز الأول في هاكاثون المبادرات الشبابية، والمركز الثاني في هاكاثون Qualithon، والمركز الثاني في مسابقة قروش لريادة الأعمال 2025، إضافة إلى المركز الأول في المنتدى العلمي الجامعي (2023 و2025) والمركز الثالث (2024). أسعى لبناء منتجات ذكية تتمحور حول الإنسان وتسهم في تطوير تجربة الزائر وتعزيز مستقبل أكثر ذكاءً وشمولية.",
      en: "I am Ahmed Khalid Alrasheed, a Computer Science student at Shaqra University, AI Engineer, iOS Developer, and Full-stack Developer. I focus on developing innovative technical solutions merging AI with modern development in smart tourism, digital services, and entrepreneurship to achieve practical and sustainable impact.\n\nI achieved 1st place in the Youth Initiatives Hackathon, 2nd in Qualithon, and 2nd in the Karoush Entrepreneurship Competition 2025, in addition to 1st place in the University Scientific Forum (2023 and 2025) and 3rd place (2024). I strive to build human-centric smart products that enhance the visitor experience."
    },
    link: "https://ahmedk-digital-card.netlify.app/"
  },
  {
    id: "amirah",
    name: { ar: "أميرة بنت خالد الدعجاني", en: "Amirah Khalid Aldajani" },
    image: "https://i.postimg.cc/NyCKgr53/PHOTO-2025-12-21-22-18-05.jpg",
    bio: {
      ar: "أنا أميرة بنت خالد الدعجاني، طالبة في السنة الأخيرة بتخصص علوم الحاسب – مسار الذكاء الاصطناعي، أمتلك خبرة عملية في مجالات الذكاء الاصطناعي، إنترنت الأشياء (IoT)، أتمته العمليات (RPA)، وتحليل البيانات.\n\nشاركت في عدد من البرامج التدريبية والتطبيقات العملية، وأسهمت في تطوير حلول تقنية مبتكرة، من بينها أنظمة ترجمة لغة الإشارة الذكية، ومشاريع الزراعة الذكية المعتمدة على الذكاء الاصطناعي وإنترنت الأشياء. كما حققت المركز الثاني في مسابقة قروش لريادة الأعمال لعام 2025.\n\nأتميز بقدرتي على التحليل، والتطوير، وإدارة المشاريع التقنية من مرحلة الفكرة حتى التنفيذ، إلى جانب امتلاكي مهارات قوية في القيادة، التواصل، وحل المشكلات. أسعى إلى الإسهام في دعم التحول الرقمي وبناء حلول تقنية مستدامة.",
      en: "I am Amirah Khalid Aldajani, a senior Computer Science student specialized in AI. I have practical experience in AI, IoT, RPA, and Data Analysis.\n\nI participated in several training programs and practical applications, contributing to the development of innovative technical solutions, including smart sign language translation systems and AI-IoT based smart agriculture projects. I also achieved 2nd place in the King of Entrepreneurs Competition 2025.\n\nI am distinguished by my ability to analyze, develop, and manage technical projects from ideation to execution, along with strong leadership, communication, and problem-solving skills."
    },
    link: "https://amirahk-digital-card.netlify.app/"
  }
];
