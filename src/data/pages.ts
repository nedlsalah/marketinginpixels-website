import type { Lang } from "./content"
import { SERVICE_IMAGES } from "./images"

// Draft starter articles written for this rebuild (the current blog has no
// posts). Salah/company to approve or replace before launch.
export type Article = {
  slug: string
  image: string
  title: Record<Lang, string>
  excerpt: Record<Lang, string>
  body: string[]
  bodyAr: string[]
}

export const ARTICLES: Article[] = [
  {
    slug: "branding-mistakes",
    image: SERVICE_IMAGES["branding-rebranding"],
    title: {
      en: "5 branding mistakes that make a good business look small",
      ar: "5 أخطاء في الهوية تجعل عملاً جيداً يبدو صغيراً",
    },
    excerpt: {
      en: "Your product can be excellent and still lose to a weaker competitor with a clearer identity. Here is what usually goes wrong.",
      ar: "قد يكون منتجك ممتازاً وتخسر أمام منافس أضعف بهوية أوضح. إليك ما يحدث عادة.",
    },
    body: [
      "Most businesses do not have a quality problem. They have a clarity problem. A customer sees your logo, your Instagram, your packaging and your website, and each one tells a slightly different story. That inconsistency reads as risk, and risk makes people choose the safer looking option.",
      "The first mistake is designing a logo before defining the brand. A logo is one piece of an identity system: colors, typography, imagery and tone of voice all have to work together. Without that system, every new design starts from zero and drifts further from the last one.",
      "The second is copying the category. If every competitor uses the same colors and the same claims, blending in feels safe but guarantees you are forgettable. Distinct does not mean loud. It means recognizable in one second, in a feed, on a shelf, on a sign.",
      "The third is inconsistency across touchpoints. The menu says one thing, the Instagram another, the website a third. Customers notice, even if they cannot name what feels off. Brand guidelines exist to stop that drift, and they only work when the whole team actually uses them.",
      "Fix the system before you fix the pieces. Define who you serve, what you promise and how you look and sound, then rebuild the pieces inside that system. That is the difference between a logo and a brand.",
    ],
    bodyAr: [
      "معظم الأعمال ما عندهاش مشكل جودة، عندها مشكل وضوح. العميل كيشوف اللوغو وإنستغرام والتغليف والموقع، وكل واحد كيحكي قصة مختلفة شوية. هاد عدم الاتساق كيبان خطر، والخطر كيخلي الناس يختارو اللي باين أكثر أماناً.",
      "الخطأ الأول هو تصميم لوغو قبل تعريف العلامة. اللوغو غير جزء من نظام هوية: الألوان والخطوط والصور ونبرة الصوت خاصهم يخدمو مجموعين.",
      "الخطأ الثاني هو نسخ المنافسين. إلا كان كلشي كيستعمل نفس الألوان ونفس الوعود، غادي تتنسى. التميز ماشي الصراخ، هو أنك تتعرف في ثانية وحدة.",
      "الخطأ الثالث هو عدم الاتساق بين نقاط التواصل. القائمة كتقول حاجة، وإنستغرام حاجة أخرى، والموقع حاجة ثالثة. العملاء كيلاحظو.",
      "صلح النظام قبل ما تصلح القطع. حدد شكون كتخدم، شنو كتوعد، وكيفاش كتبان وكتهضر، من بعد عاود بناء القطع داخل هاد النظام.",
    ],
  },
  {
    slug: "social-media-system",
    image: SERVICE_IMAGES["social-media-marketing"],
    title: {
      en: "Posting every day is not a strategy. A system is.",
      ar: "النشر كل يوم ليس استراتيجية. النظام هو الاستراتيجية.",
    },
    excerpt: {
      en: "Consistency matters, but volume without a system burns budget and team energy. Here is how a content system actually works.",
      ar: "الاستمرارية مهمة، لكن الحجم دون نظام يحرق الميزانية وطاقة الفريق. إليك كيف يعمل نظام المحتوى فعلاً.",
    },
    body: [
      "Many brands post daily and still see flat results. The problem is rarely effort. It is that each post is invented on the day, with no connection to an offer, a funnel or a measurable goal.",
      "A content system starts with pillars: the three to five topics your brand can own, tied to what you sell. Every post then has a job, to teach, to prove, to show the product, or to convert. If a post has no job, it does not ship.",
      "Next comes a calendar built ahead, not day by day. Design, copy and video are produced in batches, in English and Arabic where the audience needs both, so quality stays high and deadlines stop being emergencies.",
      "Finally, reporting closes the loop. Reach and likes are weak signals. Saves, shares, profile visits, messages and sales tell you what to make more of. Review monthly, double down on what worked, cut what did not.",
      "Post less randomly and more deliberately. A system turns social media from a daily chore into a growth channel you can measure.",
    ],
    bodyAr: [
      "بزاف العلامات كتنشر كل يوم والنتائج ثابتة. المشكل نادراً هو الجهد، هو أن كل منشور كيخترع في نفس النهار بلا علاقة بعرض أو هدف قابل للقياس.",
      "نظام المحتوى كيبدا بركائز: ثلاثة حتى خمسة مواضيع تقدر علامتك تملكها ومرتبطة بما تبيع. كل منشور عندو خدمة: يعلم، يثبت، يعرض المنتج، أو يحول.",
      "من بعد كيجي تقويم مبني مسبقاً، ماشي نهار بنهار. التصميم والنص والفيديو كيتصاوبو على دفعات بالإنجليزية والعربية.",
      "أخيراً، التقارير كتسد الحلقة. الحفظ والمشاركة وزيارات الملف والرسائل والمبيعات كتقول ليك شنو تصاوب أكثر.",
      "انشر أقل بعشوائية وأكثر بقصد. النظام كيحول السوشيال ميديا من مهمة يومية لقناة نمو تقدر تقيسها.",
    ],
  },
  {
    slug: "website-speed-seo",
    image: SERVICE_IMAGES["website-development-seo"],
    title: {
      en: "Your website is slow, and Google noticed before your customers did",
      ar: "موقعك بطيء، وجوجل لاحظ قبل عملائك",
    },
    excerpt: {
      en: "Speed is not a technical detail. It decides whether visitors stay, whether ads convert and whether search sends you traffic at all.",
      ar: "السرعة ليست تفصيلاً تقنياً. إنها تقرر بقاء الزوار وتحويل الإعلانات ووصول زيارات البحث إليك.",
    },
    body: [
      "A visitor from an ad gives your page a few seconds. If the hero is still loading, they are gone, and you paid for that click. Slow pages quietly tax every campaign you run.",
      "Search engines measure the same thing. Core Web Vitals, mobile usability and clean structure all feed into whether your site is shown for the searches your customers actually make.",
      "The usual causes are boring: oversized images, heavy themes, too many plugins and scripts loading before the content. The fixes are equally practical. Compress and resize media, load only what the page needs, and build on a lean stack.",
      "Speed alone is not SEO. Titles, headings, internal links and genuinely useful content decide relevance. But a fast, clear, mobile-first site gives that content a fair chance to rank and convert.",
      "Treat your website like your best salesperson: available always, quick to answer, and clear about the next step. If it loads slowly, it is none of those.",
    ],
    bodyAr: [
      "زائر من إعلان كيعطي صفحتك ثواني قليلة. إلا كان البطل باقي كيتحمل، مشى، وخلصتي على ديك النقرة.",
      "محركات البحث كتقيس نفس الشيء. مؤشرات الويب الأساسية وسهولة الموبايل والبنية النظيفة كتأثر على ظهور موقعك.",
      "الأسباب عادية: صور كبيرة، قوالب ثقيلة، إضافات وسكريبتات كثيرة. الحلول عملية: ضغط الوسائط وتحميل ما تحتاجه الصفحة فقط.",
      "السرعة بوحدها ماشي SEO. العناوين والروابط الداخلية والمحتوى المفيد كيقررو الصلة، ولكن موقع سريع وواضح كيعطي المحتوى فرصة عادلة.",
      "عامل موقعك بحال أحسن بائع عندك: متاح دائماً، سريع الجواب، وواضح في الخطوة الجاية.",
    ],
  },

{
  slug: "content-marketing-abu-dhabi-guide",
  image: "/marketinginpixels-website/blog/b1.webp",
  title: {
    en: "Content Marketing in Abu Dhabi: A Practical Guide for Businesses That Want Enquiries",
    ar: "التسويق بالمحتوى في أبوظبي: دليل عملي للأعمال التي تريد الاستفسارات",
  },
  excerpt: {
    en: "Posting every day is not a strategy. Here is how Abu Dhabi businesses turn content into enquiries with clear offers, proof and a simple system.",
    ar: "النشر كل يوم ليس استراتيجية. إليك كيف تحول أعمال أبوظبي المحتوى إلى استفسارات بعروض واضحة ودليل ونظام بسيط.",
  },
  body: [
    "Many businesses in Abu Dhabi post on Instagram every day and still receive few enquiries. The problem is rarely effort. It is that the content has no job. A post that only looks good does not tell the reader what you sell, why they should trust you, or what to do next.",
    "Content marketing works when every piece has one clear purpose. Teach something useful, prove a result, show the product in real life, or invite the reader to message you. If a post does none of those four jobs, it is decoration, not marketing.",
    "Start with your offer. Write one sentence that says who you help, what result you deliver, and how to start. Every caption, reel and article should point back to that sentence. Clarity beats creativity when a customer is deciding between you and a competitor.",
    "Next, build proof. Client results, before and after work, testimonials and real numbers make your promise believable. In Abu Dhabi, where many buyers compare several agencies and suppliers, proof is often the difference between a message and silence.",
    "Then make the next step impossible to miss. A WhatsApp button, a simple message prompt, or a short form with three fields will convert more than a long contact page. People act when the step is small and clear.",
    "Finally, measure what matters. Likes are weak. Saves, shares, profile visits, messages and sales tell you what to make more of. Review your content monthly, double down on what brought enquiries, and stop what only brought views.",
    "At Marketing in Pixels, we build content systems for brands in Abu Dhabi and across the UAE: branding, social media, reels, websites and paid advertising working together. If your content looks busy but your inbox is quiet, message us and we will show you where the system is leaking.",
  ],
  bodyAr: [
    "بزاف الأعمال في أبوظبي كتنشر في إنستغرام كل يوم وباقي الاستفسارات قليلة. المشكل نادراً هو الجهد، المشكل هو أن المحتوى ما عندوش خدمة واضحة. منشور شكله زوين ما كيقولش للقارئ شنو كتبيع، علاش يثق فيك، أو شنو يدير من بعد.",
    "التسويق بالمحتوى كيخدم ملي كل قطعة عندها هدف واحد واضح: تعلم شي حاجة مفيدة، تثبت نتيجة، تعرض المنتج في الحياة الحقيقية، أو تدعو القارئ يراسلك. إلا ما دار المنشور حتى وحدة من هاد الخدمات الأربعة، فهو زينة ماشي تسويق.",
    "بدا بالعرض ديالك. كتب جملة وحدة كتقول شكون كتعاون، شنو النتيجة اللي كتوصل، وكيفاش يبدا العميل. كل كابشن وريل ومقال خاصو يرجع لهاد الجملة. الوضوح كيربح الإبداع ملي العميل كيختار بينك وبين منافس.",
    "من بعد، بني الدليل. نتائج العملاء، قبل وبعد، الشهادات والأرقام الحقيقية كتخلي وعدك قابل للتصديق. في أبوظبي، فين بزاف المشترين كيقارنو بين وكالات وموردين، الدليل غالباً هو الفرق بين رسالة وصمت.",
    "ثم خلي الخطوة الجاية مستحيل تفوت. زر واتساب، دعوة بسيطة للرسائل، أو نموذج قصير بثلاثة خانات غادي يحول أكثر من صفحة اتصال طويلة. الناس كيتحركو ملي الخطوة صغيرة وواضحة.",
    "أخيراً، قيس ما يهم. الإعجاب ضعيف. الحفظ والمشاركة وزيارات الملف والرسائل والمبيعات كتقول ليك شنو تصاوب أكثر. راجع محتواك شهرياً، ضاعف ما جاب الاستفسارات، ووقف ما جاب غير المشاهدات.",
    "في Marketing in Pixels، كنبنيو أنظمة محتوى لعلامات في أبوظبي وعبر الإمارات: الهوية، السوشيال ميديا، الريلز، المواقع والإعلانات المدفوعة خدامين مجموعين. إلا كان محتواك مشغول وصندوق رسائلك ساكت، راسلنا وغادي نوريك فين النظام كيسرب.",
  ],
},
]

export const ABOUT_STATS: { value: number; suffix: string; label: Record<Lang, string> }[] = [
  { value: 96, suffix: "%", label: { en: "Returning clients", ar: "عملاء يعودون" } },
  { value: 125, suffix: "+", label: { en: "Completed projects", ar: "مشروعاً مكتملاً" } },
  { value: 5, suffix: "+", label: { en: "Geographies served", ar: "أسواق نخدمها" } },
]

export const SERVICE_STATS: Record<string, { value: number; suffix: string; label: Record<Lang, string> }[]> = {
  "graphic-design": [
    { value: 2000, suffix: "+", label: { en: "Graphics created", ar: "تصميماً تم إنتاجه" } },
    { value: 500, suffix: "+", label: { en: "Design templates", ar: "قالب تصميم" } },
    { value: 100, suffix: "%", label: { en: "Returning clients", ar: "عملاء يعودون" } },
  ],
  "branding-rebranding": [
    { value: 100, suffix: "%", label: { en: "Customer satisfaction focus", ar: "تركيز على رضا العملاء" } },
    { value: 8, suffix: "", label: { en: "Logo designs in portfolio", ar: "تصميم شعار في الأعمال" } },
    { value: 85, suffix: "+", label: { en: "Happy clients", ar: "عميل سعيد" } },
  ],
}
