import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Camera,
  Check,
  ChevronDown,
  Download,
  Fingerprint,
  Globe,
  Mail,
  MapPin,
  Sparkles,
  ShieldCheck,
  Lightbulb,
  Menu,
  MessageCircle,
  MessagesSquare,
  Moon,
  PenTool,
  Phone,
  Send,
  Star,
  Sun,
  Target,
  X,
} from "lucide-react"
import { LOGO_FULL, LOGO_ICON } from "./assets/logo"
import { IMG_ADS, IMG_BLOG, IMG_MAESTROS, IMG_ROSEWATER, IMG_WHY, IMG_BRANDING, IMG_GRAPHIC, IMG_MULTIMEDIA, IMG_SOCIAL, IMG_STUDIO, IMG_WEBSITE } from "./assets/generated"

const SERVICE_IMG: Record<string, string> = {
  "branding-rebranding": IMG_BRANDING,
  "graphic-design": IMG_GRAPHIC,
  "multimedia-content-creation": IMG_MULTIMEDIA,
  "website-development-seo": IMG_WEBSITE,
  "social-media-marketing": IMG_SOCIAL,
  "paid-advertising-services": IMG_ADS,
}
const ARTICLE_IMG = [IMG_BRANDING, IMG_SOCIAL, IMG_WEBSITE]
import {
  BROCHURE_URL,
  CASES,
  EMAIL,
  FAQS,
  INSTAGRAM_URL,
  PROCESS,
  SERVICES,
  STATS,
  TESTIMONIALS,
  UI,
  VALUES,
  WEB3FORMS_ACCESS_KEY,
  WHATSAPP_DISPLAY,
  waLink,
  type Lang,
  type Service,
} from "./data/content"
import {
  AVATARS,
  CLIENT_LOGOS,
  LOGO_PORTFOLIO,
} from "./data/images"
import { ABOUT_STATS, ARTICLES, SERVICE_STATS } from "./data/pages"
import { cn } from "./lib/utils"

const SERVICE_ICONS: Record<Service["icon"], typeof Fingerprint> = {
  branding: Fingerprint,
  design: PenTool,
  media: Camera,
  web: Globe,
  social: MessagesSquare,
  ads: Target,
}

type T = (v: Record<Lang, string>) => string

function useReveal(dep: unknown) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv:not(.rv-in)"))
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("rv-in"))
      return
    }
    document.documentElement.classList.add("rv-on")
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("rv-in")
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

function Counter({
  value,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number
  prefix?: string
  suffix?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started.current) return
        started.current = true
        const t0 = performance.now()
        const dur = 1700
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / dur)
          const eased = 1 - Math.pow(1 - p, 3)
          setShown(Math.round(value * eased))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        io.disconnect()
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [value])

  return (
    <span ref={ref} className={className} dir="ltr">
      {prefix}
      {shown.toLocaleString("en-US")}
      {suffix}
    </span>
  )
}

function BlurImg({
  src,
  alt,
  className,
  imgClassName,
  eager = false,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  eager?: boolean
}) {
  const [loaded, setLoaded] = useState(false)
  return (
    <span className={cn("block overflow-hidden bg-surface", className)}>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        onLoad={() => setLoaded(true)}
        className={cn(
          "h-full w-full object-cover transition duration-700 ease-out",
          loaded ? "scale-100 opacity-100 blur-0" : "scale-105 opacity-60 blur-md",
          imgClassName,
        )}
      />
    </span>
  )
}

function AboutVenn({ lang }: { lang: Lang }) {
  const labels =
    lang === "ar"
      ? { a: "الهوية", b: "التسويق", c: "الإبداع" }
      : { a: "Branding", b: "Marketing", c: "Awesomeness" }
  return (
    <div role="img" aria-label={`${labels.a}, ${labels.b}, ${labels.c}`} className="rv relative mx-auto aspect-square w-full max-w-md">
      <div aria-hidden className="absolute start-[4%] top-[6%] grid h-[58%] w-[58%] place-items-center rounded-full bg-[#c4b5fd]/80 mix-blend-multiply dark:mix-blend-screen">
        <span className="-translate-y-8 -rotate-6 font-display text-lg font-bold text-[#2a1650] sm:text-xl">{labels.a}</span>
      </div>
      <div aria-hidden className="absolute end-[4%] top-[6%] grid h-[58%] w-[58%] place-items-center rounded-full bg-[#8b5cf6]/75 mix-blend-multiply dark:mix-blend-screen">
        <span className="-translate-y-8 rotate-3 font-display text-lg font-bold text-white sm:text-xl">{labels.b}</span>
      </div>
      <div aria-hidden className="absolute bottom-[2%] start-[21%] grid h-[58%] w-[58%] place-items-center rounded-full bg-[#6d28d9]/70 mix-blend-multiply dark:mix-blend-screen">
        <span className="translate-y-10 -rotate-6 font-display text-lg font-bold text-white sm:text-xl">{labels.c}</span>
      </div>
      <span className="absolute left-1/2 top-[46%] grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl bg-[#120e1d] text-white shadow-[0_18px_50px_rgba(109,40,217,.45)] ring-1 ring-white/40">
        <Camera className="h-10 w-10" aria-hidden />
      </span>
    </div>
  )
}

function Section({
  title,
  sub,
  children,
}: {
  title: string
  sub?: string
  children: ReactNode
}) {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
      <div className="rv mb-10 max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {sub ? <p className="mt-3 text-base text-muted-foreground sm:text-lg">{sub}</p> : null}
      </div>
      {children}
    </section>
  )
}

function PageHero({
  title,
  sub,
  crumb,
}: {
  title: string
  sub?: string
  image?: string
  imageAlt?: string
  visual?: ReactNode
  crumb: string
}) {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-36 sm:pt-44">
      <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, var(--surface) 0%, var(--background) 100%)" }} />
      <div aria-hidden className="absolute inset-0 opacity-45" style={{ backgroundImage: "radial-gradient(circle, var(--brand) 1.5px, transparent 1.6px)", backgroundSize: "30px 30px", maskImage: "radial-gradient(circle at 50% 0%, black 0%, transparent 65%)", WebkitMaskImage: "radial-gradient(circle at 50% 0%, black 0%, transparent 65%)" }} />
      <div aria-hidden className="hero-glow pointer-events-none absolute -top-40 start-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full rtl:translate-x-1/2" />
      <span aria-hidden className="pixel-drift absolute start-[10%] top-[38%] hidden h-3 w-3 bg-brand shadow-[0_0_22px_var(--glow)] sm:block" />
      <span aria-hidden className="pixel-float absolute end-[12%] top-[30%] hidden h-2.5 w-2.5 bg-accent shadow-[0_0_18px_var(--glow)] sm:block" />
      <span aria-hidden className="pixel-float absolute bottom-[24%] start-[18%] hidden h-2 w-2 bg-accent sm:block" />
      <span aria-hidden className="pixel-drift absolute bottom-[30%] end-[18%] hidden h-3.5 w-3.5 bg-brand/70 shadow-[0_0_22px_var(--glow)] sm:block" />
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="hero-rv inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide text-accent backdrop-blur">
          <span aria-hidden className="h-2 w-2 animate-pulse bg-brand shadow-[0_0_10px_var(--glow)]" />
          {crumb}
        </p>
        <h1 className="hero-rv mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl" style={{ "--d": "80ms" } as React.CSSProperties}>
          {title}
        </h1>
        {sub ? (
          <p className="hero-rv mx-auto mt-6 max-w-2xl text-lg text-muted-foreground" style={{ "--d": "160ms" } as React.CSSProperties}>
            {sub}
          </p>
        ) : null}
        <div aria-hidden className="hero-rv mx-auto mt-9 flex items-center justify-center gap-1.5" style={{ "--d": "240ms" } as React.CSSProperties}>
          <span className="h-1.5 w-3 bg-foreground/25" />
          <span className="h-1.5 w-3 bg-foreground/25" />
          <span className="h-1.5 w-10 bg-brand shadow-[0_0_14px_var(--glow)]" />
          <span className="h-1.5 w-3 bg-foreground/25" />
          <span className="h-1.5 w-3 bg-foreground/25" />
        </div>
      </div>
    </section>
  )
}

function CtaBand({ lang, t }: { lang: Lang; t: T }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20">
      <div className="rv relative overflow-hidden rounded-3xl bg-brand px-6 py-12 text-center text-white sm:px-12">
        <div aria-hidden className="hero-glow pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full opacity-70" />
        <h2 className="relative font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          {lang === "ar" ? "لنصنع شيئاً استثنائياً." : "Let's create something extraordinary."}
        </h2>
        <p className="relative mx-auto mt-3 max-w-xl text-white/85">{t(UI.contactSub)}</p>
        <div className="relative mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={waLink(t(UI.waHero))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-[#120e1d] transition hover:brightness-95"
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
            {t(UI.heroCta)}
          </a>
          <a href="#/contact" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/50 px-6 font-semibold transition hover:bg-white/10">
            {lang === "ar" ? "ابدأ مشروعاً" : "Start a project"}
            <ArrowUpRight className="flip h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}

function Clientele({ lang, t }: { lang: Lang; t: T }) {
  return (
    <div>
      <p className="rv mb-6 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        {t(UI.clienteleTitle)}
      </p>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {CLIENT_LOGOS.map((logo) => (
          <li
            key={logo.name}
            className="rv group hover-lift flex flex-col items-center justify-center gap-2 rounded-3xl border border-border bg-surface/60 px-4 py-5 dark:bg-white/5"
          >
            <img
              src={logo.src}
              alt={`${logo.name} logo`}
              loading="lazy"
              className={cn(
                "h-14 w-full object-contain transition duration-300 group-hover:scale-105",
                ["Diwi Honey", "Stroopwafel Cafe", "Muay Thai Battle Conquer"].includes(logo.name)
                  ? "rounded-xl bg-white p-1.5"
                  : "dark:brightness-0 dark:invert",
              )}
            />
            <span className="text-center text-xs font-medium text-muted-foreground">{logo.name}</span>
          </li>
        ))}
      </ul>
      <span className="sr-only">{lang === "ar" ? "شعارات العملاء" : "Client logos"}</span>
    </div>
  )
}

type LightboxItem = { src: string; name: string }

function Lightbox({
  items,
  index,
  onClose,
  onNav,
}: {
  items: LightboxItem[]
  index: number
  onClose: () => void
  onNav: (i: number) => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowRight") onNav((index + 1) % items.length)
      if (e.key === "ArrowLeft") onNav((index - 1 + items.length) % items.length)
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [index, items.length, onClose, onNav])

  const item = items[index]
  return (
    <div className="fixed inset-0 z-[80] flex flex-col bg-black/92 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={item.name}>
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 py-2 text-white">
        <p className="font-display font-semibold">
          {item.name}
          <span className="ms-3 text-sm font-normal text-white/60" dir="ltr">
            {index + 1} / {items.length}
          </span>
        </p>
        <button type="button" onClick={onClose} aria-label="Close" className="grid min-h-11 min-w-11 place-items-center rounded-full bg-white/10 transition hover:bg-white/20">
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="relative mx-auto flex w-full max-w-5xl flex-1 items-center justify-center">
        <img src={item.src} alt={item.name} className="max-h-[78svh] w-auto max-w-full rounded-2xl object-contain" />
        <button
          type="button"
          aria-label="Previous"
          onClick={() => onNav((index - 1 + items.length) % items.length)}
          className="absolute start-0 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand"
        >
          <ArrowLeft className="flip h-5 w-5" aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => onNav((index + 1) % items.length)}
          className="absolute end-0 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand"
        >
          <ArrowRight className="flip h-5 w-5" aria-hidden />
        </button>
      </div>
    </div>
  )
}

function StatsStrip({ stats, t }: { stats: typeof STATS; t: T }) {
  return (
    <div className="border-y border-border bg-surface/60">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label.en} className="rv text-center">
            <dd>
              <Counter
                value={s.value}
                prefix={"prefix" in s ? (s.prefix as string) : ""}
                suffix={s.suffix}
                className="font-display text-4xl font-extrabold text-accent sm:text-5xl"
              />
            </dd>
            <dt className="mt-1 text-sm text-muted-foreground">{t(s.label)}</dt>
          </div>
        ))}
      </dl>
    </div>
  )
}

function ServiceCard({ s, lang, t }: { s: Service; lang: Lang; t: T }) {
  const Icon = SERVICE_ICONS[s.icon]
  return (
    <article className="rv group hover-lift flex flex-col overflow-hidden rounded-3xl border border-border bg-surface">
      <a href={`#/services/${s.slug}`} className="block" aria-label={t(s.title)}>
        <BlurImg src={SERVICE_IMG[s.slug]} alt={t(s.title)} className="aspect-[16/10]" imgClassName="group-hover:scale-[1.04]" />
      </a>
      <div className="flex flex-1 flex-col p-6">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 text-accent shadow-[0_0_24px_var(--glow)]">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <h3 className="mt-4 font-display text-xl font-bold">
          <a href={`#/services/${s.slug}`} className="transition hover:text-accent">{t(s.title)}</a>
        </h3>
        <p className="mt-1 font-medium text-accent">{t(s.headline)}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(s.desc)}</p>
        <a href={`#/services/${s.slug}`} className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-sm font-semibold text-accent transition hover:brightness-125">
          {lang === "ar" ? "اكتشف الخدمة" : "Explore service"}
          <ArrowUpRight className="flip h-4 w-4" aria-hidden />
        </a>
      </div>
    </article>
  )
}


function WhyChooseUs({ lang }: { lang: Lang }) {
  const points: { icon: typeof Target; title: Record<Lang, string>; sub: Record<Lang, string> }[] = [
    { icon: MessagesSquare, title: { en: "One-stop shop", ar: "كل شيء في مكان واحد" }, sub: { en: "for all your digital marketing solutions", ar: "لكل حلول التسويق الرقمي" } },
    { icon: Target, title: { en: "Prioritizing business needs", ar: "أولوية لاحتياجات عملك" }, sub: { en: "and meeting deadlines", ar: "واحترام المواعيد" } },
    { icon: MapPin, title: { en: "Operations based in Abu Dhabi", ar: "عملياتنا من أبوظبي" }, sub: { en: "serving the UAE and beyond", ar: "نخدم الإمارات وخارجها" } },
    { icon: Lightbulb, title: { en: "Creativity and precision", ar: "إبداع ودقة" }, sub: { en: "a hallmark of our work", ar: "علامة مميزة لعملنا" } },
    { icon: Globe, title: { en: "Multiplying returning clients", ar: "عملاء يعودون ويتزايدون" }, sub: { en: "all around the globe", ar: "من كل أنحاء العالم" } },
    { icon: Sparkles, title: { en: "Always updated", ar: "دائماً محدّثون" }, sub: { en: "with the latest trends and best software", ar: "بأحدث الاتجاهات وأفضل الأدوات" } },
    { icon: ShieldCheck, title: { en: "Quality assured", ar: "جودة مضمونة" }, sub: { en: "services across all domains", ar: "خدمات في كل المجالات" } },
  ]
  const side = (list: typeof points, align: "start" | "end") => (
    <ul className="flex flex-col justify-center gap-7">
      {list.map((pt) => {
        const Icon = pt.icon
        return (
          <li key={pt.title.en} className={cn("rv why-point flex items-start gap-4", align === "end" && "lg:flex-row-reverse lg:text-end")}>
            <span className="why-icon grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand/15 text-accent shadow-[0_0_24px_var(--glow)]">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
            <span>
              <span className="block font-display text-lg font-extrabold uppercase tracking-tight text-accent">{pt.title[lang]}</span>
              <span className="mt-0.5 block text-muted-foreground">{pt.sub[lang]}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-20">
      <div className="rv mx-auto max-w-2xl text-center">
        <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{lang === "ar" ? "لماذا تختارنا؟" : "Why choose us?"}</h2>
        <div aria-hidden className="mx-auto mt-5 h-1.5 w-24 rounded-full bg-gradient-to-r from-brand to-accent shadow-[0_0_16px_var(--glow)]" />
        <p className="mt-5 text-lg text-muted-foreground">
          {lang === "ar"
            ? "لدينا سجل يفوق 85% من العملاء العائدين. نقاط تميزنا تضعنا في المقدمة في سوق دائم النمو."
            : "We have a track record of over 85% returning clients. Our unique selling points set us apart in this ever-growing market."}
        </p>
      </div>
      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
        {side(points.slice(0, 3), "end")}
        <div className="rv relative mx-auto w-full max-w-sm">
          <div aria-hidden className="hero-glow pointer-events-none absolute inset-0 rounded-full" />
          <img
            src={IMG_WHY}
            alt={lang === "ar" ? "إبداع بألوان الهوية" : "Creative mind in brand violet"}
            loading="lazy"
            className="relative aspect-square w-full object-cover"
            style={{
              maskImage: "radial-gradient(circle at 50% 50%, black 52%, transparent 72%)",
              WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 52%, transparent 72%)",
            }}
          />
          <span aria-hidden className="pixel-drift absolute -start-2 top-10 h-3 w-3 bg-brand shadow-[0_0_20px_var(--glow)]" />
          <span aria-hidden className="pixel-float absolute -end-2 bottom-12 h-2.5 w-2.5 bg-accent shadow-[0_0_18px_var(--glow)]" />
        </div>
        {side(points.slice(3), "start")}
      </div>
    </section>
  )
}

function HomePage({ lang, t }: { lang: Lang; t: T }) {
  const [heroIdx, setHeroIdx] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setHeroIdx((i) => (i + 1) % SERVICES.length), 2300)
    return () => clearInterval(id)
  }, [])

  return (
    <>
      <section className="relative flex h-[100svh] items-center justify-center overflow-hidden px-5 pb-16 pt-28">
        <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(160deg, var(--background) 0%, var(--surface) 55%, var(--background) 100%)" }} />
        <div aria-hidden className="absolute inset-0 opacity-50" style={{ backgroundImage: "radial-gradient(circle, var(--brand) 1.5px, transparent 1.6px)", backgroundSize: "30px 30px", maskImage: "radial-gradient(circle at 50% 42%, black 0%, transparent 68%)", WebkitMaskImage: "radial-gradient(circle at 50% 42%, black 0%, transparent 68%)" }} />
        <span aria-hidden className="pixel-drift absolute start-[12%] top-[24%] h-3 w-3 bg-brand shadow-[0_0_22px_var(--glow)]" />
        <span aria-hidden className="pixel-float absolute end-[14%] top-[30%] h-2.5 w-2.5 bg-accent shadow-[0_0_18px_var(--glow)]" />
        <span aria-hidden className="pixel-float absolute bottom-[22%] start-[20%] h-2 w-2 bg-accent" />
        <span aria-hidden className="pixel-drift absolute bottom-[28%] end-[20%] h-3.5 w-3.5 bg-brand/70 shadow-[0_0_22px_var(--glow)]" />
        <div aria-hidden className="hero-glow pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full" />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="hero-rv inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 text-sm font-medium backdrop-blur">
            <span aria-hidden className="h-2 w-2 animate-pulse bg-brand shadow-[0_0_10px_var(--glow)]" />
            {t(UI.heroBadge)}
          </p>
          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl" aria-label={t(UI.heroTitle)}>
            {(lang === "ar" ? ["نحوّل"] : ["We", "bring", "your"]).map((w, i) => (
              <span key={w} aria-hidden className="h1-word me-[0.28em]" style={{ animationDelay: `${80 + i * 110}ms` }}>{w}</span>
            ))}
            <span aria-hidden className="relative inline-block">
              <span key={heroIdx} className="h1-word h1-gradient">{(lang === "ar" ? ["رؤيتك", "علامتك", "محتواك", "حملاتك", "أفكارك", "نموّك"] : ["vision", "brands", "content", "campaigns", "ideas", "growth"])[heroIdx]}</span>
              <span aria-hidden className="h1-sweep absolute -bottom-1 start-0 h-1.5 w-full bg-brand/70 shadow-[0_0_16px_var(--glow)]" />
            </span>
            <span aria-hidden className="h1-word ms-[0.28em]" style={{ animationDelay: "460ms" }}>{lang === "ar" ? "إلى واقع." : "to life."}</span>
          </h1>
          <p className="hero-rv mx-auto mt-6 max-w-2xl text-lg text-muted-foreground" style={{ "--d": "160ms" } as React.CSSProperties}>
            {t(UI.heroSub)}
          </p>
          <div className="hero-rv mt-9 flex flex-wrap items-center justify-center gap-3" style={{ "--d": "240ms" } as React.CSSProperties}>
            <a href={waLink(t(UI.waHero))} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 hover-glow rounded-full bg-brand px-6 font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:brightness-110">
              <MessageCircle className="h-5 w-5" aria-hidden />
              {t(UI.heroCta)}
            </a>
            <a href="#/services" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-background/70 px-6 font-semibold backdrop-blur transition hover:border-brand">
              {t(UI.heroCta2)}
              <ArrowUpRight className="flip h-4 w-4 text-accent" aria-hidden />
            </a>
          </div>
          <div className="hero-rv mt-10 flex items-center justify-center gap-2" style={{ "--d": "320ms" } as React.CSSProperties} aria-hidden>
            {SERVICES.map((s, i) => (
              <span key={s.slug} title={t(s.title)} className={cn("h-1.5 transition-all duration-500", i === heroIdx ? "w-8 bg-brand" : "w-3 bg-foreground/25")} />
            ))}
          </div>
          <a href={BROCHURE_URL} target="_blank" rel="noopener noreferrer" className="hero-rv mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-accent" style={{ "--d": "400ms" } as React.CSSProperties}>
            <Download className="h-4 w-4" aria-hidden />
            {t(UI.brochure)}
          </a>
        </div>
      </section>

      <StatsStrip stats={STATS} t={t} />

      <div className="mq-viewport border-b border-border py-5" dir="ltr" aria-hidden="true">
        <div className="mq-track" style={{ "--mq-duration": "30s" } as React.CSSProperties}>
          {[0, 1].map((half) => (
            <div key={half} className="mq-half">
              {SERVICES.map((s) => (
                <span key={`${half}-${s.slug}`} className="flex items-center gap-6 pe-6 font-display text-lg font-semibold text-muted-foreground">
                  {t(s.title)}
                  <span className="h-2 w-2 shrink-0 bg-brand" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Section title={t(UI.servicesTitle)} sub={t(UI.servicesSub)}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <ServiceCard key={s.slug} s={s} lang={lang} t={t} />
          ))}
        </div>
      </Section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-14 sm:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <AboutVenn lang={lang} />
          <div className="rv">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{t(UI.aboutTitle)}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{t(UI.aboutSub)}</p>
            <ul className="mt-6 space-y-3">
              {VALUES.slice(0, 3).map((v) => (
                <li key={v.title.en} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/15 text-accent">
                    <Check className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <span>
                    <strong className="font-display">{t(v.title)}.</strong>{" "}
                    <span className="text-muted-foreground">{t(v.desc)}</span>
                  </span>
                </li>
              ))}
            </ul>
            <a href="#/about" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-surface px-6 font-semibold transition hover:border-brand">
              {lang === "ar" ? "تعرف علينا أكثر" : "More about us"}
              <ArrowUpRight className="flip h-4 w-4 text-accent" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <WhyChooseUs lang={lang} />

      <Section title={t(UI.workTitle)}>
        <div className="grid gap-4 md:grid-cols-2">
          {CASES.map((c, i) => (
            <article key={c.client} className="rv group hover-lift relative overflow-hidden rounded-3xl border border-border bg-surface">
              <BlurImg src={i === 0 ? IMG_MAESTROS : IMG_ROSEWATER} alt={c.client} className="aspect-[16/9]" imgClassName="group-hover:scale-[1.04]" />
              <div className="p-7">
                <p className="text-sm font-semibold uppercase tracking-wide text-accent">{t(c.tag)}</p>
                <p className="mt-3 font-display text-6xl font-extrabold tracking-tight">
                  <Counter value={parseInt(c.metric, 10)} suffix="x" />
                  <span className="ms-3 align-middle font-display text-xl font-semibold text-muted-foreground">{t(c.result)}</span>
                </p>
                <p className="mt-3 font-medium">{c.client}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-14">
          <Clientele lang={lang} t={t} />
        </div>
      </Section>

      <section className="py-14 sm:py-20" aria-label={t(UI.testimonialsTitle)}>
        <div className="mx-auto w-full max-w-6xl px-5">
          <h2 className="rv mb-10 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">{t(UI.testimonialsTitle)}</h2>
        </div>
        <Testimonials lang={lang} />
      </section>

      <Section title={t(UI.faqTitle)}>
        <FaqList lang={lang} t={t} />
      </Section>

      <CtaBand lang={lang} t={t} />
    </>
  )
}

function FaqList({ lang, t }: { lang: Lang; t: T }) {
  void lang
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {FAQS.map((f) => (
        <details key={f.q.en} className="rv group rounded-3xl border border-border bg-surface px-6 py-2">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display font-semibold [&::-webkit-details-marker]:hidden">
            {t(f.q)}
            <ChevronDown className="h-5 w-5 shrink-0 text-accent transition group-open:rotate-180" aria-hidden />
          </summary>
          <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{t(f.a)}</p>
        </details>
      ))}
    </div>
  )
}

function AboutPage({ lang, t }: { lang: Lang; t: T }) {
  const journey: { year: string; title: Record<Lang, string>; desc: Record<Lang, string> }[] = [
    {
      year: "2019",
      title: { en: "A small creative studio", ar: "استوديو إبداعي صغير" },
      desc: { en: "Marketing in Pixels starts with design and content for local brands.", ar: "بدأت Marketing in Pixels بالتصميم والمحتوى لعلامات محلية." },
    },
    {
      year: "2021",
      title: { en: "Digital services grow", ar: "نمو الخدمات الرقمية" },
      desc: { en: "Websites, social media and paid advertising join the offer under one roof.", ar: "انضمت المواقع والسوشيال ميديا والإعلانات المدفوعة تحت سقف واحد." },
    },
    {
      year: "2023",
      title: { en: "A full-service agency", ar: "وكالة متكاملة" },
      desc: { en: "A team of designers, marketers, creators and strategists serving the UAE and beyond.", ar: "فريق من المصممين والمسوقين وصناع المحتوى والاستراتيجيين يخدم الإمارات وخارجها." },
    },
  ]
  return (
    <>
      <PageHero
        crumb={lang === "ar" ? "من نحن" : "About us"}
        title={t(UI.aboutTitle)}
        sub={t(UI.aboutSub)}
        visual={<AboutVenn lang={lang} />}
      />
      <StatsStrip stats={ABOUT_STATS} t={t} />
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="rv">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {lang === "ar" ? "لا نتوقف حتى نحقق الأهداف." : "We do not stop until we achieve the goals."}
            </h2>
            <div className="mt-6 space-y-5">
              <div>
                <h3 className="font-display text-lg font-bold text-accent">{lang === "ar" ? "رؤيتنا" : "Our vision"}</h3>
                <p className="mt-1 text-muted-foreground">
                  {lang === "ar"
                    ? "أن نكون الشريك الإبداعي الذي تثق به العلامات للنمو بثقة في السوق الرقمي."
                    : "To be the creative partner brands trust to grow with confidence in the digital market."}
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-accent">{lang === "ar" ? "مهمتنا" : "Our mission"}</h3>
                <p className="mt-1 text-muted-foreground">
                  {lang === "ar"
                    ? "ربط الاستراتيجية بالإبداع والتنفيذ لمساعدة العلامات على تحديد هويتها وصناعة محتوى مقنع وإطلاق حملات تحقق التحويل."
                    : "Connect strategy, creativity and execution to help brands define their identity, craft compelling content and launch campaigns that convert."}
                </p>
              </div>
            </div>
          </div>
          <BlurImg src={IMG_STUDIO} alt={lang === "ar" ? "أهدافنا" : "Our goals"} className="rv aspect-[4/3] rounded-3xl border border-border" />
        </div>
      </section>

      <Section
        title={lang === "ar" ? "حلول مصممة لاحتياجاتك الفريدة." : "Solutions tailored to your unique needs."}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <article key={v.title.en} className="rv hover-lift rounded-3xl border border-border bg-surface p-6">
              <p aria-hidden className="font-display text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-display text-lg font-bold">{t(v.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(v.desc)}</p>
            </article>
          ))}
        </div>
        <BlurImg src={IMG_SOCIAL} alt={lang === "ar" ? "تميزنا" : "Our uniqueness"} className="rv mt-6 aspect-[21/9] rounded-3xl border border-border" />
      </Section>

      <Section title={lang === "ar" ? "رحلتنا." : "Our journey."}>
        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
          <ol className="relative space-y-8 border-s-2 border-border ps-8">
            {journey.map((j) => (
              <li key={j.year} className="rv relative">
                <span aria-hidden className="absolute -start-[2.65rem] top-1 h-4 w-4 bg-brand shadow-[0_0_16px_var(--glow)]" />
                <p className="font-display text-2xl font-extrabold text-accent" dir="ltr">{j.year}</p>
                <h3 className="mt-1 font-display text-lg font-bold">{t(j.title)}</h3>
                <p className="mt-1 text-muted-foreground">{t(j.desc)}</p>
              </li>
            ))}
          </ol>
          <BlurImg src={IMG_ADS} alt={lang === "ar" ? "رحلتنا" : "Our journey"} className="rv aspect-[4/3] rounded-3xl border border-border" />
        </div>
      </Section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-14 sm:pb-20">
        <Clientele lang={lang} t={t} />
      </section>
      <CtaBand lang={lang} t={t} />
    </>
  )
}

function ServicesPage({ lang, t }: { lang: Lang; t: T }) {
  return (
    <>
      <PageHero
        crumb={lang === "ar" ? "خدماتنا" : "Our services"}
        title={lang === "ar" ? "نقدم خدمات بأفضل جودة." : "We provide the best quality services."}
        sub={t(UI.servicesSub)}
        image={IMG_STUDIO} imageAlt={t(UI.nav.services)}
      />
      <section className="mx-auto w-full max-w-6xl px-5 pb-14 sm:pb-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <ServiceCard key={s.slug} s={s} lang={lang} t={t} />
          ))}
        </div>
      </section>
      <StatsStrip stats={STATS} t={t} />
      <div className="pt-14">
        <CtaBand lang={lang} t={t} />
      </div>
    </>
  )
}

function ServiceDetailPage({ slug, lang, t }: { slug: string; lang: Lang; t: T }) {
  const s = SERVICES.find((x) => x.slug === slug) ?? SERVICES[0]
  const Icon = SERVICE_ICONS[s.icon]
  const stats = SERVICE_STATS[s.slug]
  const [lightbox, setLightbox] = useState<number | null>(null)
  return (
    <>
      <PageHero
        crumb={t(s.title)}
        title={t(s.headline)}
        sub={t(s.desc)}
        image={SERVICE_IMG[s.slug]} imageAlt={t(s.title)}
      />
      {stats ? <StatsStrip stats={stats} t={t} /> : null}
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div className="rv">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/15 text-accent shadow-[0_0_24px_var(--glow)]">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight">
              {lang === "ar" ? "ماذا تحصل عليه" : "What you get"}
            </h2>
            <ul className="mt-6 space-y-3">
              {s.items[lang].map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl border border-border bg-surface px-5 py-4">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/15 text-accent">
                    <Check className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={waLink(
                lang === "ar"
                  ? `مرحباً Marketing in Pixels، أود الاستفسار عن خدمة ${s.title.ar}.`
                  : `Hello Marketing in Pixels, I would like to ask about ${s.title.en}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 items-center gap-2 hover-glow rounded-full bg-brand px-6 font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:brightness-110"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              {t(UI.askService)}
            </a>
          </div>
          <BlurImg src={IMG_STUDIO} alt={t(s.title)} className="rv aspect-[4/3] rounded-3xl border border-border" />
        </div>
      </section>

      <Section title={t(UI.processTitle)}>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS.map((step, i) => (
            <li key={step.title.en} className="rv hover-lift rounded-3xl border border-border bg-surface p-6">
              <span aria-hidden className="grid h-10 w-10 place-items-center bg-brand font-display font-extrabold text-white shadow-[0_0_20px_var(--glow)]">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{t(step.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(step.desc)}</p>
            </li>
          ))}
        </ol>
      </Section>

      {s.slug === "branding-rebranding" ? (
        <Section title={lang === "ar" ? "أعمال تصميم الشعار." : "Our logo design portfolio."}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {LOGO_PORTFOLIO.slice(0, 8).map((item, i) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setLightbox(i)}
                className="rv group hover-lift overflow-hidden rounded-3xl border border-border bg-surface text-start"
              >
                <BlurImg src={item.src} alt={item.name} className="aspect-square" imgClassName="group-hover:scale-[1.04]" />
                <span className="block px-4 py-3 font-display font-semibold">{item.name}</span>
              </button>
            ))}
          </div>
          <a href="#/portfolio" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-surface px-6 font-semibold transition hover:border-brand">
            {lang === "ar" ? "شاهد كل الأعمال" : "See all portfolio work"}
            <ArrowUpRight className="flip h-4 w-4 text-accent" aria-hidden />
          </a>
          {lightbox !== null ? (
            <Lightbox items={LOGO_PORTFOLIO.slice(0, 8)} index={lightbox} onClose={() => setLightbox(null)} onNav={setLightbox} />
          ) : null}
        </Section>
      ) : null}

      <Section title={lang === "ar" ? "خدمات أخرى." : "Explore other services."}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.filter((x) => x.slug !== s.slug)
            .slice(0, 3)
            .map((x) => (
              <ServiceCard key={x.slug} s={x} lang={lang} t={t} />
            ))}
        </div>
      </Section>
      <CtaBand lang={lang} t={t} />
    </>
  )
}

function PortfolioPage({ lang, t }: { lang: Lang; t: T }) {
  const cats = [
    { id: "all", label: { en: "All work", ar: "كل الأعمال" } },
    { id: "logos", label: { en: "Logo design", ar: "تصميم الشعار" } },
    { id: "clients", label: { en: "Our clientele", ar: "عملاؤنا" } },
  ] as const
  const [cat, setCat] = useState<(typeof cats)[number]["id"]>("all")
  const [lightbox, setLightbox] = useState<number | null>(null)

  const items: (LightboxItem & { cat: string; contain?: boolean })[] = [
    ...LOGO_PORTFOLIO.map((x) => ({ ...x, cat: "logos" })),
    ...CLIENT_LOGOS.map((x) => ({ ...x, cat: "clients", contain: true })),
  ]
  const unique = items.filter((x, i) => items.findIndex((y) => y.src === x.src) === i)
  const shown = cat === "all" ? unique : unique.filter((x) => x.cat === cat)

  return (
    <>
      <PageHero
        crumb={lang === "ar" ? "أعمالنا" : "Portfolios"}
        title={lang === "ar" ? "أعمال صنعت لعلامات حقيقية." : "Work made for real brands."}
        sub={
          lang === "ar"
            ? "تصميم شعارات وهويات وعملاء نعمل معهم، من الموقع الحالي للشركة."
            : "Logo design, identities and the clients we work with, from the company's current site."
        }
        image={IMG_BRANDING}
        imageAlt="Branding work by Marketing in Pixels"
      />
      <section className="mx-auto w-full max-w-6xl px-5 pb-14 sm:pb-20">
        <div className="rv mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Portfolio categories">
          {cats.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={cat === c.id}
              onClick={() => setCat(c.id)}
              className={cn(
                "min-h-11 rounded-full px-5 font-semibold transition",
                cat === c.id
                  ? "bg-brand text-white shadow-lg shadow-[var(--glow)]"
                  : "border border-border bg-surface text-muted-foreground hover:border-brand hover:text-foreground",
              )}
            >
              {t(c.label)}
              <span className="ms-2 text-sm opacity-70" dir="ltr">
                {c.id === "all" ? unique.length : unique.filter((x) => x.cat === c.id).length}
              </span>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" key={cat}>
          {shown.map((item, i) => (
            <button
              key={`${item.cat}-${item.name}`}
              type="button"
              onClick={() => setLightbox(i)}
              className="hero-rv group hover-lift overflow-hidden rounded-3xl border border-border bg-surface text-start"
              style={{ "--d": `${Math.min(i, 11) * 45}ms` } as React.CSSProperties}
            >
              {item.contain ? (
                <span className="flex aspect-square items-center justify-center bg-surface/60 p-6 dark:bg-white/5">
                  <img src={item.src} alt={item.name} loading="lazy" className={cn("max-h-full w-full object-contain transition duration-300 group-hover:scale-105", ["Diwi Honey", "Stroopwafel Cafe", "Muay Thai Battle Conquer"].includes(item.name) ? "rounded-2xl bg-white p-3" : "dark:brightness-0 dark:invert")} />
                </span>
              ) : (
                <BlurImg src={item.src} alt={item.name} className="aspect-square" imgClassName="group-hover:scale-[1.04]" />
              )}
              <span className="block px-4 py-3 font-display font-semibold">{item.name}</span>
            </button>
          ))}
        </div>
        {lightbox !== null ? (
          <Lightbox items={shown} index={lightbox} onClose={() => setLightbox(null)} onNav={setLightbox} />
        ) : null}
      </section>

      <Section title={t(UI.workTitle)}>
        <div className="grid gap-4 md:grid-cols-2">
          {CASES.map((c, i) => (
            <article key={c.client} className="rv group hover-lift relative overflow-hidden rounded-3xl border border-border bg-surface">
              <BlurImg src={i === 0 ? IMG_MAESTROS : IMG_ROSEWATER} alt={c.client} className="aspect-[16/9]" imgClassName="group-hover:scale-[1.04]" />
              <div className="p-7">
                <p className="text-sm font-semibold uppercase tracking-wide text-accent">{t(c.tag)}</p>
                <p className="mt-3 font-display text-6xl font-extrabold tracking-tight">
                  <Counter value={parseInt(c.metric, 10)} suffix="x" />
                  <span className="ms-3 align-middle font-display text-xl font-semibold text-muted-foreground">{t(c.result)}</span>
                </p>
                <p className="mt-3 font-medium">{c.client}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <CtaBand lang={lang} t={t} />
    </>
  )
}

function BlogPage({ lang, t }: { lang: Lang; t: T }) {
  return (
    <>
      <PageHero
        crumb={lang === "ar" ? "المدونة" : "Blog"}
        title={lang === "ar" ? "أفكار في التسويق والهوية والتصميم." : "Marketing, branding and design insights."}
        sub={
          lang === "ar"
            ? "نصائح عملية من فريق يبني العلامات والمحتوى والحملات كل يوم."
            : "Practical advice from a team that builds brands, content and campaigns every day."
        }
        image={IMG_BLOG} imageAlt={lang === "ar" ? "المدونة" : "Blog"}
      />
      <section className="mx-auto w-full max-w-6xl px-5 pb-14 sm:pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {ARTICLES.map((a) => (
            <article key={a.slug} className="rv group hover-lift flex flex-col overflow-hidden rounded-3xl border border-border bg-surface">
              <a href={`#/blog/${a.slug}`} aria-label={t(a.title)}>
                <BlurImg src={ARTICLE_IMG[ARTICLES.indexOf(a)]} alt={t(a.title)} className="aspect-[16/10]" imgClassName="group-hover:scale-[1.04]" />
              </a>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-xl font-bold leading-snug">
                  <a href={`#/blog/${a.slug}`} className="transition hover:text-accent">{t(a.title)}</a>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(a.excerpt)}</p>
                <a href={`#/blog/${a.slug}`} className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-sm font-semibold text-accent transition hover:brightness-125">
                  {lang === "ar" ? "اقرأ المقال" : "Read article"}
                  <ArrowUpRight className="flip h-4 w-4" aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand lang={lang} t={t} />
    </>
  )
}

function ArticlePage({ slug, lang, t }: { slug: string; lang: Lang; t: T }) {
  const a = ARTICLES.find((x) => x.slug === slug) ?? ARTICLES[0]
  return (
    <>
      <PageHero crumb={lang === "ar" ? "المدونة" : "Blog"} title={t(a.title)} sub={t(a.excerpt)} image={ARTICLE_IMG[ARTICLES.indexOf(a)]} imageAlt={t(a.title)} />
      <article className="mx-auto w-full max-w-3xl px-5 pb-14 sm:pb-20" dir="ltr">
        {a.body.map((para, i) => (
          <p key={i} className={cn("rv leading-relaxed text-muted-foreground", i === 0 ? "text-lg text-foreground" : "mt-5")}>
            {para}
          </p>
        ))}
        <a href="#/blog" className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-surface px-6 font-semibold transition hover:border-brand">
          <ArrowLeft className="h-4 w-4 text-accent" aria-hidden />
          {lang === "ar" ? "كل المقالات" : "All articles"}
        </a>
      </article>
      <CtaBand lang={lang} t={t} />
    </>
  )
}

function ContactPage({ lang, t }: { lang: Lang; t: T }) {
  return (
    <>
      <PageHero
        crumb={lang === "ar" ? "تواصل معنا" : "Contact us"}
        title={t(UI.contactTitle)}
        sub={t(UI.contactSub)}
        image={IMG_BLOG} imageAlt={t(UI.nav.contact)}
      />
      <section className="mx-auto w-full max-w-6xl px-5 pb-14 sm:pb-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="rv space-y-4">
            <a href={waLink(t(UI.waHero))} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-3 rounded-3xl border border-border bg-surface p-5 transition hover:border-brand/60">
              <MessageCircle className="h-6 w-6 shrink-0 text-accent" aria-hidden />
              <span>
                <span className="block font-display font-bold" dir="ltr">{WHATSAPP_DISPLAY}</span>
                <span className="text-sm text-muted-foreground">WhatsApp</span>
              </span>
            </a>
            <a href={`mailto:${EMAIL}`} className="flex min-h-12 items-center gap-3 rounded-3xl border border-border bg-surface p-5 transition hover:border-brand/60">
              <Mail className="h-6 w-6 shrink-0 text-accent" aria-hidden />
              <span>
                <span className="block break-all font-display font-bold">{EMAIL}</span>
                <span className="text-sm text-muted-foreground">Email</span>
              </span>
            </a>
            <div className="flex min-h-12 items-center gap-3 rounded-3xl border border-border bg-surface p-5">
              <MapPin className="h-6 w-6 shrink-0 text-accent" aria-hidden />
              <span className="font-display font-bold">{t(UI.location)}</span>
            </div>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-3 rounded-3xl border border-border bg-surface p-5 transition hover:border-brand/60">
              <Camera className="h-6 w-6 shrink-0 text-accent" aria-hidden />
              <span>
                <span className="block font-display font-bold" dir="ltr">@marketinginpixels</span>
                <span className="text-sm text-muted-foreground">Instagram</span>
              </span>
            </a>
            <a href={BROCHURE_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-3 rounded-3xl border border-border bg-surface p-5 transition hover:border-brand/60">
              <Download className="h-6 w-6 shrink-0 text-accent" aria-hidden />
              <span className="font-display font-bold">{t(UI.brochure)}</span>
            </a>
          </div>
          <ContactForm lang={lang} />
        </div>
      </section>
      <section className="py-6" aria-label={t(UI.testimonialsTitle)}>
        <div className="mx-auto w-full max-w-6xl px-5">
          <h2 className="rv mb-10 font-display text-3xl font-bold tracking-tight sm:text-4xl">{t(UI.testimonialsTitle)}</h2>
        </div>
        <Testimonials lang={lang} />
      </section>
      <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:py-20">
        <Clientele lang={lang} t={t} />
      </section>
      <CtaBand lang={lang} t={t} />
    </>
  )
}

function Testimonials({ lang }: { lang: Lang }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const offset = useRef(0)
  const paused = useRef(false)
  const drag = useRef<{ x: number; start: number } | null>(null)

  useEffect(() => {
    let raf = 0
    const tick = () => {
      const track = trackRef.current
      if (track && !paused.current && !drag.current) {
        offset.current -= 0.45
        const half = track.scrollWidth / 2
        if (half > 0 && -offset.current >= half) offset.current += half
        track.style.transform = `translateX(${offset.current}px)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const wrap = () => {
    const track = trackRef.current
    if (!track) return
    const half = track.scrollWidth / 2
    if (half <= 0) return
    while (offset.current <= -half) offset.current += half
    while (offset.current > 0) offset.current -= half
    track.style.transform = `translateX(${offset.current}px)`
  }

  return (
    <div
      className="tst-viewport overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      dir="ltr"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
      onPointerDown={(e) => {
        drag.current = { x: e.clientX, start: offset.current }
        ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
      }}
      onPointerMove={(e) => {
        if (!drag.current) return
        offset.current = drag.current.start + (e.clientX - drag.current.x)
        wrap()
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
    >
      <div ref={trackRef} className="tst-track gap-4 px-2">
        {[0, 1].map((half) =>
          TESTIMONIALS.map((item) => (
            <figure
              key={`${half}-${item.name}`}
              aria-hidden={half === 1}
              dir={lang === "ar" ? "rtl" : "ltr"}
              className="flex w-[19rem] shrink-0 flex-col rounded-3xl border border-border bg-surface p-6 sm:w-[22rem]"
            >
              <span className="flex gap-1 text-accent" aria-label="5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
                ))}
              </span>
              <blockquote className="mt-4 flex-1 leading-relaxed">“{item.quote[lang]}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                {AVATARS[item.name] ? (
                  <img src={AVATARS[item.name]} alt="" loading="lazy" className="h-11 w-11 rounded-2xl object-cover" />
                ) : (
                  <span aria-hidden className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 font-display font-bold text-accent">
                    {item.name.replace("Ms. ", "").charAt(0)}
                  </span>
                )}
                <span>
                  <span className="block font-display font-bold">{item.name}</span>
                  <span className="text-sm text-muted-foreground">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          )),
        )}
      </div>
    </div>
  )
}

function ContactForm({ lang }: { lang: Lang }) {
  const t: T = (v) => v[lang]
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed" | "whatsapp">("idle")
  const inputCls =
    "min-h-12 w-full rounded-2xl border border-border bg-background px-4 py-3 text-base outline-none transition placeholder:text-muted-foreground/70 focus:border-brand"

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const get = (k: string) => String(data.get(k) ?? "").trim()
    if (get("botcheck")) return
    const lines = [
      lang === "ar" ? "طلب جديد من موقع Marketing in Pixels" : "New enquiry from the Marketing in Pixels website",
      `${t(UI.form.name)}: ${get("name")}`,
      `${t(UI.form.email)}: ${get("email")}`,
      `${t(UI.form.phone)}: ${get("phone")}`,
      `${t(UI.form.service)}: ${get("service")}`,
      `${t(UI.form.budget)}: ${get("budget")}`,
      `${t(UI.form.message)}: ${get("message")}`,
    ]
    if (WEB3FORMS_ACCESS_KEY.startsWith("REPLACE_")) {
      window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer")
      setStatus("whatsapp")
      form.reset()
      return
    }
    setStatus("sending")
    try {
      const ctrl = new AbortController()
      const timer = setTimeout(() => ctrl.abort(), 15000)
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        credentials: "omit",
        signal: ctrl.signal,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "New enquiry, Marketing in Pixels website",
          from_name: get("name"),
          name: get("name"),
          email: get("email"),
          phone: get("phone"),
          service: get("service"),
          budget: get("budget"),
          message: get("message"),
        }),
      })
      clearTimeout(timer)
      if (!res.ok) throw new Error("submit failed")
      setStatus("sent")
      form.reset()
    } catch {
      setStatus("failed")
    }
  }

  return (
    <form onSubmit={onSubmit} className="rv rounded-3xl border border-border bg-surface p-6 sm:p-7">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">{t(UI.form.name)}</span>
          <input name="name" required maxLength={100} autoComplete="name" className={inputCls} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">{t(UI.form.email)}</span>
          <input name="email" type="email" required maxLength={150} autoComplete="email" className={inputCls} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">{t(UI.form.phone)}</span>
          <input name="phone" type="tel" required maxLength={30} autoComplete="tel" className={inputCls} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">{t(UI.form.service)}</span>
          <select name="service" required className={inputCls} defaultValue={SERVICES[0].title[lang]}>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title[lang]}>{s.title[lang]}</option>
            ))}
            <option value={t(UI.form.other)}>{t(UI.form.other)}</option>
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium">{t(UI.form.budget)}</span>
          <select name="budget" className={inputCls} defaultValue={t(UI.form.notSure)}>
            <option value="Under AED 2,000">Under AED 2,000</option>
            <option value="AED 2,000 to 5,000">AED 2,000 to 5,000</option>
            <option value="AED 5,000 to 10,000">AED 5,000 to 10,000</option>
            <option value="AED 10,000+">AED 10,000+</option>
            <option value={t(UI.form.notSure)}>{t(UI.form.notSure)}</option>
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium">{t(UI.form.message)}</span>
          <textarea name="message" required maxLength={2000} rows={4} className={cn(inputCls, "resize-y")} />
        </label>
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 hover-glow rounded-full bg-brand px-6 font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
      >
        <Send className="flip h-4 w-4" aria-hidden />
        {status === "sending" ? t(UI.form.sending) : t(UI.form.send)}
      </button>
      {status === "sent" ? <p role="status" className="mt-4 text-sm font-medium text-accent">{t(UI.form.sent)}</p> : null}
      {status === "whatsapp" ? (
        <p role="status" className="mt-4 text-sm font-medium text-accent">
          {lang === "ar" ? "فتحنا واتساب برسالتك جاهزة، اضغط إرسال هناك." : "We opened WhatsApp with your message ready, press send there."}
        </p>
      ) : null}
      {status === "failed" ? <p role="alert" className="mt-4 text-sm font-medium text-red-400">{t(UI.form.failed)}</p> : null}
    </form>
  )
}

function parseRoute(): string {
  const h = window.location.hash.replace(/^#\/?/, "").replace(/\/$/, "")
  return h
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (document.documentElement.lang === "ar" ? "ar" : "en"))
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark",
  )
  const [menu, setMenu] = useState(false)
  const [route, setRoute] = useState<string>(() => parseRoute())
  const [progress, setProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)
  const t: T = (v) => v[lang]

  useReveal(`${route}-${lang}`)

  useEffect(() => {
    const onHash = () => {
      setRoute(parseRoute())
      setMenu(false)
      window.scrollTo({ top: 0 })
    }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
    if (lang === "ar") void import("./fonts-ar.css")
    try {
      localStorage.setItem("mip-lang", lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem("mip-theme", theme)
    } catch {
      /* storage unavailable */
    }
  }, [theme])

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? window.scrollY / max : 0)
        setShowTop(window.scrollY > 600)
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [route])

  const navLinks: [string, Record<Lang, string>][] = [
    ["", { en: "Home", ar: "الرئيسية" }],
    ["about", { en: "About Us", ar: "من نحن" }],
    ["services", UI.nav.services],
    ["portfolio", { en: "Portfolios", ar: "أعمالنا" }],
    ["blog", { en: "Blog", ar: "المدونة" }],
    ["contact", UI.nav.contact],
  ]
  const isActive = (r: string) => (r === "" ? route === "" : route === r || route.startsWith(`${r}/`))

  let page: ReactNode
  if (route === "" ) page = <HomePage lang={lang} t={t} />
  else if (route === "about") page = <AboutPage lang={lang} t={t} />
  else if (route === "services") page = <ServicesPage lang={lang} t={t} />
  else if (route.startsWith("services/")) page = <ServiceDetailPage slug={route.slice(9)} lang={lang} t={t} />
  else if (route === "portfolio") page = <PortfolioPage lang={lang} t={t} />
  else if (route === "blog") page = <BlogPage lang={lang} t={t} />
  else if (route.startsWith("blog/")) page = <ArticlePage slug={route.slice(5)} lang={lang} t={t} />
  else if (route === "contact") page = <ContactPage lang={lang} t={t} />
  else page = <HomePage lang={lang} t={t} />

  return (
    <div className="min-h-svh bg-background text-foreground">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white">
        {t(UI.skip)}
      </a>
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-brand rtl:origin-right" style={{ transform: `scaleX(${progress})` }} />

      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-border bg-background/85 py-2 pe-2 ps-4 shadow-lg shadow-black/10 backdrop-blur-md">
          <a href="#/" aria-label="Marketing in Pixels" className="shrink-0">
            <img src={LOGO_FULL} alt="Marketing in Pixels" className="h-8 w-auto sm:h-9" />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map(([r, label]) =>
              r === "services" ? (
                <span key="services" className="group relative">
                  <a
                    href="#/services"
                    aria-haspopup="true"
                    aria-current={isActive(r) ? "page" : undefined}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition hover:bg-surface hover:text-foreground",
                      isActive(r) ? "bg-brand/15 text-accent" : "text-muted-foreground",
                    )}
                  >
                    {t(label)}
                    <ChevronDown className="h-4 w-4 transition duration-200 group-hover:rotate-180" aria-hidden />
                  </a>
                  <span className="invisible absolute start-1/2 top-full z-50 w-80 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 rtl:translate-x-1/2">
                    <span className="block overflow-hidden rounded-3xl border border-border bg-background p-2 shadow-2xl shadow-black/20">
                      {SERVICES.map((s) => {
                        const Icon = SERVICE_ICONS[s.icon]
                        return (
                          <a
                            key={s.slug}
                            href={`#/services/${s.slug}`}
                            className={cn(
                              "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition hover:bg-surface hover:text-foreground",
                              route === `services/${s.slug}` ? "bg-brand/15 text-accent" : "text-muted-foreground",
                            )}
                          >
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/15 text-accent">
                              <Icon className="h-4.5 w-4.5" aria-hidden />
                            </span>
                            <span>
                              {t(s.title)}
                              <span className="block text-xs font-normal text-muted-foreground">{t(s.headline)}</span>
                            </span>
                          </a>
                        )
                      })}
                      <a href="#/services" className="mt-1 flex items-center justify-center gap-1.5 rounded-2xl bg-brand px-3 py-2.5 text-sm font-semibold text-white transition hover:brightness-110">
                        {lang === "ar" ? "كل الخدمات" : "All services"}
                        <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
                      </a>
                    </span>
                  </span>
                </span>
              ) : (
                <a
                  key={r || "home"}
                  href={r === "" ? "#/" : `#/${r}`}
                  aria-current={isActive(r) ? "page" : undefined}
                  className={cn(
                    "nav-link rounded-full px-3 py-2 text-sm font-medium transition hover:bg-surface hover:text-foreground",
                    isActive(r) ? "bg-brand/15 text-accent" : "text-muted-foreground",
                  )}
                >
                  {t(label)}
                </a>
              ),
            )}
          </nav>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => setLang(lang === "en" ? "ar" : "en")} aria-label={lang === "en" ? "التبديل إلى العربية" : "Switch to English"} className="min-h-11 rounded-full px-3 text-sm font-semibold text-muted-foreground transition hover:bg-surface hover:text-foreground">
              {lang === "en" ? "العربية" : "EN"}
            </button>
            <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} className="grid min-h-11 min-w-11 place-items-center rounded-full text-muted-foreground transition hover:bg-surface hover:text-foreground">
              {theme === "dark" ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
            </button>
            <a href="#/contact" className="hover-glow hidden min-h-11 items-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white transition hover:brightness-110 sm:inline-flex">
              {lang === "ar" ? "ابدأ مشروعاً" : "Start a Project"}
            </a>
            <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={menu ? "Close menu" : "Open menu"} className="grid min-h-11 min-w-11 place-items-center rounded-full transition hover:bg-surface lg:hidden">
              {menu ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </div>
        {menu ? (
          <nav aria-label="Menu" className="mx-auto mt-2 max-h-[78svh] max-w-6xl overflow-y-auto rounded-3xl border border-border bg-background/95 p-3 shadow-xl backdrop-blur-md lg:hidden">
            {navLinks.map(([r, label]) => (
              <a key={r || "home"} href={r === "" ? "#/" : `#/${r}`} className={cn("block rounded-2xl px-4 py-3 font-display text-lg font-semibold transition hover:bg-surface", isActive(r) && "text-accent")}>
                {t(label)}
              </a>
            ))}
            <p className="px-4 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t(UI.nav.services)}</p>
            {SERVICES.map((s) => (
              <a key={s.slug} href={`#/services/${s.slug}`} className="block rounded-2xl px-4 py-2.5 text-muted-foreground transition hover:bg-surface hover:text-foreground">
                {t(s.title)}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="main" key={route} className="hero-rv">
        {page}
      </main>

      <footer className="border-t border-border bg-surface/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <img src={LOGO_FULL} alt="Marketing in Pixels" className="h-11 w-auto" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">{t(UI.footerLine)}</p>
            <a href={BROCHURE_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent transition hover:brightness-125">
              <Download className="h-4 w-4" aria-hidden />
              {t(UI.brochure)}
            </a>
          </div>
          <nav aria-label="Company">
            <p className="font-display font-bold">{lang === "ar" ? "الشركة" : "Company"}</p>
            <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
              {navLinks.map(([r, label]) => (
                <li key={r || "home"}>
                  <a href={r === "" ? "#/" : `#/${r}`} className="inline-block py-1 transition hover:text-accent">{t(label)}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t(UI.nav.services)}>
            <p className="font-display font-bold">{t(UI.nav.services)}</p>
            <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <a href={`#/services/${s.slug}`} className="inline-block py-1 transition hover:text-accent">{t(s.title)}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-display font-bold">{t(UI.nav.contact)}</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden />{t(UI.location)}</li>
              <li>
                <a href="tel:+971561633967" className="flex items-center gap-2 py-1 transition hover:text-accent">
                  <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <span dir="ltr">{WHATSAPP_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 break-all py-1 transition hover:text-accent">
                  <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-1 transition hover:text-accent">
                  <Camera className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <span dir="ltr">@marketinginpixels</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border">
          <p className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-5 py-5 text-sm text-muted-foreground">
            <img src={LOGO_ICON} alt="" aria-hidden className="h-5 w-auto" />
            © 2026 Marketing in Pixels. {t(UI.rights)}
          </p>
        </div>
      </footer>

      <a href={waLink(t(UI.waHero))} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="wa-glow fixed bottom-5 start-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white transition hover:scale-105">
        <MessageCircle className="h-7 w-7" aria-hidden />
      </a>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={cn(
          "fixed bottom-5 end-5 z-50 grid h-12 w-12 place-items-center rounded-full border border-border bg-surface shadow-lg transition",
          showTop ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <ArrowUp className="h-5 w-5" aria-hidden />
      </button>
    </div>
  )
}
