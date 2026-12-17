// Images taken from the current marketinginpixels.com (checked 2026-12-17).
// They are hotlinked from the live site uploads for this preview build.
// Before the domain switch, download and self-host them with the site.

const UP = "https://marketinginpixels.com/wp-content/uploads"

export const HERO_IMAGES = [
  { src: `${UP}/2024/03/glenn-carstens-peters-P1qyEf1g0HU-unsplash-scaled.jpg`, alt: "Content and branding workspace" },
  { src: `${UP}/2024/03/Frame-1.png`, alt: "Graphic design work" },
  { src: `${UP}/2022/01/slider-pic-2a.jpg`, alt: "Commercial photography" },
  { src: `${UP}/2024/03/markus-spiske-FXFz-sW0uwo-unsplash-scaled.jpg`, alt: "Website development" },
  { src: `${UP}/2024/03/raul-gomez-Qiy1jeG9m-o-unsplash-scaled.jpg`, alt: "Digital marketing" },
]

export const SERVICE_IMAGES: Record<string, string> = {
  "branding-rebranding": `${UP}/2025/07/Hero-1.webp`,
  "graphic-design": `${UP}/2025/05/66e06797ebc9fceb7e917e35_6655f4bd007e9f8ab96a885d_1-20-most-popular-graphic-design-services-in-2024.jpeg`,
  "multimedia-content-creation": `${UP}/2025/06/istockphoto-1248161270-612x612-1.webp`,
  "website-development-seo": `${UP}/2024/03/markus-spiske-FXFz-sW0uwo-unsplash-scaled.jpg`,
  "social-media-marketing": `${UP}/2025/06/Social-media-marketing-01-1536x804-1.webp`,
  "paid-advertising-services": `${UP}/2025/06/Blog-For-Beginners-Instagram-Post-1.webp`,
}

export const SERVICE_IMAGES_2: Record<string, string> = {
  "branding-rebranding": `${UP}/2025/07/Hero-3.webp`,
  "graphic-design": `${UP}/2024/03/Frame-1.png`,
  "multimedia-content-creation": `${UP}/2025/06/Video-Editing.webp`,
  "website-development-seo": `${UP}/2022/10/illustration10_29-530x400.png`,
  "social-media-marketing": `${UP}/2022/10/illustration927.png`,
  "paid-advertising-services": `${UP}/2025/06/360_F_703299039_e5C5705RGGPPV5NPWNYDQhfJ24UHreQt.webp`,
}

export const ABOUT_IMAGES = {
  intro: `${UP}/2022/10/illustration3.png`,
  goals: `${UP}/2022/10/illustration1.png`,
  uniqueness: `${UP}/2022/10/illustration10_29-530x400.png`,
  journey: `${UP}/2022/10/slide12_01.png`,
  home: `${UP}/2024/04/MarkiP-CP-2-e1712492834903.png`,
}

export const CASE_IMAGE = `${UP}/2022/09/121.png`
export const KIDDIE_IMAGE = `${UP}/2025/07/kiddie-salon-5-768x768-1.jpg`

export const CLIENT_LOGOS: { name: string; src: string }[] = [
  { name: "Embassy of Sweden Abu Dhabi", src: `${UP}/2022/09/Sweden.png` },
  { name: "AVENIR", src: `${UP}/2022/09/Avenir.png` },
  { name: "BCTS", src: `${UP}/2022/09/8.png` },
  { name: "Diwi Honey", src: `${UP}/2022/10/MIP-Client-Logos.png` },
  { name: "Rosewater Fine Dining", src: `${UP}/2022/09/7.png` },
  { name: "Chunri Collection", src: `${UP}/2022/09/12.png` },
  { name: "Self Hour Coaching", src: `${UP}/2022/09/11.png` },
  { name: "Madurai Uma Mess", src: `${UP}/2022/09/4.png` },
  { name: "Zaitoon Restaurant", src: `${UP}/2022/09/10.png` },
  { name: "Stroopwafel Cafe", src: `${UP}/2022/09/13.png` },
  { name: "Kiddie Express", src: `${UP}/2022/09/5.png` },
  { name: "Sasha Dandashi", src: `${UP}/2022/09/3.png` },
  { name: "Nazca Gulf", src: `${UP}/2022/09/1.png` },
  { name: "Maestros Football Academy", src: `${UP}/2022/09/2.png` },
  { name: "Muay Thai Battle Conquer", src: `${UP}/2022/09/MIP-Client-Logos.jpg` },
]

export const LOGO_PORTFOLIO: { name: string; src: string }[] = [
  { name: "Stitching Mom", src: `${UP}/2022/09/MIP-Logo-Designing1.jpg` },
  { name: "Hive", src: `${UP}/2022/10/Hive-1.jpg` },
  { name: "YapPay", src: `${UP}/2022/10/YapPay-1.jpg` },
  { name: "Skins", src: `${UP}/2022/10/Skins-1.jpg` },
  { name: "Pizza Hut", src: `${UP}/2022/10/Pizza-Hut-1.jpg` },
  { name: "Transit", src: `${UP}/2022/10/Transit-1.jpg` },
  { name: "Spawts", src: `${UP}/2022/10/Spawts-1.jpg` },
  { name: "41 Acres", src: `${UP}/2022/10/41-Acres-1.jpg` },
  { name: "North Mech", src: `${UP}/2022/09/North-Mech.jpg` },
  { name: "Movers", src: `${UP}/2022/09/Movers.jpg` },
  { name: "Fabulous Homes", src: `${UP}/2022/10/Fabulous-Homes-1.jpg` },
  { name: "Royal Catering", src: `${UP}/2022/10/Royal-Catering-1.jpg` },
  { name: "NEXA", src: `${UP}/2022/10/NEXA-1.jpg` },
  { name: "GEMS", src: `${UP}/2022/10/GEMS-1.jpg` },
  { name: "Utopia", src: `${UP}/2022/10/Utopia-1.jpg` },
  { name: "3S Real Estate", src: `${UP}/2022/10/3S-Real-Estate-1.jpg` },
  { name: "Sabiha", src: `${UP}/2022/10/Sabiha-1.jpg` },
  { name: "FabyLand", src: `${UP}/2022/10/FabyLand-1.jpg` },
  { name: "1XL", src: `${UP}/2022/10/1XL-1.jpg` },
  { name: "Al Murooj", src: `${UP}/2022/10/Al-Murooj-1.jpg` },
  { name: "HashVerse", src: `${UP}/2022/10/HashVerse-1.jpg` },
]

export const AVATARS: Record<string, string> = {
  "Coach Josh & Coach Luke": `${UP}/2022/10/2.jpg`,
  "Ms. Kiran Sharma": `${UP}/2022/10/5.jpg`,
  "Mr. Lloyd Diaz": `${UP}/2022/10/1.jpg`,
  "Ms. Sabrina Lina": `${UP}/2022/10/15.jpg`,
  "Ms. Priya Sivaram": `${UP}/2022/10/11.jpg`,
}
