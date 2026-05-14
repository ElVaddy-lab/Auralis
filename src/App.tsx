import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import {
  ArrowUpRight,
  Clapperboard,
  Layers,
  MousePointer2,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const navLinks = ["Work", "Services", "Process", "Contact"];

const services = [
  {
    icon: MousePointer2,
    title: "Interactive Websites",
    text: "Scroll-driven experiences, fluid layouts, and motion systems built for attention.",
    metric: "12-18 scenes",
    detail: "Launch pages, editorial product stories, and immersive scroll paths.",
    tags: ["Scroll logic", "Interaction states", "Front-end polish"],
    visual: "path",
  },
  {
    icon: Clapperboard,
    title: "Motion Identity",
    text: "Reusable animation behavior for product reveals, launches, and brand storytelling.",
    metric: "Motion kit",
    detail: "A reusable rhythm for reveals, transitions, loaders, and product moments.",
    tags: ["Reveal language", "Timing rules", "Launch assets"],
    visual: "frames",
  },
  {
    icon: Layers,
    title: "Design Systems",
    text: "Component libraries, visual rules, and interaction patterns that scale cleanly.",
    metric: "80+ states",
    detail: "Interface systems that keep premium detail intact as the product grows.",
    tags: ["Components", "Tokens", "Interaction rules"],
    visual: "layers",
  },
];

const projects = [
  {
    number: "01",
    title: "Nova Grid",
    category: "AI Infrastructure",
    description: "A technical product site shaped around velocity, clarity, and trust.",
    variant: "grid",
  },
  {
    number: "02",
    title: "Solace Audio",
    category: "Spatial Sound",
    description: "A cinematic launch page for an immersive audio platform.",
    variant: "audio",
  },
  {
    number: "03",
    title: "Vector House",
    category: "Creative Tools",
    description: "A motion-first interface for a new generation of design software.",
    variant: "vector",
  },
] as const;

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "We define the emotional direction, user intent, and visual references.",
    deliverables: ["Narrative map", "Reference direction", "Experience principles"],
  },
  {
    number: "02",
    title: "Prototype",
    description:
      "We test motion, scroll behavior, layout rhythm, and interaction density.",
    deliverables: ["Motion studies", "Scroll model", "Interaction prototype"],
  },
  {
    number: "03",
    title: "Build",
    description: "We turn the prototype into a responsive production-ready frontend.",
    deliverables: ["React interface", "Responsive system", "Performance pass"],
  },
  {
    number: "04",
    title: "Refine",
    description:
      "We polish transitions, performance, accessibility, and micro-interactions.",
    deliverables: ["Motion polish", "Accessibility QA", "Launch support"],
  },
];

function App() {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [shouldReduceMotion]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-auralis-black text-auralis-ink antialiased">
      <Navigation />
      <Hero reduceMotion={Boolean(shouldReduceMotion)} />
      <Services reduceMotion={Boolean(shouldReduceMotion)} />
      <SelectedWork reduceMotion={Boolean(shouldReduceMotion)} />
      <Process reduceMotion={Boolean(shouldReduceMotion)} />
      <FinalCTA />
    </main>
  );
}

function Navigation() {
  return (
    <motion.nav
      initial={{ opacity: 0, x: "-50%", y: -20 }}
      animate={{ opacity: 1, x: "-50%", y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-1/2 top-5 z-50 flex w-[calc(100%-40px)] max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/35 px-5 py-3 text-auralis-ink backdrop-blur-xl"
    >
      <a href="#home" className="text-sm font-medium uppercase tracking-[0.22em]">
        Auralis
      </a>
      <div className="hidden items-center gap-8 md:flex">
        {navLinks.map((link) => (
          <a
            href={`#${link.toLowerCase()}`}
            key={link}
            className="text-xs uppercase tracking-[0.16em] text-white/58 transition-colors duration-300 hover:text-auralis-accent"
          >
            {link}
          </a>
        ))}
      </div>
      <motion.a
        href="#contact"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex items-center gap-2 rounded-full bg-auralis-ink px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-black sm:px-5"
      >
        <span className="hidden sm:inline">Start Project</span>
        <span className="sm:hidden">Start</span>
        <ArrowUpRight className="h-4 w-4" />
      </motion.a>
    </motion.nav>
  );
}

function Hero({ reduceMotion }: { reduceMotion: boolean }) {
  const words = ["Designing", "motion-led", "digital", "worlds."];

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-auralis-black"
    >
      <HeroVisual />
      <div className="absolute inset-0 bg-black/55" />
      <div className="hero-line-grid absolute inset-0 opacity-[0.08]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(214,255,114,0.11),transparent_34%),linear-gradient(180deg,rgba(5,5,5,0.05),#050505_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-12 pt-28 md:px-10 md:pt-32">
        <div className="max-w-6xl">
          <h1 className="text-[4rem] font-medium leading-[0.82] tracking-[-0.06em] text-auralis-ink sm:text-[6rem] md:text-[8rem] lg:text-[9.5rem]">
            {words.map((word, index) => (
              <motion.span
                key={word}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 40,
                  filter: reduceMotion ? "blur(0px)" : "blur(12px)",
                }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  delay: reduceMotion ? 0 : index * 0.08 + 0.18,
                  duration: reduceMotion ? 0.2 : 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`mr-[0.14em] inline-block ${
                  word === "motion-led"
                    ? "font-serif italic text-auralis-accent"
                    : ""
                }`}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.62, duration: 0.8 }}
            className="mt-8 max-w-xl text-base leading-7 text-white/65 md:text-lg"
          >
            Interfaces for brands that need to feel alive before they explain
            themselves.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.76, duration: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MotionButton href="#work" variant="light">
              View Work
            </MotionButton>
            <MotionButton href="#process" variant="dark">
              Our Method
            </MotionButton>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 right-6 z-10 hidden items-end gap-3 text-xs uppercase tracking-[0.18em] text-white/70 md:flex">
        <span>Scroll</span>
        <div className="relative h-14 w-px overflow-hidden bg-white/25">
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-auralis-accent motion-safe:animate-scroll-dot" />
        </div>
      </div>
    </section>
  );
}

function Services({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <section
      id="services"
      className="min-h-screen bg-auralis-black py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionReveal reduceMotion={reduceMotion}>
          <p className="text-sm uppercase tracking-[0.2em] text-auralis-accent">
            // Services
          </p>
          <h2 className="mt-5 max-w-4xl text-5xl font-medium leading-[0.92] tracking-[-0.045em] md:text-7xl">
            Systems for brands that move.
          </h2>
        </SectionReveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-12% 0px" }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
            },
          }}
          className="mt-16 grid gap-5 md:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: reduceMotion ? 0 : 40,
                    scale: reduceMotion ? 1 : 0.96,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="group relative flex min-h-[460px] overflow-hidden rounded-[28px] border border-white/10 bg-auralis-panel p-7 transition-colors duration-500 hover:border-auralis-accent/50"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_10%,rgba(214,255,114,0.08),transparent_34%),linear-gradient(180deg,rgba(244,241,232,0.035),transparent_42%)] opacity-80" />
                <div className="relative z-10 flex h-full w-full flex-col">
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-auralis-accent"
                      strokeWidth={1.5}
                    />
                    <span className="text-xs uppercase tracking-[0.18em] text-white/38">
                      {service.metric}
                    </span>
                  </div>

                  <ServiceVisual variant={service.visual} />

                  <div className="mt-auto">
                    <h3 className="text-2xl font-medium tracking-[-0.03em]">
                      {service.title}
                    </h3>
                    <p className="mt-4 max-w-sm text-base leading-7 text-auralis-muted">
                      {service.text}
                    </p>
                    <p className="mt-4 text-sm leading-6 text-white/45">
                      {service.detail}
                    </p>
                    <div className="mt-6 space-y-2">
                      {service.tags.map((tag) => (
                        <div
                          key={tag}
                          className="flex items-center justify-between border-t border-white/10 pt-2 text-[0.68rem] uppercase tracking-[0.16em] text-white/45"
                        >
                          <span>{tag}</span>
                          <span className="h-1.5 w-1.5 rounded-full bg-auralis-accent/80" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function SelectedWork({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <section
      id="work"
      className="min-h-screen rounded-t-[48px] bg-auralis-ink py-28 text-black md:rounded-t-[72px] md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionReveal reduceMotion={reduceMotion}>
          <p className="text-sm uppercase tracking-[0.2em] text-black/55">
            Selected Work
          </p>
          <h2 className="mt-5 max-w-4xl text-5xl font-medium leading-[0.94] tracking-[-0.045em] md:text-7xl">
            Three projects. Three different rhythms.
          </h2>
        </SectionReveal>

        <div className="mt-12">
          {projects.map((project) => (
            <ProjectRow
              key={project.title}
              project={project}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({
  project,
  reduceMotion,
}: {
  project: (typeof projects)[number];
  reduceMotion: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-54, 54]);

  return (
    <article
      ref={ref}
      className="grid min-h-[68vh] gap-10 border-t border-black/15 py-12 md:grid-cols-[0.8fr_1.2fr] md:items-center md:py-0"
    >
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20% 0px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-sm uppercase tracking-[0.22em] text-black/45">
          {project.number} / {project.category}
        </p>
        <h3 className="mt-7 text-5xl font-medium leading-none tracking-[-0.05em] md:text-7xl">
          {project.title}
        </h3>
        <p className="mt-6 max-w-md text-lg leading-8 text-black/62">
          {project.description}
        </p>
      </motion.div>

      <div className="overflow-hidden rounded-[32px] bg-black/10 aspect-[16/10]">
        <motion.div
          style={{ y: reduceMotion ? 0 : y }}
          className="h-[calc(100%+108px)] -translate-y-[54px] will-change-transform"
        >
          <ProjectVisual variant={project.variant} />
        </motion.div>
      </div>
    </article>
  );
}

function Process({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <section
      id="process"
      className="min-h-[150vh] bg-auralis-black py-28 text-auralis-ink md:py-36"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-[0.72fr_1.28fr] md:px-10">
        <div className="self-start md:sticky md:top-28">
          <SectionReveal reduceMotion={reduceMotion}>
            <p className="text-sm uppercase tracking-[0.2em] text-auralis-accent">
              Process
            </p>
            <h2 className="mt-5 max-w-xl text-5xl font-medium leading-[0.94] tracking-[-0.045em] md:text-7xl">
              A precise path from idea to motion.
            </h2>
          </SectionReveal>
        </div>

        <div className="mx-auto w-full max-w-5xl space-y-6 md:space-y-[8vh]">
          {processSteps.map((step, index) => (
            <ProcessCard
              key={step.title}
              step={step}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessCard({
  step,
  index,
  reduceMotion,
}: {
  step: (typeof processSteps)[number];
  index: number;
  reduceMotion: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 55%", "end 25%"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.955 - index * 0.004]);

  return (
    <motion.article
      ref={ref}
      style={{ scale: reduceMotion ? 1 : scale, willChange: "transform" }}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[36px] border border-white/10 bg-auralis-panel p-8 md:sticky md:top-32 md:min-h-[420px] md:p-10"
    >
      <div className="flex items-start justify-between gap-6">
        <span className="font-serif text-6xl italic leading-none text-auralis-accent md:text-8xl">
          {step.number}
        </span>
        <span className="mt-5 h-px flex-1 bg-auralis-accent" />
      </div>
      <div className="mt-16 grid gap-8 md:grid-cols-[1fr_0.9fr] md:items-end">
        <div>
          <h3 className="text-4xl font-medium tracking-[-0.04em] md:text-6xl">
            {step.title}
          </h3>
          <p className="mt-6 max-w-xl text-lg leading-8 text-auralis-muted">
            {step.description}
          </p>
        </div>
        <ul className="space-y-3 text-sm uppercase tracking-[0.15em] text-white/55">
          {step.deliverables.map((item) => (
            <li
              key={item}
              className="border-t border-white/10 pt-3 first:border-t-0 first:pt-0"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-auralis-black px-6"
    >
      <div className="cta-grid absolute inset-0 opacity-[0.1]" />
      <div className="cta-mask absolute inset-[-8%] opacity-30 motion-safe:animate-mask-drift" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-5xl text-center"
      >
        <h2 className="text-5xl font-medium leading-[0.9] tracking-[-0.045em] md:text-7xl lg:text-8xl">
          Make the interface{" "}
          <span className="font-serif italic text-auralis-accent">impossible</span>{" "}
          to ignore.
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-base leading-7 text-auralis-muted md:text-lg">
          Bring us a product, a launch, or a half-formed idea. We&apos;ll turn it
          into a digital experience with rhythm, depth, and intent.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <MotionButton href="mailto:start@auralis.studio" variant="light">
            Start Project
          </MotionButton>
          <MotionButton href="mailto:brief@auralis.studio" variant="dark">
            Send Brief
          </MotionButton>
        </div>
      </motion.div>

      <footer className="absolute bottom-6 left-1/2 z-10 flex w-[calc(100%-48px)] max-w-7xl -translate-x-1/2 flex-col gap-3 text-xs uppercase tracking-[0.16em] text-white/45 sm:flex-row sm:justify-between">
        <span>Auralis © 2026</span>
        <span>Motion / Interface / Systems</span>
      </footer>
    </section>
  );
}

function SectionReveal({
  children,
  reduceMotion,
}: {
  children: ReactNode;
  reduceMotion: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: reduceMotion ? 0 : 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function MotionButton({
  href,
  variant,
  children,
}: {
  href: string;
  variant: "light" | "dark";
  children: ReactNode;
}) {
  const classes =
    variant === "light"
      ? "bg-auralis-ink text-black border-auralis-ink"
      : "bg-white/[0.03] text-auralis-ink border-white/15";

  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.13em] backdrop-blur-xl ${classes}`}
    >
      {children}
      <ArrowUpRight className="h-4 w-4" />
    </motion.a>
  );
}

function HeroVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(115deg,#050505_0%,#10110d_42%,#242819_70%,#050505_100%)]" />
      <div className="absolute left-[-12%] top-[12%] h-[74vh] w-[130vw] rotate-[-12deg] bg-[repeating-linear-gradient(90deg,rgba(244,241,232,0.18)_0_1px,transparent_1px_62px)] opacity-35" />
      <div className="absolute right-[-8%] top-[-10%] h-[62vh] w-[62vh] rounded-full border border-auralis-accent/25" />
      <div className="absolute bottom-[-18%] right-[7%] h-[56vh] w-[78vw] rotate-[-8deg] rounded-[4rem] border border-white/10 bg-[linear-gradient(135deg,rgba(244,241,232,0.1),rgba(214,255,114,0.16)_42%,rgba(5,5,5,0)_74%)] shadow-[0_0_120px_rgba(214,255,114,0.14)]" />
      <div className="absolute bottom-[20%] right-[12%] h-px w-[48vw] rotate-[-24deg] bg-auralis-accent/50" />
      <div className="absolute bottom-[34%] right-[2%] h-px w-[42vw] rotate-[-24deg] bg-white/18" />
      <div className="absolute left-[12%] top-[18%] h-28 w-28 border border-white/12 bg-black/10 backdrop-blur-sm" />
    </div>
  );
}

function ServiceVisual({ variant }: { variant: string }) {
  if (variant === "frames") {
    return (
      <div
        className="relative my-8 h-32 overflow-hidden rounded-[22px] border border-white/10 bg-black/20"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(244,241,232,0.06),transparent_46%),radial-gradient(circle_at_68%_42%,rgba(214,255,114,0.18),transparent_24%)]" />
        <div className="absolute left-5 top-5 flex gap-3">
          {[0, 1, 2].map((item) => (
            <span
              key={item}
              className="h-16 w-12 rounded-xl border border-white/15 bg-white/[0.035]"
              style={{ transform: `translateY(${item * 12}px)` }}
            />
          ))}
        </div>
        <div className="absolute bottom-5 left-5 right-5 grid grid-cols-5 gap-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <span
              key={index}
              className="h-1 rounded-full bg-auralis-accent/75"
              style={{ opacity: 0.28 + index * 0.13 }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (variant === "layers") {
    return (
      <div
        className="relative my-8 h-32 overflow-hidden rounded-[22px] border border-white/10 bg-black/20"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(244,241,232,0.07)_0_1px,transparent_1px_32px),repeating-linear-gradient(0deg,rgba(244,241,232,0.05)_0_1px,transparent_1px_32px)]" />
        <div className="absolute left-[18%] top-8 h-16 w-[52%] rounded-2xl border border-white/15 bg-white/[0.035]" />
        <div className="absolute left-[28%] top-5 h-16 w-[52%] rounded-2xl border border-auralis-accent/45 bg-auralis-accent/[0.08]" />
        <div className="absolute bottom-5 left-5 flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-white/35">
          <span className="h-1.5 w-1.5 rounded-full bg-auralis-accent" />
          Tokens / Components / States
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative my-8 h-32 overflow-hidden rounded-[22px] border border-white/10 bg-black/20"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_58%,rgba(214,255,114,0.18),transparent_22%),linear-gradient(135deg,rgba(244,241,232,0.06),transparent_48%)]" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 320 140"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M22 98 C82 28 126 116 176 54 S258 46 296 20"
          stroke="#D6FF72"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M22 98 C82 28 126 116 176 54 S258 46 296 20"
          stroke="#F4F1E8"
          strokeOpacity="0.12"
          strokeWidth="18"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute bottom-5 left-5 right-5 flex justify-between text-[0.62rem] uppercase tracking-[0.2em] text-white/35">
        <span>Intent</span>
        <span>Motion</span>
        <span>Conversion</span>
      </div>
    </div>
  );
}

function ProjectVisual({ variant }: { variant: (typeof projects)[number]["variant"] }) {
  if (variant === "audio") {
    return (
      <div className="project-visual relative h-full w-full bg-[#101010]">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(5,5,5,0.1),rgba(244,241,232,0.16)),radial-gradient(circle_at_62%_45%,rgba(214,255,114,0.34),transparent_18%)]" />
        <div className="absolute left-[10%] top-[13%] h-[64%] w-[80%] rounded-full border border-[#F4F1E8]/25" />
        <div className="absolute left-[20%] top-[23%] h-[44%] w-[60%] rounded-full border border-[#D6FF72]/40" />
        <div className="absolute left-[30%] top-[33%] h-[24%] w-[40%] rounded-full border border-[#F4F1E8]/30" />
        <div className="absolute left-[12%] right-[12%] top-[45%] h-px bg-[#D6FF72]/70" />
        <div className="absolute bottom-[32%] left-[12%] text-xs uppercase tracking-[0.3em] text-[#F4F1E8]/60">
          Solace / Field 02
        </div>
      </div>
    );
  }

  if (variant === "vector") {
    return (
      <div className="project-visual relative h-full w-full bg-[#E7E2D5]">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.08),transparent_48%),repeating-linear-gradient(0deg,rgba(0,0,0,0.08)_0_1px,transparent_1px_42px),repeating-linear-gradient(90deg,rgba(0,0,0,0.08)_0_1px,transparent_1px_42px)]" />
        <div className="absolute left-[12%] top-[11%] h-[54%] w-[38%] rounded-[28px] border border-black/20 bg-black/[0.08]" />
        <div className="absolute right-[12%] top-[19%] h-[46%] w-[34%] rounded-full border border-black/25" />
        <div className="absolute left-[36%] top-[25%] h-[36%] w-[32%] rotate-12 border border-black/25 bg-[#D6FF72]/70" />
        <div className="absolute bottom-[32%] left-[12%] text-xs uppercase tracking-[0.3em] text-black/50">
          Vector / Tool Surface
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual relative h-full w-full bg-[#090909]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(214,255,114,0.28),transparent_24%),repeating-linear-gradient(90deg,rgba(244,241,232,0.12)_0_1px,transparent_1px_54px),repeating-linear-gradient(0deg,rgba(244,241,232,0.09)_0_1px,transparent_1px_54px)]" />
      <div className="absolute left-[12%] top-[12%] grid h-[58%] w-[76%] grid-cols-5 gap-3">
        {Array.from({ length: 15 }).map((_, index) => (
          <span
            key={index}
            className="border border-[#F4F1E8]/18 bg-[#F4F1E8]/[0.035]"
            style={{ opacity: 0.32 + (index % 5) * 0.11 }}
          />
        ))}
      </div>
      <div className="absolute left-[12%] right-[12%] top-[12%] h-px bg-[#D6FF72]" />
      <div className="absolute bottom-[32%] left-[12%] text-xs uppercase tracking-[0.3em] text-[#F4F1E8]/60">
        Nova / Signal Grid
      </div>
    </div>
  );
}

export default App;
