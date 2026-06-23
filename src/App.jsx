import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Blocks,
  Briefcase,
  Code2,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  Trophy,
  X,
} from "lucide-react";

const navItems = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Achievements",
  "Contact",
];

const skillGroups = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      { name: "HTML", level: 92 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "React", level: 86 },
    ],
  },
  {
    title: "Backend",
    icon: Briefcase,
    skills: [
      { name: "Node.js", level: 84 },
      { name: "Express.js", level: 83 },
      { name: "Python", level: 87 },
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: [
      { name: "MongoDB", level: 82 },
      { name: "MySQL", level: 85 },
    ],
  },
  {
    title: "Tools & Interests",
    icon: Blocks,
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "REST APIs", level: 87 },
      { name: "Postman", level: 84 },
      { name: "AI/ML", level: 79 },
      { name: "Blockchain", level: 76 },
      { name: "Full Stack Development", level: 91 },
    ],
  },
];

const projectFilters = ["All", "Web", "AI", "Blockchain"];

const projects = [
  {
    title: "Vehicle Detection Using OpenCV",
    category: "AI",
    description: "A computer vision project for detecting and tracking vehicles from road footage in real time.",
    features: ["Vehicle detection", "Frame-by-frame tracking", "Traffic monitoring insights"],
    stack: ["Python", "OpenCV", "Computer Vision"],
    image: "/project-vehicle-detection.png",
  },
  {
    title: "Gold Rate Prediction Using ARIMA",
    category: "AI",
    description: "A time-series forecasting model built to analyze historical gold prices and predict future trends.",
    features: ["Historical data analysis", "ARIMA forecasting", "Trend visualization"],
    stack: ["Python", "Pandas", "ARIMA"],
    image: "/project-gold-rate-arima.png",
  },
  {
    title: "Intrusion Detection Using Machine Learning",
    category: "AI",
    description: "A security-focused ML system designed to identify suspicious network activity and classify threats.",
    features: ["Threat classification", "Anomaly detection", "Model evaluation"],
    stack: ["Python", "Scikit-learn", "Machine Learning"],
    image: "/project-intrusion-detection.png",
  },
  {
    title: "E-commerce Platform",
    category: "Web",
    description: "A full-stack online shopping application with product browsing, cart flow, and admin-side management.",
    features: ["Product catalog", "Cart and checkout", "Admin dashboard"],
    stack: ["React", "Node.js", "MongoDB"],
    image: "/project-ecommerce.png",
  },
  {
    title: "Showzy Ticket Booking",
    category: "Web",
    description: "A movie ticket booking platform focused on easy seat reservation, booking flow, and ticket access.",
    features: ["Seat selection", "Booking workflow", "Ticket generation"],
    stack: ["React", "Express.js", "MongoDB"],
    image: "/project-showzy.png",
  },
  {
    title: "Transparent Charity Application Using Blockchain",
    category: "Blockchain",
    description: "A blockchain-powered donation platform that improves trust by making fund flow transparent and verifiable.",
    features: ["Donation tracking", "Smart contract flow", "Transparency ledger"],
    stack: ["Blockchain", "Solidity", "Web3"],
    image: "/project-blockchain-charity.png",
  },
];

const experience = [
  "CEO at IES IEDC",
  "Vice Secretary at CESA",
  "Full Stack Python Internship at INMAKES",
  "MERN Stack Training at Ziuke InfoTech",
];

const achievements = [
  {
    title: "Department Topper",
    desc: "Graduated BTech Computer Science Engineering with top honours for academic excellence.",
  },
  {
    title: "Conference Paper Presenter",
    desc: "Published & presented blockchain research on transparent donation systems in the IRJMETS journal.",
    links: [
      { name: "Research Paper", url: "/irjmets-blockchain-charity-paper.pdf" },
      { name: "Certificate", url: "/irjmets-blockchain-charity-certificate.pdf" },
    ],
  },
  {
    title: "Multiple Full Stack Projects",
    desc: "Shipped functional products using MERN, Python, OpenCV, and Blockchain technologies.",
  },
  {
    title: "Tech Community Leader",
    desc: "Served as CEO at IES IEDC and Vice Secretary at CESA leading college tech initiatives.",
  },
];

const education = [
  {
    year: "Present",
    title: "MTech in Computer Science",
    detail: "Advancing deeper into systems, intelligent applications, and product-minded engineering.",
  },
  {
    year: "BTech",
    title: "Computer Science Engineering",
    detail: "Graduated as department topper with a strong foundation in software development and leadership.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

const getAssetUrl = (path) => {
  if (!path) return "";
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  return `${import.meta.env.BASE_URL}${cleanPath}`;
};

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-accent dark:text-cyan">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold text-slate-950 dark:text-white md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
        {text}
      </p>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [typedText, setTypedText] = useState("");
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  const typingWords = useMemo(
    () => ["Full Stack Developer", "MTech CSE Student", "AI & Blockchain Enthusiast"],
    [],
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const interval = window.setInterval(() => {
      const currentWord = typingWords[wordIndex];
      if (!deleting) {
        charIndex += 1;
        setTypedText(currentWord.slice(0, charIndex));
        if (charIndex === currentWord.length) {
          deleting = true;
        }
      } else {
        charIndex -= 1;
        setTypedText(currentWord.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % typingWords.length;
        }
      }
    }, 110);

    return () => window.clearInterval(interval);
  }, [typingWords]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const scrollHeight = document.body.scrollHeight - window.innerHeight;
      setProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const themeIcon =
    theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />;

  return (
    <div className="min-h-screen bg-[#edf2ff] font-body text-slate-900 transition-colors duration-500 dark:bg-ink dark:text-white">
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#07101f]">
          <motion.div
            className="flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="h-3 w-3 animate-pulse rounded-full bg-cyan" />
            <p className="font-display text-sm uppercase tracking-[0.35em] text-white/80">
              Loading Portfolio
            </p>
          </motion.div>
        </div>
      )}

      <div
        className="fixed left-0 top-0 z-50 h-1 bg-gradient-to-r from-accent to-cyan transition-all"
        style={{ width: `${progress}%` }}
      />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[10%] top-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-20 right-[8%] h-80 w-80 rounded-full bg-cyan/20 blur-3xl" />
        <div className="absolute inset-0 bg-noise" />
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/65 backdrop-blur-xl dark:border-white/10 dark:bg-[#081122]/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="font-display text-xl font-bold tracking-wide">
            Fathima Dilsha
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-slate-700 transition hover:text-accent dark:text-slate-200"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full border border-slate-300/70 bg-white/70 p-3 text-slate-900 shadow-soft transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5 dark:text-white"
              aria-label="Toggle theme"
            >
              {themeIcon}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="rounded-full border border-slate-300/70 bg-white/70 p-3 md:hidden dark:border-white/10 dark:bg-white/5"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-200/60 px-6 py-4 md:hidden dark:border-white/10">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        <section id="home" className="mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent dark:border-cyan/20 dark:bg-cyan/10 dark:text-cyan">
              Kerala, India
            </span>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-tight text-slate-950 dark:text-white md:text-7xl">
              Designing reliable web experiences with modern engineering.
            </h1>
            <p className="mt-6 text-xl font-semibold text-slate-700 dark:text-slate-200">
              Fathima Dilsha
            </p>
            <div className="mt-3 h-8 text-lg text-slate-600 dark:text-slate-300 md:text-2xl">
              {typedText}
              <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-accent dark:bg-cyan" />
            </div>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Passionate software developer focused on building impactful digital solutions
              using full-stack development, artificial intelligence, and blockchain
              technologies.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#projects" className="primary-btn">
                View Projects
              </a>
              <a href={getAssetUrl("/Fathima-Dilsha-Resume.pdf")}
                download="Fathima-Dilsha-Resume.pdf"
                className="secondary-btn">
                Download Resume
              </a>
              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/60 p-8 shadow-soft backdrop-blur-2xl dark:bg-white/8">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-cyan/15" />
              <div className="relative">
                <div className="mx-auto h-72 w-72 overflow-hidden rounded-full border border-white/20 bg-gradient-to-br from-accent via-slate-900 to-cyan p-2 shadow-soft">
                  <img
                    src={getAssetUrl("/dilsha-image.png")}
                    alt="Fathima Dilsha"
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    ["Focus", "Full Stack + AI"],
                    ["Current", "MTech CSE"],
                    ["Strength", "Leadership"],
                    ["Approach", "Build with purpose"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-slate-200/60 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5"
                    >
                      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
                      <p className="mt-2 font-semibold text-slate-900 dark:text-white">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-20">
          <SectionTitle
            eyebrow="About Me"
            title="Ambitious builder with a strong academic and leadership track."
            text="I blend engineering discipline, product thinking, and curiosity across AI, blockchain, and full stack systems to create meaningful digital experiences."
          />
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-6">
              {[
                "MTech student in Computer Science with a project-building mindset.",
                "Department topper in BTech Computer Science with a record of consistent excellence.",
                "Passionate about software development, AI, blockchain, and practical problem-solving.",
                "Strong leadership and communication skills shaped through community roles and teamwork.",
              ].map((point) => (
                <motion.div
                  key={point}
                  whileHover={{ y: -4 }}
                  className="rounded-3xl border border-slate-200/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
                >
                  <p className="text-lg leading-8 text-slate-700 dark:text-slate-300">{point}</p>
                </motion.div>
              ))}
            </div>

            <div className="rounded-[2rem] border border-slate-200/70 bg-white/70 p-8 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
              <div className="mb-8 flex items-center gap-3">
                <GraduationCap className="h-6 w-6 text-accent dark:text-cyan" />
                <h3 className="font-display text-2xl font-bold">Education Timeline</h3>
              </div>
              <div className="space-y-8">
                {education.map((item, index) => (
                  <div key={item.title} className="relative pl-8">
                    {index !== education.length - 1 && (
                      <span className="absolute left-3 top-8 h-full w-px bg-gradient-to-b from-accent to-cyan" />
                    )}
                    <span className="absolute left-0 top-1 h-6 w-6 rounded-full border-4 border-white bg-accent dark:border-ink dark:bg-cyan" />
                    <p className="text-sm uppercase tracking-[0.25em] text-slate-500">{item.year}</p>
                    <h4 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-7xl px-6 py-20">
          <SectionTitle
            eyebrow="Skills"
            title="A flexible stack built for shipping modern products."
            text="From frontend polish to backend workflows and data layers, these are the tools and focus areas I bring into product development."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <motion.div
                  key={group.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="rounded-[2rem] border border-slate-200/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
                >
                  <div className="mb-6 flex items-center gap-3">
                    <div className="rounded-2xl bg-slate-900 p-3 text-white dark:bg-white dark:text-slate-900">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-2xl font-bold">{group.title}</h3>
                  </div>
                  <div className="space-y-4">
                    {group.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span className="font-semibold text-slate-700 dark:text-slate-200">
                            {skill.name}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400">{skill.level}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200 dark:bg-white/10">
                          <motion.div
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="h-2 rounded-full bg-gradient-to-r from-accent to-cyan"
                            style={{ width: 0 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-6 py-20">
          <SectionTitle
            eyebrow="Projects"
            title="Selected work across web, intelligent systems, and blockchain."
            text="These projects reflect both technical range and a preference for useful, experience-driven product decisions."
          />
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {projectFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                  activeFilter === filter
                    ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                    : "border border-slate-300/70 bg-white/70 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group rounded-[2rem] border border-slate-200/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
              >
                <div className="relative mb-6 flex h-48 items-end overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-accent/80 via-slate-900 to-cyan/80">
                  {project.image && (
                    <img
                      src={getAssetUrl(project.image)}
                      alt={project.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-slate-950/10 to-transparent" />
                  <span className="relative z-10 m-5 rounded-full border border-white/20 bg-slate-900/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-white/90 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold">{project.title}</h3>
                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <ArrowRight className="h-4 w-4 text-accent dark:text-cyan" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-7xl px-6 py-20">
          <SectionTitle
            eyebrow="Experience"
            title="Leadership, training, and community roles that shaped how I build."
            text="Beyond code, these experiences strengthened ownership, communication, and the ability to help ideas turn into shipped work."
          />
          <div className="rounded-[2rem] border border-slate-200/70 bg-white/70 p-8 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <div className="grid gap-8 md:grid-cols-2">
              {experience.map((item, index) => (
                <div key={item} className="relative pl-8">
                  {index < experience.length - 1 && (
                    <span className="absolute left-3 top-8 h-full w-px bg-gradient-to-b from-accent to-cyan md:hidden" />
                  )}
                  <span className="absolute left-0 top-1 h-6 w-6 rounded-full border-4 border-white bg-accent dark:border-ink dark:bg-cyan" />
                  <p className="text-lg font-semibold leading-8 text-slate-700 dark:text-slate-200">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="achievements" className="mx-auto max-w-7xl px-6 py-20">
          <SectionTitle
            eyebrow="Achievements"
            title="Highlights from academics, leadership, and execution."
            text="A snapshot of the outcomes and milestones that best represent my growth so far."
          />
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Left Column: Achievement Cards */}
            <div className="grid gap-6 sm:grid-cols-2">
              {achievements.map((item, index) => (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -5 }}
                  className="rounded-[2rem] border border-slate-200/70 bg-white/70 p-6 text-center shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/5 flex flex-col justify-between items-center min-h-[17rem]"
                >
                  <div className="flex flex-col items-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-cyan text-white">
                      {index % 2 === 0 ? <Trophy className="h-6 w-6" /> : <Award className="h-6 w-6" />}
                    </div>
                    <p className="mt-4 font-display text-2xl font-bold leading-none">
                      {index === 0 ? "01" : index === 1 ? "02" : index === 2 ? "03" : "04"}
                    </p>
                    <h4 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-350 leading-relaxed max-w-[240px]">
                      {item.desc}
                    </p>
                  </div>
                  {item.links && (
                    <div className="mt-4 flex gap-2 flex-wrap justify-center">
                      {item.links.map((link) => (
                        <a
                          key={link.name}
                          href={getAssetUrl(link.url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-300 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 text-xs font-semibold transition duration-300"
                        >
                          <ExternalLink className="h-3 w-3" />
                          {link.name}
                        </a>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Right Column: Department Topper Media Showcase */}
            <div className="rounded-[2rem] border border-slate-200/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Award className="h-6 w-6 text-accent dark:text-cyan" />
                  <h3 className="font-display text-2xl font-bold">Department Topper Highlights</h3>
                </div>
                <p className="text-sm leading-6 text-slate-600 dark:text-slate-300 mb-6">
                  Moments from the graduation ceremony, celebrating academic success and graduation from BTech Computer Science & Engineering as the Department Topper. Click on any photo to expand.
                </p>
              </div>

              {/* Photo Showcase Grid */}
              <div className="grid grid-cols-2 gap-4 flex-1">
                <div 
                  className="relative overflow-hidden rounded-2xl col-span-2 h-44 group cursor-pointer"
                  onClick={() => setSelectedImage({ src: getAssetUrl("/topper-award.jpg"), alt: "Receiving the Topper Certificate & Medal on Stage" })}
                >
                  <img 
                    src={getAssetUrl("/topper-award.jpg")} 
                    alt="Receiving Department Topper Award" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-4">
                    <p className="text-white text-xs font-semibold">Receiving the Topper Certificate & Medal</p>
                  </div>
                </div>
                
                <div 
                  className="relative overflow-hidden rounded-2xl h-32 group cursor-pointer"
                  onClick={() => setSelectedImage({ src: getAssetUrl("/topper-red-carpet.jpg"), alt: "Graduation Regalia Portrait" })}
                >
                  <img 
                    src={getAssetUrl("/topper-red-carpet.jpg")} 
                    alt="Graduation portrait on red carpet" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-3">
                    <p className="text-white text-[10px] font-semibold">Graduation Regalia</p>
                  </div>
                </div>

                <div 
                  className="relative overflow-hidden rounded-2xl h-32 group cursor-pointer"
                  onClick={() => setSelectedImage({ src: getAssetUrl("/topper-mother.jpg"), alt: "Celebrating with Family" })}
                >
                  <img 
                    src={getAssetUrl("/topper-mother.jpg")} 
                    alt="With family/mother" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-3">
                    <p className="text-white text-[10px] font-semibold">Celebrating with Family</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
          <SectionTitle
            eyebrow="Contact"
            title="Let’s build something meaningful together."
            text="I’m open to internships, collaborations, and conversations around full stack development, AI, and blockchain products."
          />
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[2rem] border border-slate-200/70 bg-white/70 p-8 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
              <div className="space-y-5">
                <a href="mailto:dilmoidi@gmail.com" className="contact-item">
                  <Mail className="h-5 w-5" />
                  dilmoidi@gmail.com
                </a>
                <a href="https://github.com/DilMoidi" className="contact-item">
                  <Github className="h-5 w-5" />
                  github.com/DilMoidi
                </a>
                <a href="https://www.linkedin.com/in/fathima-dilsha-t-75a2703a4" className="contact-item">
                  <Linkedin className="h-5 w-5" />
                  linkedin.com/in/fathima-dilsha-t-75a2703a4
                </a>
              </div>
            </div>

            <form
              className="rounded-[2rem] border border-slate-200/70 bg-white/70 p-8 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <input className="input-field" type="text" placeholder="Your name" />
                <input className="input-field" type="email" placeholder="Your email" />
              </div>
              <input className="input-field mt-5" type="text" placeholder="Subject" />
              <textarea
                className="input-field mt-5 min-h-36 resize-none"
                placeholder="Tell me about your idea"
              />
              <button type="submit" className="primary-btn mt-6">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-md p-4 cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            type="button"
            className="absolute top-6 right-6 text-white/70 hover:text-white p-3 bg-white/10 hover:bg-white/20 rounded-full transition duration-300"
            onClick={() => setSelectedImage(null)}
            aria-label="Close modal"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative max-h-[85vh] max-w-[90vw] overflow-hidden rounded-2xl shadow-2xl">
            <motion.img 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              src={selectedImage.src} 
              alt={selectedImage.alt}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          {selectedImage.alt && (
            <p className="mt-4 text-white/90 font-display text-sm bg-white/10 border border-white/10 px-5 py-2.5 rounded-full backdrop-blur-md shadow-lg">
              {selectedImage.alt}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
