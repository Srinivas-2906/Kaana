import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import heroDark from "@/assets/kana-hero-dark.jpg";
import workMobile from "@/assets/work-mobile.jpg";
import workDashboard from "@/assets/work-dashboard.jpg";
import workEcom from "@/assets/work-ecom.jpg";
import textureCircuit from "@/assets/texture-circuit.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kāna — Digital Consultancy for Indian Enterprise" },
      { name: "description", content: "High-performance digital engineering for India's scale-ups. Web, mobile, AI, and analytics consultancy built in Visakhapatnam." },
      { property: "og:title", content: "Kāna — Digital Consultancy for Indian Enterprise" },
      { property: "og:description", content: "High-performance digital engineering for India's scale-ups." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-night font-body text-bone antialiased selection:bg-ember selection:text-night overflow-x-hidden">
      <BackgroundField />
      <Header />
      <main className="relative z-10">
        <Hero />
        <LogoMarquee />
        <StatsStrip />
        <StoryScroll />
        <Services />
        <FeaturedWork />
        <TechMarquee />
        <Industries />
        <Testimonial />
        <Team />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

/* ----------------------------------------------------------- */
/* Ambient background — soft radial gradients + grain texture */
/* ----------------------------------------------------------- */
function BackgroundField() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 70% 0%, rgba(232,93,58,0.18), transparent 60%), radial-gradient(50% 40% at 10% 30%, rgba(201,168,76,0.10), transparent 60%), radial-gradient(80% 60% at 50% 100%, rgba(232,93,58,0.08), transparent 70%)",
        }}
      />
      <div className="absolute inset-0 grain" />
    </div>
  );
}

/* ----------------------------------------------------------- */
/* Header — glass sticky                                       */
/* ----------------------------------------------------------- */
function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <nav
          className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-full px-4 py-2 transition-all duration-300 ${
            scrolled ? "glass-strong" : "glass"
          }`}
        >
          <div className="flex min-w-0 items-center gap-8">
            <a href="/" className="flex items-center gap-2 pl-2 shrink-0">
              <span className="size-2 rounded-full bg-ember pulse-glow" />
              <span className="font-heading text-lg font-semibold tracking-tight text-bone">Kāna</span>
            </a>
            <div className="hidden gap-7 text-[13px] font-medium text-bone/65 md:flex">
              <a href="#services" className="hover:text-bone transition-colors">Services</a>
              <a href="#work" className="hover:text-bone transition-colors">Work</a>
              <a href="#story" className="hover:text-bone transition-colors">Method</a>
              <a href="#industries" className="hover:text-bone transition-colors">Industries</a>
              <a href="#team" className="hover:text-bone transition-colors">Team</a>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden lg:flex items-center gap-1 mr-2 text-[11px] font-mono uppercase tracking-widest text-bone/40">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Booking Q3
            </div>
            <a
              href="#contact"
              className="group relative overflow-hidden rounded-full bg-ember px-5 py-2 text-[13px] font-medium text-night transition-transform hover:scale-[1.03] active:scale-95"
            >
              <span className="relative z-10">Start a project →</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

/* ----------------------------------------------------------- */
/* Hero                                                        */
/* ----------------------------------------------------------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] pt-32 pb-24">
      {/* Parallax image */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 -z-10">
        <img
          src={heroDark}
          alt=""
          aria-hidden
          width={1920}
          height={1280}
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night/30 via-night/60 to-night" />
      </motion.div>

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="glass rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-bone/70">
            <span className="text-ember">●</span> &nbsp;Visakhapatnam · Est. 2020
          </span>
          <span className="hidden sm:inline text-[11px] font-mono uppercase tracking-[0.18em] text-bone/40">
            Now consulting for Series A → Pre-IPO
          </span>
        </motion.div>

        <h1 className="font-heading text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.98] tracking-tight text-balance">
          <AnimatedLine delay={0.05}>We build the digital</AnimatedLine>
          <AnimatedLine delay={0.15}>
            backbone of <span className="italic font-medium text-ember">ambitious</span>
          </AnimatedLine>
          <AnimatedLine delay={0.25}>Indian businesses.</AnimatedLine>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-8 max-w-[58ch] text-lg leading-relaxed text-bone/70"
        >
          Kāna is a digital consultancy partnering with founders, operators and
          enterprise leaders to engineer commerce, AI and analytics platforms
          calibrated for the Indian market.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-12 flex flex-wrap gap-3"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-3 rounded-full bg-ember px-7 py-4 text-sm font-medium text-night transition-transform hover:scale-[1.03]"
          >
            Explore our work
            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#story"
            className="inline-flex items-center gap-3 rounded-full glass px-7 py-4 text-sm font-medium text-bone hover:bg-white/5 transition-colors"
          >
            <span className="size-2 rounded-full bg-ember pulse-glow" />
            The Kāna method
          </a>
        </motion.div>

        {/* Marquee tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="mt-24 overflow-hidden border-y border-line/70 py-5"
        >
          <div className="flex marquee whitespace-nowrap gap-12 text-bone/60 font-heading text-2xl">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex gap-12 shrink-0">
                {[
                  "Engineering",
                  "Design",
                  "Generative AI",
                  "Commerce",
                  "Analytics",
                  "Brand",
                  "Mobile",
                  "Cloud",
                ].map((t) => (
                  <span key={t} className="inline-flex items-center gap-12">
                    {t}
                    <span className="text-ember">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AnimatedLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ----------------------------------------------------------- */
/* Logo marquee                                                */
/* ----------------------------------------------------------- */
function LogoMarquee() {
  const logos = [
    "ARUNA TEXTILES",
    "VIZAG STEEL CO.",
    "HERITAGE FOODS",
    "GMR GROUP",
    "REDDY'S LABS",
    "ADANI PORTS",
    "APOLLO HEALTH",
    "JK CEMENT",
  ];
  return (
    <section className="border-y border-line py-10 bg-panel/40 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-center gap-8 mb-6">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-bone/40">
            Trusted across 6 industries
          </span>
          <div className="h-px flex-1 bg-line" />
        </div>
        <div className="overflow-hidden">
          <div className="flex marquee-fast whitespace-nowrap gap-16">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-16 shrink-0">
                {logos.map((l) => (
                  <span
                    key={l + i}
                    className="font-heading text-xl font-semibold tracking-tight text-bone/45 hover:text-bone transition-colors"
                  >
                    {l}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- */
/* Stats strip with counters                                   */
/* ----------------------------------------------------------- */
function StatsStrip() {
  const stats = [
    { v: "142%", l: "Avg. revenue lift across SMB clients" },
    { v: "12M+", l: "Daily active users on Kāna-built platforms" },
    { v: "47", l: "Engagements delivered since 2020" },
    { v: "₹380cr", l: "GMV processed through our commerce stacks" },
  ];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-3xl overflow-hidden">
          {stats.map((s, i) => (
            <motion.div
              key={s.v}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="bg-night/80 p-8 lg:p-10 backdrop-blur-sm"
            >
              <div className="font-heading text-4xl lg:text-5xl font-semibold tracking-tight text-bone">
                {s.v}
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-bone/55 text-pretty">{s.l}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- */
/* Story scroll — sticky narrative                             */
/* ----------------------------------------------------------- */
function StoryScroll() {
  const chapters = [
    {
      tag: "01 · Diagnose",
      title: "We map the actual problem.",
      desc: "A two-week audit of your stack, operations and competitive position. Real interviews. Real data. No theatre.",
      stat: "14 days",
      statLabel: "from kick-off to roadmap",
    },
    {
      tag: "02 · Design",
      title: "We architect around outcomes.",
      desc: "An engineering and design plan tied to specific commercial outcomes — revenue, retention, throughput. Never vanity metrics.",
      stat: "3—5",
      statLabel: "outcome KPIs per engagement",
    },
    {
      tag: "03 · Deploy",
      title: "Embedded squads. Fortnightly ships.",
      desc: "Senior engineers, designers and PMs work as an extension of your team. Transparent reporting. No black boxes.",
      stat: "14d",
      statLabel: "shipping cadence",
    },
    {
      tag: "04 · Defend",
      title: "We stay in the room.",
      desc: "Ongoing operations, monitoring, growth experimentation and quarterly strategy reviews. We're invested in the compounding.",
      stat: "92%",
      statLabel: "client retention beyond year one",
    },
  ];

  return (
    <section id="story" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 max-w-3xl">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-ember">
            The Method
          </span>
          <h2 className="mt-4 font-heading text-4xl md:text-5xl font-semibold tracking-tight text-bone text-balance">
            How a Kāna engagement actually unfolds.
          </h2>
          <p className="mt-5 text-bone/60 text-lg max-w-[58ch]">
            Four chapters. Designed so leadership always knows what's shipping,
            what it's costing, and what it's earning.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Sticky visual */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-strong">
                <img
                  src={textureCircuit}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  width={1920}
                  height={1200}
                  className="absolute inset-0 h-full w-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-night/30 via-night/60 to-night/90" />
                <div className="absolute inset-0 p-10 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-bone/50">
                      /method
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-ember">
                      live system
                    </span>
                  </div>
                  <div>
                    <div className="font-heading text-5xl font-semibold text-bone">
                      Build with conviction.
                    </div>
                    <p className="mt-4 text-bone/65 max-w-sm">
                      Every engagement is run from a shared command room — your
                      team, our team, one Notion, one Linear, one truth.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chapters */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {chapters.map((c, i) => (
              <motion.article
                key={c.tag}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.05 }}
                className="group glass rounded-3xl p-8 lg:p-10 hover:bg-white/[0.06] transition-colors"
              >
                <div className="flex items-baseline justify-between mb-6">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-ember">
                    {c.tag}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-bone/30">
                    chapter
                  </span>
                </div>
                <h3 className="font-heading text-2xl md:text-3xl font-medium text-bone tracking-tight text-balance">
                  {c.title}
                </h3>
                <p className="mt-4 text-bone/65 text-pretty max-w-[52ch]">{c.desc}</p>
                <div className="mt-8 flex items-end gap-4 border-t border-line pt-6">
                  <span className="font-heading text-3xl font-semibold text-bone">{c.stat}</span>
                  <span className="text-[11px] uppercase tracking-widest text-bone/40 pb-1.5">
                    {c.statLabel}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- */
/* Services bento                                              */
/* ----------------------------------------------------------- */
function Services() {
  const services = [
    {
      n: "01",
      title: "Platform engineering",
      desc: "Bespoke web and mobile ecosystems built for low-latency performance in connectivity-challenged environments.",
      tags: ["Next.js", "React Native", "Go", "Postgres"],
      span: "md:col-span-2 lg:col-span-3 lg:row-span-2",
      featured: true,
    },
    {
      n: "02",
      title: "Generative AI",
      desc: "LLM-powered support, retrieval and copilots — tuned for regional Indian languages.",
      tags: ["RAG", "Voice", "Multilingual"],
      span: "lg:col-span-3",
      dark: true,
    },
    {
      n: "03",
      title: "Commerce",
      desc: "D2C storefronts that scale from one warehouse to nationwide fulfilment.",
      tags: [],
      span: "lg:col-span-2",
    },
    {
      n: "04",
      title: "Analytics",
      desc: "Warehouses, BI and live ops dashboards that compress decision time.",
      tags: [],
      span: "lg:col-span-2",
    },
    {
      n: "05",
      title: "Brand & growth",
      desc: "Performance creative, SEO and on-ground campaigns calibrated for Indian audiences.",
      tags: [],
      span: "lg:col-span-2",
    },
  ];

  return (
    <section id="services" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[56ch]">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-ember">
              Capabilities
            </span>
            <h2 className="mt-4 font-heading text-4xl md:text-5xl font-semibold tracking-tight text-bone text-balance">
              Full-spectrum consultancy.<br />
              <span className="text-bone/40">One accountable partner.</span>
            </h2>
          </div>
          <a href="#contact" className="self-start md:self-end text-sm text-bone/60 hover:text-ember transition-colors">
            Discuss a project →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 auto-rows-[260px]">
          {services.map((s, i) => (
            <motion.article
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className={`${s.span ?? ""} group relative overflow-hidden rounded-3xl p-8 flex flex-col justify-between transition-all duration-500 ${
                s.dark
                  ? "bg-ember text-night hover:scale-[1.01]"
                  : "glass hover:bg-white/[0.06]"
              }`}
            >
              {/* Decorative accent for featured */}
              {s.featured && (
                <div className="absolute -top-24 -right-24 size-72 rounded-full bg-ember/20 blur-3xl pointer-events-none" />
              )}
              <div className="relative flex items-start justify-between">
                <div
                  className={`size-9 rounded-xl grid place-items-center text-[11px] font-mono ${
                    s.dark ? "bg-night/15 text-night" : "bg-white/5 text-bone/80"
                  }`}
                >
                  {s.n}
                </div>
                <span
                  className={`text-[10px] font-mono uppercase tracking-[0.2em] ${
                    s.dark ? "text-night/50" : "text-bone/40"
                  }`}
                >
                  Service · {s.n}
                </span>
              </div>
              <div className="relative">
                <h3
                  className={`font-heading font-medium tracking-tight ${
                    s.featured ? "text-4xl" : "text-2xl"
                  } ${s.dark ? "text-night" : "text-bone"}`}
                >
                  {s.title}
                </h3>
                <p
                  className={`mt-3 text-sm text-pretty max-w-[40ch] ${
                    s.dark ? "text-night/75" : "text-bone/60"
                  }`}
                >
                  {s.desc}
                </p>
                {s.tags.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className={`text-[10px] font-mono uppercase tracking-widest rounded-full px-2.5 py-1 ${
                          s.dark ? "bg-night/10 text-night/80" : "bg-white/5 text-bone/70 border border-line"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- */
/* Featured work — case studies                                */
/* ----------------------------------------------------------- */
function FeaturedWork() {
  const cases = [
    {
      tag: "Logistics · Enterprise",
      title: "Modernising the backbone of South Indian logistics.",
      client: "VSL Global",
      img: workDashboard,
      metrics: [
        { v: "34%", l: "Fuel efficiency gain" },
        { v: "8.2M", l: "Annual shipments" },
      ],
    },
    {
      tag: "D2C · SMB",
      title: "From 1 store to 11,000 PIN-codes in 18 months.",
      client: "Aruna Textiles",
      img: workMobile,
      metrics: [
        { v: "142%", l: "YoY revenue" },
        { v: "4.6★", l: "App rating" },
      ],
    },
    {
      tag: "Commerce · Luxury",
      title: "Rebuilding the digital flagship for a 60-year-old jeweller.",
      client: "Vajra Bhushan",
      img: workEcom,
      metrics: [
        { v: "3.1×", l: "Average order value" },
        { v: "₹62cr", l: "GMV in year one" },
      ],
    },
  ];

  return (
    <section id="work" className="relative py-32 border-t border-line">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex items-end justify-between gap-8">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-ember">Selected work</span>
            <h2 className="mt-4 font-heading text-4xl md:text-5xl font-semibold tracking-tight text-balance">
              Built. Shipped. Compounding.
            </h2>
          </div>
          <a href="#" className="hidden md:inline-flex text-sm text-bone/60 hover:text-ember transition-colors">
            All projects →
          </a>
        </div>

        <div className="space-y-6">
          {cases.map((c, i) => (
            <motion.a
              href="#"
              key={c.client}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group block glass rounded-3xl overflow-hidden hover:bg-white/[0.05] transition-colors"
            >
              <div className={`grid lg:grid-cols-2 ${i % 2 === 1 ? "lg:[&>:first-child]:order-2" : ""}`}>
                <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
                  <img
                    src={c.img}
                    alt={`${c.client} — ${c.tag}`}
                    loading="lazy"
                    width={1600}
                    height={1200}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-night/40 via-transparent to-transparent" />
                  <div className="absolute top-6 left-6">
                    <span className="rounded-full glass-strong px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-bone/80">
                      {c.tag}
                    </span>
                  </div>
                </div>
                <div className="p-10 lg:p-14 flex flex-col justify-between gap-10">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-bone/40 mb-6">
                      <span className="text-ember">Client</span>
                      <span className="text-bone/60">{c.client}</span>
                    </div>
                    <h3 className="font-heading text-3xl md:text-4xl font-medium tracking-tight text-bone text-balance">
                      {c.title}
                    </h3>
                  </div>
                  <div>
                    <div className="grid grid-cols-2 gap-6 border-t border-line pt-6">
                      {c.metrics.map((m) => (
                        <div key={m.l}>
                          <div className="font-heading text-3xl font-semibold text-bone">{m.v}</div>
                          <div className="mt-1 text-[10px] font-mono uppercase tracking-[0.18em] text-bone/45">
                            {m.l}
                          </div>
                        </div>
                      ))}
                    </div>
                    <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ember">
                      Read case study
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- */
/* Tech marquee                                                */
/* ----------------------------------------------------------- */
function TechMarquee() {
  const stack = [
    "React", "Next.js", "TypeScript", "Go", "Python", "Postgres", "Redis",
    "Kafka", "Snowflake", "OpenAI", "Anthropic", "Shopify", "Stripe", "Razorpay",
    "AWS", "GCP", "Cloudflare", "React Native", "Flutter", "Tailwind",
  ];
  return (
    <section className="py-16 border-y border-line bg-panel/40">
      <div className="mx-auto max-w-7xl px-6 mb-6 flex items-center gap-6">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-ember">
          Engineering stack
        </span>
        <div className="h-px flex-1 bg-line" />
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-bone/40">
          Modern · Battle-tested
        </span>
      </div>
      <div className="overflow-hidden">
        <div className="flex marquee whitespace-nowrap gap-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-3 shrink-0">
              {stack.map((t) => (
                <span
                  key={t + i}
                  className="glass rounded-full px-5 py-2.5 text-sm font-mono text-bone/70"
                >
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- */
/* Industries                                                  */
/* ----------------------------------------------------------- */
function Industries() {
  const items = [
    { n: "01", name: "Manufacturing", note: "MES, IoT, predictive maintenance" },
    { n: "02", name: "Logistics & Ports", note: "TMS, telemetry, customs flows" },
    { n: "03", name: "Retail & D2C", note: "OMS, headless storefronts, loyalty" },
    { n: "04", name: "Healthcare", note: "HMIS, patient apps, ABDM compliance" },
    { n: "05", name: "Education", note: "LMS, assessment AI, parent portals" },
    { n: "06", name: "Financial Services", note: "Onboarding, KYC, ledger UI" },
    { n: "07", name: "Real Estate", note: "CRM, project sales, channel partner" },
    { n: "08", name: "Government", note: "Citizen portals, dashboards, GIS" },
  ];
  return (
    <section id="industries" className="py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-ember">Industries</span>
            <h2 className="mt-4 font-heading text-4xl md:text-5xl font-semibold tracking-tight text-balance">
              Depth across the sectors moving Indian GDP.
            </h2>
          </div>
          <p className="lg:col-span-5 text-bone/60 text-lg max-w-[48ch]">
            We don't take engagements where we don't have category context. Every
            sector below has senior leadership with operating experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((it, i) => (
            <motion.div
              key={it.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group glass rounded-2xl p-7 hover:bg-white/[0.06] transition-colors"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-bone/40">
                  {it.n}
                </span>
                <span className="size-1.5 rounded-full bg-ember opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-heading text-xl font-medium text-bone">{it.name}</h3>
              <p className="mt-2 text-sm text-bone/55">{it.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- */
/* Testimonial                                                 */
/* ----------------------------------------------------------- */
function Testimonial() {
  return (
    <section className="relative py-32 border-y border-line overflow-hidden">
      <div
        className="absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            "radial-gradient(50% 80% at 50% 50%, rgba(232,93,58,0.15), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-5xl px-6 text-center">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-ember">
          Word from the room
        </span>
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-8 font-heading text-3xl md:text-5xl font-medium leading-[1.15] text-bone text-balance"
        >
          “Kāna delivered a logistics suite that simplified operations for over
          <span className="text-ember"> 2,000 regional distributors </span>
          in four months. They behave like operators, not vendors.”
        </motion.blockquote>
        <div className="mt-10 flex items-center justify-center gap-4">
          <div className="size-12 rounded-full bg-ember/20 grid place-items-center font-heading text-ember font-semibold">
            SR
          </div>
          <div className="text-left">
            <div className="font-medium text-bone">S. Raghavan</div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-bone/50">
              Digital Head · VSL Global
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- */
/* Team                                                        */
/* ----------------------------------------------------------- */
function Team() {
  const team = [
    { name: "Karthik Rao", role: "Founder · Tech strategy", note: "Ex-Zoho, IIT Madras" },
    { name: "Anjali Varma", role: "Head of product", note: "Ex-Razorpay, ISB" },
    { name: "Siddharth Das", role: "Design director", note: "Ex-Swiggy, NID" },
    { name: "Meera Iyer", role: "Head of AI", note: "Ex-Google Research" },
  ];
  return (
    <section id="team" className="py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-3xl">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-ember">The Partners</span>
          <h2 className="mt-4 font-heading text-4xl md:text-5xl font-semibold tracking-tight text-bone text-balance">
            Senior operators. <span className="text-bone/40">No handoffs.</span>
          </h2>
          <p className="mt-5 text-bone/60 text-lg">
            Every engagement is led by a partner who has shipped at scale. No
            pitch teams, no offshore swaps, no fluff.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group glass rounded-2xl overflow-hidden"
            >
              <div className="aspect-[3/4] relative bg-gradient-to-br from-panel-2 to-night overflow-hidden">
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background:
                      "radial-gradient(60% 50% at 50% 30%, rgba(232,93,58,0.4), transparent 70%)",
                  }}
                />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="font-heading text-6xl font-semibold text-bone/30 group-hover:text-bone/60 transition-colors">
                    {m.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 text-[10px] font-mono uppercase tracking-widest text-bone/40">
                  /partner · 0{i + 1}
                </div>
              </div>
              <div className="p-5">
                <div className="font-heading text-lg font-medium text-bone">{m.name}</div>
                <div className="text-[12px] text-bone/55 mt-0.5">{m.role}</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-bone/35 mt-3">
                  {m.note}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- */
/* CTA                                                         */
/* ----------------------------------------------------------- */
function CTA() {
  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[2rem] glass-strong p-12 lg:p-20">
          <div
            className="absolute -top-32 -right-32 size-[36rem] rounded-full opacity-40 blur-3xl"
            style={{ background: "radial-gradient(circle, #e85d3a, transparent 70%)" }}
          />
          <div className="relative grid lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-ember">
                Start a project
              </span>
              <h2 className="mt-5 font-heading text-5xl md:text-7xl font-semibold tracking-tight text-bone leading-[0.98] text-balance">
                Let's build the next <span className="italic text-ember">decade</span> together.
              </h2>
              <p className="mt-6 text-bone/65 text-lg max-w-[52ch]">
                Tell us about your business. We'll respond within 24 hours with a
                point-of-view and next steps. No sales theatre.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-4">
              <a
                href="mailto:hello@kaana.in"
                className="group flex items-center justify-between gap-4 rounded-2xl bg-ember p-6 text-night hover:scale-[1.01] transition-transform"
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest opacity-70">
                    Email
                  </div>
                  <div className="font-heading text-xl font-medium mt-1">hello@kaana.in</div>
                </div>
                <span className="text-2xl transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="https://wa.me/919999999999"
                className="group flex items-center justify-between gap-4 rounded-2xl glass p-6 hover:bg-white/[0.06] transition-colors"
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-bone/50">
                    WhatsApp · IST 9—7
                  </div>
                  <div className="font-heading text-xl font-medium mt-1 text-bone">
                    +91 891 000 0000
                  </div>
                </div>
                <span className="text-2xl text-bone transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- */
/* Footer                                                      */
/* ----------------------------------------------------------- */
function Footer() {
  return (
    <footer className="border-t border-line pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-line">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-ember" />
              <span className="font-heading text-2xl font-semibold text-bone">Kāna</span>
            </div>
            <p className="mt-5 max-w-[36ch] text-sm text-bone/55 leading-relaxed">
              A digital consultancy building the technical infrastructure for
              the next generation of Indian enterprise. From Visakhapatnam, for
              the country.
            </p>
          </div>
          <FooterCol title="Studio" items={["Work", "Services", "Method", "Insights", "Careers"]} />
          <FooterCol title="Industries" items={["Manufacturing", "Logistics", "Retail / D2C", "Healthcare", "Financial Services"]} />
          <div className="lg:col-span-3">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-bone/40 mb-5">Visakhapatnam HQ</p>
            <address className="not-italic text-sm text-bone/65 leading-relaxed">
              4th Floor, Skyline Towers<br />
              Siripuram, Visakhapatnam<br />
              Andhra Pradesh 530003
            </address>
            <a href="mailto:hello@kaana.in" className="mt-4 inline-block text-sm text-bone hover:text-ember transition-colors border-b border-line">
              hello@kaana.in
            </a>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-[10px] font-mono uppercase tracking-[0.2em] text-bone/40 md:flex-row md:items-center">
          <span>© 2026 Kāna Digital Consultancy Pvt Ltd</span>
          <div className="flex gap-8">
            <a href="#">LinkedIn</a>
            <a href="#">Instagram</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="lg:col-span-2">
      <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-bone/40 mb-5">{title}</p>
      <ul className="space-y-3 text-sm">
        {items.map((i) => (
          <li key={i}>
            <a href="#" className="text-bone/70 hover:text-bone transition-colors">{i}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}