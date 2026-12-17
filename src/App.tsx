import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import {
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
import {
  BROCHURE_URL,
  CASES,
  CLIENTELE,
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
import { cn } from "./lib/utils"

const SERVICE_ICONS: Record<Service["icon"], typeof Fingerprint> = {
  branding: Fingerprint,
  design: PenTool,
  media: Camera,
  web: Globe,
  social: MessagesSquare,
  ads: Target,
}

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
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

function Section({
  id,
  title,
  sub,
  children,
}: {
  id: string
  title: string
  sub?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-16 sm:py-20">
      <div className="rv mb-10 max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {sub ? <p className="mt-3 text-base text-muted-foreground sm:text-lg">{sub}</p> : null}
      </div>
      {children}
    </section>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() =>
    document.documentElement.lang === "ar" ? "ar" : "en",
  )
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark",
  )
  const [menu, setMenu] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)
  const t = (v: Record<Lang, string>) => v[lang]

  useReveal(lang)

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
  }, [])

  const navLinks: [string, Record<Lang, string>][] = [
    ["#services", UI.nav.services],
    ["#work", UI.nav.work],
    ["#about", UI.nav.about],
    ["#process", UI.nav.process],
    ["#faq", UI.nav.faq],
    ["#contact", UI.nav.contact],
  ]

  return (
    <div className="min-h-svh bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
      >
        {t(UI.skip)}
      </a>
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-brand rtl:origin-right"
        style={{ transform: `scaleX(${progress})` }}
      />

      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-border bg-background/85 py-2 pe-2 ps-4 shadow-lg shadow-black/10 backdrop-blur-md">
          <a href="#top" aria-label="Marketing in Pixels" className="shrink-0">
            <img src={LOGO_FULL} alt="Marketing in Pixels" className="h-8 w-auto sm:h-9" />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-surface hover:text-foreground"
              >
                {t(label)}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              aria-label={lang === "en" ? "التبديل إلى العربية" : "Switch to English"}
              className="min-h-11 rounded-full px-3 text-sm font-semibold text-muted-foreground transition hover:bg-surface hover:text-foreground"
            >
              {lang === "en" ? "العربية" : "EN"}
            </button>
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="grid min-h-11 min-w-11 place-items-center rounded-full text-muted-foreground transition hover:bg-surface hover:text-foreground"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
            </button>
            <a
              href={waLink(t(UI.waHero))}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-11 items-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white transition hover:brightness-110 sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              {t(UI.heroCta)}
            </a>
            <button
              type="button"
              onClick={() => setMenu(!menu)}
              aria-expanded={menu}
              aria-label={menu ? "Close menu" : "Open menu"}
              className="grid min-h-11 min-w-11 place-items-center rounded-full text-foreground transition hover:bg-surface lg:hidden"
            >
              {menu ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </div>
        {menu ? (
          <nav
            aria-label="Menu"
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-border bg-background/95 p-3 shadow-xl backdrop-blur-md lg:hidden"
          >
            {navLinks.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenu(false)}
                className="block rounded-2xl px-4 py-3 font-display text-lg font-semibold transition hover:bg-surface"
              >
                {t(label)}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="main">
        <section id="top" className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 pb-16 pt-28">
          <div aria-hidden className="hero-glow pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <div className="relative mx-auto max-w-3xl text-center">
            <p className="hero-rv inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-muted-foreground" style={{ "--d": "0ms" } as React.CSSProperties}>
              <span aria-hidden className="h-2 w-2 bg-brand shadow-[0_0_10px_var(--glow)]" />
              {t(UI.heroBadge)}
            </p>
            <h1 className="hero-rv mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl" style={{ "--d": "80ms" } as React.CSSProperties}>
              {t(UI.heroTitle)}
            </h1>
            <p className="hero-rv mx-auto mt-6 max-w-2xl text-lg text-muted-foreground" style={{ "--d": "160ms" } as React.CSSProperties}>
              {t(UI.heroSub)}
            </p>
            <div className="hero-rv mt-9 flex flex-wrap items-center justify-center gap-3" style={{ "--d": "240ms" } as React.CSSProperties}>
              <a
                href={waLink(t(UI.waHero))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:brightness-110"
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                {t(UI.heroCta)}
              </a>
              <a
                href="#services"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-surface px-6 font-semibold transition hover:border-brand"
              >
                {t(UI.heroCta2)}
                <ArrowUpRight className="flip h-4 w-4 text-accent" aria-hidden />
              </a>
            </div>
            <a
              href={BROCHURE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-rv mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-accent"
              style={{ "--d": "320ms" } as React.CSSProperties}
            >
              <Download className="h-4 w-4" aria-hidden />
              {t(UI.brochure)}
            </a>
          </div>
        </section>

        <div className="border-y border-border bg-surface/60">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.value} className="rv text-center">
                <dd className="font-display text-3xl font-extrabold text-accent sm:text-4xl">{s.value}</dd>
                <dt className="mt-1 text-sm text-muted-foreground">{t(s.label)}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="mq-viewport border-b border-border py-5" dir="ltr" aria-hidden="true">
          <div className="mq-track" style={{ "--mq-duration": "30s" } as React.CSSProperties}>
            {[0, 1].map((half) => (
              <div key={half} className="mq-half">
                {SERVICES.map((s) => (
                  <span key={`${half}-${s.icon}`} className="flex items-center gap-6 pe-6 font-display text-lg font-semibold text-muted-foreground">
                    {t(s.title)}
                    <span className="h-2 w-2 shrink-0 bg-brand" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <Section id="services" title={t(UI.servicesTitle)} sub={t(UI.servicesSub)}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => {
              const Icon = SERVICE_ICONS[s.icon]
              return (
                <article
                  key={s.icon}
                  className="rv group flex flex-col rounded-3xl border border-border bg-surface p-6 transition duration-200 hover:-translate-y-0.5 hover:border-brand/60"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/15 text-accent shadow-[0_0_24px_var(--glow)]">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">{t(s.title)}</h3>
                  <p className="mt-1 font-medium text-accent">{t(s.headline)}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(s.desc)}</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {s.items[lang].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                        <span>{item}</span>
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
                    className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-5 text-sm font-semibold text-accent transition hover:brightness-125"
                  >
                    {t(UI.askService)}
                    <ArrowUpRight className="flip h-4 w-4" aria-hidden />
                  </a>
                </article>
              )
            })}
          </div>
        </Section>

        <Section id="work" title={t(UI.workTitle)}>
          <div className="grid gap-4 md:grid-cols-2">
            {CASES.map((c) => (
              <article key={c.client} className="rv relative overflow-hidden rounded-3xl border border-border bg-surface p-7 sm:p-9">
                <div aria-hidden className="hero-glow pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full" />
                <p className="relative text-sm font-semibold uppercase tracking-wide text-accent">{t(c.tag)}</p>
                <p className="relative mt-4 font-display text-6xl font-extrabold tracking-tight sm:text-7xl">
                  {c.metric}
                  <span className="ms-3 align-middle font-display text-xl font-semibold text-muted-foreground">{t(c.result)}</span>
                </p>
                <p className="relative mt-4 font-medium">{c.client}</p>
              </article>
            ))}
          </div>
          <p className="rv mb-4 mt-12 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {t(UI.clienteleTitle)}
          </p>
          <div className="mq-viewport" dir="ltr" aria-label={t(UI.clienteleTitle)}>
            <div className="mq-track" style={{ "--mq-duration": "42s" } as React.CSSProperties}>
              {[0, 1].map((half) => (
                <div key={half} className="mq-half" aria-hidden={half === 1}>
                  {CLIENTELE.map((name) => (
                    <span key={`${half}-${name}`} className="flex items-center gap-6 pe-6 font-display text-base font-semibold text-muted-foreground">
                      {name}
                      <span className="h-1.5 w-1.5 shrink-0 bg-brand" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="about" title={t(UI.aboutTitle)} sub={t(UI.aboutSub)}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <article key={v.title.en} className="rv rounded-3xl border border-border bg-surface p-6">
                <p aria-hidden className="font-display text-sm font-bold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold">{t(v.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(v.desc)}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="process" title={t(UI.processTitle)}>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS.map((step, i) => (
              <li key={step.title.en} className="rv rounded-3xl border border-border bg-surface p-6">
                <span aria-hidden className="grid h-10 w-10 place-items-center bg-brand font-display font-extrabold text-white shadow-[0_0_20px_var(--glow)]">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{t(step.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(step.desc)}</p>
              </li>
            ))}
          </ol>
        </Section>

        <section className="py-16 sm:py-20" aria-label={t(UI.testimonialsTitle)}>
          <div className="mx-auto w-full max-w-6xl px-5">
            <h2 className="rv mb-10 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {t(UI.testimonialsTitle)}
            </h2>
          </div>
          <Testimonials lang={lang} />
        </section>

        <Section id="faq" title={t(UI.faqTitle)}>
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
        </Section>

        <Section id="contact" title={t(UI.contactTitle)} sub={t(UI.contactSub)}>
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
            </div>
            <ContactForm lang={lang} />
          </div>
        </Section>
      </main>

      <footer className="border-t border-border bg-surface/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <img src={LOGO_FULL} alt="Marketing in Pixels" className="h-11 w-auto" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">{t(UI.footerLine)}</p>
            <a href={BROCHURE_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent transition hover:brightness-125">
              <Download className="h-4 w-4" aria-hidden />
              {t(UI.brochure)}
            </a>
          </div>
          <nav aria-label={t(UI.nav.services)}>
            <p className="font-display font-bold">{t(UI.nav.services)}</p>
            <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
              {SERVICES.map((s) => (
                <li key={s.icon}>
                  <a href="#services" className="inline-block py-1 transition hover:text-accent">{t(s.title)}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-display font-bold">{t(UI.nav.contact)}</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden />{t(UI.location)}</li>
              <li>
                <a href={`tel:+${"971561633967"}`} className="flex items-center gap-2 py-1 transition hover:text-accent">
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

      <a
        href={waLink(t(UI.waHero))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="wa-glow fixed bottom-5 start-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white transition hover:scale-105"
      >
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
              <figcaption className="mt-5">
                <span className="block font-display font-bold">{item.name}</span>
                <span className="text-sm text-muted-foreground">{item.role}</span>
              </figcaption>
            </figure>
          )),
        )}
      </div>
    </div>
  )
}

function ContactForm({ lang }: { lang: Lang }) {
  const t = (v: Record<Lang, string>) => v[lang]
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
              <option key={s.icon} value={s.title[lang]}>{s.title[lang]}</option>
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
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 font-semibold text-white shadow-lg shadow-[var(--glow)] transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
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
