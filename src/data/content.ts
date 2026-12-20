// All business facts below come from marketinginpixels.com (checked 2026-12-17).
// Do not add services, stats, clients or testimonials that are not on that site.

export type Lang = "en" | "ar"

export const WHATSAPP_NUMBER = "971561633967"
export const WHATSAPP_DISPLAY = "+971 56 163 3967"
export const EMAIL = "hello@marketinginpixels.com"
export const INSTAGRAM_URL = "https://www.instagram.com/marketinginpixels"
export const BROCHURE_URL =
  "https://marketinginpixels.com/wp-content/uploads/2025/09/Brochure-Marketing-In-Pixels.pdf"

// Create a key for the company inbox at web3forms.com and paste it here.
// Until then the contact form sends the enquiry through WhatsApp instead.
export const WEB3FORMS_ACCESS_KEY = "REPLACE_WITH_MIP_WEB3FORMS_KEY"

export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

export type Service = {
  slug: string
  icon: "branding" | "design" | "media" | "web" | "social" | "ads"
  title: Record<Lang, string>
  headline: Record<Lang, string>
  desc: Record<Lang, string>
  items: Record<Lang, string[]>
}

export const SERVICES: Service[] = [
  {
    slug: "branding-rebranding",
    icon: "branding",
    title: { en: "1.Branding & Rebranding", ar: "الهوية البصرية وإعادة التموضع" },
    headline: { en: "Build a brand that stands out.", ar: "ابنِ علامة تبرز بين المنافسين." },
    desc: {
      en: "Brand identities that look right and connect with the people you want to reach, built with purpose and kept consistent everywhere.",
      ar: "هويات بصرية تبدو صحيحة وتصل إلى الجمهور الذي تريد الوصول إليه، مبنية بهدف ومتسقة في كل مكان.",
    },
    items: {
      en: ["Brand strategy", "Visual identity", "Brand guidelines", "Brand collateral"],
      ar: ["استراتيجية العلامة", "الهوية البصرية", "دليل الهوية", "مطبوعات العلامة"],
    },
  },
  {
    slug: "graphic-design",
    icon: "design",
    title: { en: "Graphic Design", ar: "التصميم الجرافيكي" },
    headline: { en: "Designs that speak for your brand.", ar: "تصاميم تتحدث باسم علامتك." },
    desc: {
      en: "Design that communicates, engages and leaves a lasting impression, in English and Arabic.",
      ar: "تصميم يتواصل ويجذب ويترك انطباعاً يدوم، بالإنجليزية والعربية.",
    },
    items: {
      en: ["Brand identity assets", "Marketing and advertising design", "Social media creatives", "Packaging and label design"],
      ar: ["عناصر الهوية البصرية", "تصميم التسويق والإعلان", "تصاميم السوشيال ميديا", "تصميم التغليف والملصقات"],
    },
  },
  {
    slug: "multimedia-content-creation",
    icon: "media",
    title: { en: "Multimedia Content Creation", ar: "إنتاج المحتوى المرئي" },
    headline: { en: "Visual stories that sell.", ar: "قصص بصرية تبيع." },
    desc: {
      en: "Commercial photography and video that show your product, your place and your people at their best.",
      ar: "تصوير تجاري وفيديو يظهران منتجك ومكانك وفريقك في أفضل صورة.",
    },
    items: {
      en: ["Commercial photography", "Videography", "Reels and short-form content", "Event coverage"],
      ar: ["التصوير التجاري", "تصوير الفيديو", "الريلز والمحتوى القصير", "تغطية الفعاليات"],
    },
  },
  {
    slug: "website-development-seo",
    icon: "web",
    title: { en: "Website Development & SEO", ar: "تطوير المواقع وتحسين محركات البحث" },
    headline: { en: "Websites that work for you.", ar: "مواقع تعمل لصالحك." },
    desc: {
      en: "Fast, modern, mobile-friendly websites, built to be found on search and to turn visits into enquiries.",
      ar: "مواقع سريعة وحديثة ومتوافقة مع الهاتف، مبنية لتظهر في البحث وتحوّل الزيارات إلى طلبات.",
    },
    items: {
      en: ["Business and e-commerce sites", "Landing and portfolio pages", "UI/UX and responsive design", "SEO setup, speed and analytics"],
      ar: ["مواقع الشركات والمتاجر", "صفحات الهبوط والأعمال", "تجربة وواجهة المستخدم", "إعداد SEO والسرعة والتحليلات"],
    },
  },
  {
    slug: "social-media-marketing",
    icon: "social",
    title: { en: "Social Media Marketing", ar: "التسويق عبر السوشيال ميديا" },
    headline: { en: "Social media that builds brands.", ar: "سوشيال ميديا تبني العلامات." },
    desc: {
      en: "Your presence managed end to end across Instagram, Facebook, LinkedIn and TikTok, from strategy to reporting.",
      ar: "حضورك يُدار من البداية إلى النهاية على إنستغرام وفيسبوك ولينكدإن وتيك توك، من الاستراتيجية إلى التقارير.",
    },
    items: {
      en: ["Strategy and content calendars", "Design and copywriting", "Posting and community engagement", "Reporting and analytics"],
      ar: ["الاستراتيجية وتقويم المحتوى", "التصميم وكتابة النصوص", "النشر والتفاعل مع الجمهور", "التقارير والتحليلات"],
    },
  },
  {
    slug: "paid-advertising-services",
    icon: "ads",
    title: { en: "Paid Advertising Services", ar: "خدمات الإعلانات المدفوعة" },
    headline: { en: "Designed for growth, not just clicks.", ar: "مصممة للنمو، لا للنقرات فقط." },
    desc: {
      en: "Campaigns on Google, Instagram, Facebook, LinkedIn and TikTok, planned around leads, sales, bookings and registrations.",
      ar: "حملات على جوجل وإنستغرام وفيسبوك ولينكدإن وتيك توك، مخططة حول العملاء المحتملين والمبيعات والحجوزات والتسجيلات.",
    },
    items: {
      en: ["Planning and campaign setup", "Audience targeting", "Ad creative", "Budget management, optimisation and reporting"],
      ar: ["التخطيط وإعداد الحملات", "استهداف الجمهور", "تصميم الإعلانات", "إدارة الميزانية والتحسين والتقارير"],
    },
  },
]

export const STATS: { value: number; prefix?: string; suffix: string; label: Record<Lang, string> }[] = [
  { value: 85, suffix: "+", label: { en: "Happy clients", ar: "عميل سعيد" } },
  { value: 11, suffix: "+", label: { en: "Expert professionals", ar: "خبيراً في الفريق" } },
  { value: 4, suffix: "+", label: { en: "Years in operation", ar: "سنوات من العمل" } },
  { value: 650, prefix: "AED ", suffix: "K+", label: { en: "Worth of ads managed", ar: "قيمة إعلانات مُدارة" } },
]

export const CLIENTELE = [
  "Embassy of Sweden Abu Dhabi",
  "AVENIR",
  "BCTS",
  "Diwi Honey",
  "Rosewater Fine Dining",
  "Chunri Collection",
  "Self Hour Coaching",
  "Madurai Uma Mess",
  "Zaitoon Restaurant",
  "Stroopwafel Cafe",
  "Kiddie Express",
  "Sasha Dandashi",
  "Nazca Gulf",
  "Maestros Football Academy",
  "Muay Thai Battle Conquer",
]

export const CASES: {
  metric: string
  tag: Record<Lang, string>
  result: Record<Lang, string>
  client: string
}[] = [
  {
    metric: "9x",
    tag: { en: "Lead generation · Registrations", ar: "جلب العملاء · التسجيلات" },
    result: { en: "growth in just 1.5 years", ar: "نمو في سنة ونصف فقط" },
    client: "Maestros Football Academy, Abu Dhabi",
  },
  {
    metric: "3x",
    tag: { en: "Brand awareness · Footfall", ar: "الوعي بالعلامة · الإقبال" },
    result: { en: "growth in just 6 months", ar: "نمو في 6 أشهر فقط" },
    client: "Rosewater Fine Dining, Abu Dhabi",
  },
]

export const VALUES: { title: Record<Lang, string>; desc: Record<Lang, string> }[] = [
  {
    title: { en: "Creative, not complicated", ar: "إبداع بلا تعقيد" },
    desc: {
      en: "Ideas you can understand, approve and launch without a long explanation.",
      ar: "أفكار تفهمها وتعتمدها وتطلقها دون شرح طويل.",
    },
  },
  {
    title: { en: "Strategy before design", ar: "الاستراتيجية قبل التصميم" },
    desc: {
      en: "We define the goal and the audience first, then design towards it.",
      ar: "نحدد الهدف والجمهور أولاً، ثم نصمم في اتجاهه.",
    },
  },
  {
    title: { en: "Honest communication", ar: "تواصل صادق" },
    desc: {
      en: "Clear updates, realistic timelines and feedback asked for, not avoided.",
      ar: "تحديثات واضحة ومواعيد واقعية وطلب للملاحظات لا تجنب لها.",
    },
  },
  {
    title: { en: "Long-term partnerships", ar: "شراكات طويلة الأمد" },
    desc: {
      en: "Most clients stay, because the work keeps moving their business forward.",
      ar: "معظم العملاء يستمرون، لأن العمل يواصل دفع أعمالهم إلى الأمام.",
    },
  },
]

export const PROCESS: { title: Record<Lang, string>; desc: Record<Lang, string> }[] = [
  {
    title: { en: "Discover", ar: "الاكتشاف" },
    desc: { en: "We learn your business, your market and what success looks like.", ar: "نتعرف على عملك وسوقك وما يعنيه النجاح بالنسبة لك." },
  },
  {
    title: { en: "Strategize", ar: "الاستراتيجية" },
    desc: { en: "A clear plan for brand, content, channels and budget.", ar: "خطة واضحة للعلامة والمحتوى والقنوات والميزانية." },
  },
  {
    title: { en: "Create", ar: "الإنتاج" },
    desc: { en: "Design, photo, video and copy, produced under one roof.", ar: "التصميم والتصوير والفيديو والنصوص، كلها تحت سقف واحد." },
  },
  {
    title: { en: "Launch", ar: "الإطلاق" },
    desc: { en: "Campaigns and content go live on schedule, checked before they ship.", ar: "الحملات والمحتوى ينطلقان في الموعد، بعد المراجعة." },
  },
  {
    title: { en: "Optimize", ar: "التحسين" },
    desc: { en: "We measure, report and improve what the numbers show.", ar: "نقيس ونرفع التقارير ونحسّن ما تظهره الأرقام." },
  },
]

// Shortened from the testimonials published on marketinginpixels.com,
// trimmed for layout. Restore the full wording before launch if preferred.
export const TESTIMONIALS: { name: string; role: string; quote: Record<Lang, string> }[] = [
  {
    name: "Coach Josh & Coach Luke",
    role: "Founders, Maestros Football, Abu Dhabi",
    quote: {
      en: "An integral part of our business. Professional, proactive and reliable, we now see them as an essential part of our business.",
      ar: "جزء أساسي من عملنا. احترافية ومبادرة وموثوقية، أصبحنا نراهم جزءاً لا يتجزأ من فريقنا.",
    },
  },
  {
    name: "Ms. Kiran Sharma",
    role: "Owner, Kiddie Express, Dubai",
    quote: {
      en: "Extremely supportive and efficient, prompt in communication, works to your budget and delivers in tight deadlines.",
      ar: "دعم وكفاءة عاليان، تواصل سريع، عمل ضمن الميزانية وتسليم في مواعيد ضيقة.",
    },
  },
  {
    name: "Mr. Lloyd Diaz",
    role: "Manager, Nazca Gulf Property Management, Abu Dhabi",
    quote: {
      en: "Detail capture and quick execution with practical ideas. It gives our business an extra edge in enhanced visibility.",
      ar: "التقاط للتفاصيل وتنفيذ سريع بأفكار عملية. منح عملنا ميزة إضافية في الظهور.",
    },
  },
  {
    name: "Ms. Shweta Vikram Sharma",
    role: "Owner, Chunri Collections, Abu Dhabi",
    quote: {
      en: "They tried to understand my needs very well and were very flexible. More of a partner than an outsourced team.",
      ar: "حاولوا فهم احتياجاتي جيداً وكانوا مرنين جداً. شريك أكثر منهم فريقاً خارجياً.",
    },
  },
  {
    name: "Ms. Sabrina Lina",
    role: "Owner, Diwi Honey, Dubai",
    quote: {
      en: "Great support during our logo, business card and flyer design. Highly recommended for quality professional work.",
      ar: "دعم كبير في تصميم الشعار وبطاقة العمل والمنشورات. أنصح بهم لعمل احترافي عالي الجودة.",
    },
  },
  {
    name: "Ms. Priya Sivaram",
    role: "Founder, Self Hour Coaching, Abu Dhabi",
    quote: {
      en: "My website turned out exactly like I envisioned it, and my portfolio shoot was super comfortable.",
      ar: "موقعي ظهر تماماً كما تخيلته، وجلسة التصوير كانت مريحة جداً.",
    },
  },
]

export const FAQS: { q: Record<Lang, string>; a: Record<Lang, string> }[] = [
  {
    q: { en: "What does Marketing in Pixels do?", ar: "ماذا تقدم Marketing in Pixels؟" },
    a: {
      en: "Branding and rebranding, graphic design, multimedia content creation, website development and SEO, social media marketing, and paid advertising. Strategy, creativity and execution under one roof.",
      ar: "الهوية البصرية وإعادة التموضع، التصميم الجرافيكي، إنتاج المحتوى المرئي، تطوير المواقع وSEO، التسويق عبر السوشيال ميديا، والإعلانات المدفوعة. الاستراتيجية والإبداع والتنفيذ تحت سقف واحد.",
    },
  },
  {
    q: { en: "Where are you based, and who do you work with?", ar: "أين مقركم، ومع من تعملون؟" },
    a: {
      en: "We are based in Abu Dhabi, UAE, and partner with startups, SMEs and established brands in the UAE and beyond.",
      ar: "مقرنا في أبوظبي، الإمارات، ونعمل مع الشركات الناشئة والصغيرة والمتوسطة والعلامات الراسخة في الإمارات وخارجها.",
    },
  },
  {
    q: { en: "Can you create content in Arabic and English?", ar: "هل تنتجون محتوى بالعربية والإنجليزية؟" },
    a: {
      en: "Yes. Social media creatives, posts, stories, reels covers and carousels are produced in English and Arabic.",
      ar: "نعم. تصاميم السوشيال ميديا والمنشورات والقصص وأغلفة الريلز والكاروسيل تُنتج بالإنجليزية والعربية.",
    },
  },
  {
    q: { en: "How do we start?", ar: "كيف نبدأ؟" },
    a: {
      en: "Tell us about your requirements on WhatsApp or through the form. We discover your goals, propose a strategy, then create and launch.",
      ar: "أخبرنا باحتياجاتك عبر واتساب أو النموذج. نكتشف أهدافك، نقترح استراتيجية، ثم ننتج ونطلق.",
    },
  },
  {
    q: { en: "How much does it cost?", ar: "كم تكلفة الخدمات؟" },
    a: {
      en: "It depends on the scope. Share your goals and budget range, and we will quote for exactly what your business needs, nothing more.",
      ar: "يعتمد ذلك على نطاق العمل. شاركنا أهدافك ونطاق ميزانيتك، وسنقدم عرضاً لما يحتاجه عملك بالضبط، لا أكثر.",
    },
  },
  {
    q: { en: "Can I see your company brochure?", ar: "هل يمكنني الاطلاع على ملف الشركة؟" },
    a: {
      en: "Yes, the brochure is linked in the hero and the footer of this page, ready to download.",
      ar: "نعم، ملف الشركة مرتبط في أعلى هذه الصفحة وأسفلها، جاهز للتحميل.",
    },
  },
]

export const UI = {
  nav: {
    services: { en: "Services", ar: "الخدمات" },
    work: { en: "Work", ar: "أعمالنا" },
    about: { en: "About", ar: "من نحن" },
    process: { en: "Process", ar: "طريقة العمل" },
    faq: { en: "FAQ", ar: "الأسئلة" },
    contact: { en: "Contact", ar: "تواصل" },
  },
  heroBadge: { en: "Digital marketing agency · Abu Dhabi, UAE", ar: "وكالة تسويق رقمي · أبوظبي، الإمارات" },
  heroTitle: { en: "We bring your business vision to life.", ar: "نحوّل رؤية عملك إلى واقع." },
  heroSub: {
    en: "A results-driven agency connecting strategy, creativity and execution under one roof. We help brands define their identity, craft compelling content and launch campaigns that convert.",
    ar: "وكالة تركز على النتائج وتربط الاستراتيجية بالإبداع والتنفيذ تحت سقف واحد. نساعد العلامات على تحديد هويتها وصناعة محتوى مقنع وإطلاق حملات تحقق التحويل.",
  },
  heroCta: { en: "Chat on WhatsApp", ar: "تحدث عبر واتساب" },
  heroCta2: { en: "See our services", ar: "شاهد خدماتنا" },
  brochure: { en: "Download brochure", ar: "تحميل ملف الشركة" },
  waHero: {
    en: "Hello Marketing in Pixels, I would like to talk about growing my business.",
    ar: "مرحباً Marketing in Pixels، أود التحدث عن تنمية عملي.",
  },
  servicesTitle: { en: "Everything your brand needs to be chosen.", ar: "كل ما تحتاجه علامتك لتُختار." },
  servicesSub: {
    en: "Six services, one team. Pick one, or let us build the whole system behind your growth.",
    ar: "ست خدمات وفريق واحد. اختر خدمة واحدة، أو دعنا نبني النظام الكامل خلف نموك.",
  },
  askService: { en: "Ask about this service", ar: "اسأل عن هذه الخدمة" },
  workTitle: { en: "Work that moved the numbers.", ar: "أعمال حرّكت الأرقام." },
  clienteleTitle: { en: "Brands and startups who trust us", ar: "علامات وشركات ناشئة تثق بنا" },
  aboutTitle: { en: "A creative digital agency in Abu Dhabi.", ar: "وكالة رقمية إبداعية في أبوظبي." },
  aboutSub: {
    en: "Designers, marketers, content creators and strategists partnering with startups, SMEs and established brands, from a small creative studio to a full-service agency serving the UAE and beyond.",
    ar: "مصممون ومسوقون وصناع محتوى واستراتيجيون يعملون مع الشركات الناشئة والصغيرة والمتوسطة والعلامات الراسخة، من استوديو إبداعي صغير إلى وكالة متكاملة تخدم الإمارات وخارجها.",
  },
  processTitle: { en: "Clear steps, reviewed with you.", ar: "خطوات واضحة، تُراجع معك." },
  testimonialsTitle: { en: "What our clients say about us.", ar: "ماذا يقول عملاؤنا عنا." },
  faqTitle: { en: "Questions, answered straight.", ar: "أسئلة، بإجابات مباشرة." },
  contactTitle: { en: "Let's talk about your brand.", ar: "لنتحدث عن علامتك." },
  contactSub: {
    en: "Tell us about your requirements and watch us turn your digital goals into reality.",
    ar: "أخبرنا باحتياجاتك وشاهدنا نحوّل أهدافك الرقمية إلى واقع.",
  },
  form: {
    name: { en: "Full name", ar: "الاسم الكامل" },
    email: { en: "Email", ar: "البريد الإلكتروني" },
    phone: { en: "Phone / WhatsApp", ar: "الهاتف / واتساب" },
    service: { en: "Service you need", ar: "الخدمة التي تحتاجها" },
    budget: { en: "Monthly budget (AED)", ar: "الميزانية الشهرية (درهم)" },
    message: { en: "Tell us about your project", ar: "أخبرنا عن مشروعك" },
    send: { en: "Send enquiry", ar: "إرسال الطلب" },
    sending: { en: "Sending...", ar: "جارٍ الإرسال..." },
    sent: { en: "Message sent. We will reply soon.", ar: "تم إرسال الرسالة. سنرد قريباً." },
    failed: { en: "Sending failed. Please use WhatsApp instead.", ar: "فشل الإرسال. استخدم واتساب بدلاً من ذلك." },
    other: { en: "Something else", ar: "شيء آخر" },
    notSure: { en: "Not sure yet", ar: "لست متأكداً بعد" },
  },
  location: { en: "Abu Dhabi, United Arab Emirates", ar: "أبوظبي، الإمارات العربية المتحدة" },
  footerLine: {
    en: "A creative digital agency based in Abu Dhabi, delivering branding, design, websites and content that helps brands grow.",
    ar: "وكالة رقمية إبداعية مقرها أبوظبي، تقدم الهوية والتصميم والمواقع والمحتوى الذي يساعد العلامات على النمو.",
  },
  rights: { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
  skip: { en: "Skip to content", ar: "تخطَّ إلى المحتوى" },
} as const
