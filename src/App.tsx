import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Menu,
  Play,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import Lenis from "lenis";
import {
  education,
  experience,
  leadership,
  profile,
  projects,
  seasons,
  skillCategories,
} from "./data/portfolio";

const navItems = [
  ["HOME", "home"],
  ["ABOUT", "about"],
  ["JOURNEY", "journey"],
  ["PROJECTS", "projects"],
  ["SKILLS", "skills"],
  ["EXPERIENCE", "experience"],
  ["LEADERSHIP", "leadership"],
  ["CONTACT", "contact"],
];

const heroRoles = [
  "Java Full-Stack Developer",
  "React.js Developer",
  "Frontend Developer",
  "Software Engineer",
];
const currentYear = new Date().getFullYear();

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Opening({ onClose }: { onClose: () => void }) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const timer = window.setTimeout(onClose, reduced ? 300 : 4600);
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter") onClose();
    };
    window.addEventListener("keydown", key);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", key);
    };
  }, [onClose, reduced]);

  return (
    <motion.div
      className="opening"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <button className="skip-intro" onClick={onClose}>
        SKIP INTRO <X size={14} />
      </button>
      <motion.div
        className="opening-light"
        animate={
          reduced ? {} : { opacity: [0.25, 0.65, 0.25], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.p
        className="opening-kicker"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        AN ISHAN ORIGINAL
      </motion.p>
      <div className="opening-name" aria-label="Ishan Gupta">
        {"ISHAN GUPTA".split("").map((letter, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.7 + i * 0.07, duration: 0.5 }}
          >
            {letter === " " ? "\u00a0" : letter}
          </motion.span>
        ))}
      </div>
      <motion.p
        className="opening-role"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.1 }}
      >
        THE DEVELOPER
      </motion.p>
      <motion.div
        className="opening-portrait"
        initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
        animate={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
        transition={{ delay: 2.65, duration: 1 }}
      >
        <div className="opening-portrait-fallback">IG</div>
        <img
          src={profile.photo}
          alt="Ishan Gupta"
          loading="eager"
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </motion.div>
      <motion.div
        className="opening-enter"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.55 }}
      >
        <p>JAVA FULL-STACK DEVELOPER</p>
        <button onClick={onClose} className="enter-button">
          <Play size={16} fill="currentColor" /> ENTER PORTFOLIO
        </button>
      </motion.div>
    </motion.div>
  );
}

function Navbar({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    fn();
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <button
        className="brand"
        onClick={() => scrollTo("home")}
        aria-label="Go to home"
      >
        <strong>IG</strong>
        <span>ISHAN GUPTA</span>
      </button>
      <nav className="nav-desktop" aria-label="Primary navigation">
        {navItems.map(([label, id]) => (
          <button
            key={id}
            className={active === id ? "active" : ""}
            onClick={() => scrollTo(id)}
          >
            {label}
          </button>
        ))}
      </nav>
      <a className="nav-resume" href={profile.resume} download>
        RESUME
      </a>
      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="nav-mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            {navItems.map(([label, id]) => (
              <button
                key={id}
                onClick={() => {
                  scrollTo(id);
                  setOpen(false);
                }}
              >
                {label}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65 }}
    >
      {children}
    </motion.div>
  );
}

function Hero() {
  const [role, setRole] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setRole((v) => (v + 1) % heroRoles.length),
      2200,
    );
    return () => clearInterval(timer);
  }, []);
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="eyebrow">HELLO, I'M ISHAN</p>
          <p className="series-tag">{profile.brand}</p>
          <h1>
            BUILDING
            <br />
            DIGITAL
            <br />
            <span>EXPERIENCES.</span>
          </h1>
          <div className="role-wrap">
            <AnimatePresence mode="wait">
              <motion.p
                key={role}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
              >
                {heroRoles[role]}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className="hero-summary">
            Java Full-Stack Developer passionate about building modern,
            responsive and user-focused digital experiences.
          </p>
          <div className="hero-actions">
            <button
              className="button primary"
              onClick={() => scrollTo("projects")}
            >
              EXPLORE MY WORK <ArrowRight size={17} />
            </button>
            <a className="button ghost" href={profile.resume} download>
              DOWNLOAD RESUME <Download size={16} />
            </a>
          </div>
          <div className="social-row">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <ExternalLink />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <ExternalLink />
            </a>
          </div>
        </motion.div>
        <motion.div
          className="hero-portrait"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
        >
          <div className="tech-stack-row" aria-label="Technology stack">
            <span>JAVA</span>
            <span>REACT.JS</span>
            <span>SPRING BOOT</span>
            <span>MONGODB</span>
          </div>
          <div className="portrait-frame">
            <div className="portrait-fallback" aria-hidden="true">
              <span>ISHAN GUPTA</span>
            </div>
            <img
              src={profile.photo}
              alt="Ishan Gupta"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
          <div className="portrait-monogram" aria-hidden="true">
            <span>ISHAN </span>
            <span className="portrait-gupta">GUPTA</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContinueExploring() {
  const cards = [
    ["01", "THE INTRODUCTION", "Meet the developer behind the work", "home"],
    ["02", "MY JOURNEY", "From foundations to the next chapter", "journey"],
    ["03", "SELECTED PROJECTS", "Original full-stack productions", "projects"],
    ["04", "DEVELOPER TOOLKIT", "The tools shaping my craft", "skills"],
    ["05", "BEYOND CODE", "Leadership, teamwork and life", "leadership"],
  ];
  return (
    <section className="explore-section">
      <div className="section-inner">
        <Reveal>
          <p className="eyebrow">EPISODE SELECT</p>
          <h2 className="section-title">CONTINUE EXPLORING</h2>
        </Reveal>
        <div className="explore-grid">
          {cards.map((card, i) => (
            <motion.button
              key={card[0]}
              className={`explore-card explore-${i}`}
              whileHover={{ y: -8 }}
              onClick={() => scrollTo(card[3])}
            >
              <span className="explore-number">{card[0]}</span>
              <div className="explore-art">
                <div className="art-line" />
              </div>
              <div className="explore-copy">
                <h3>{card[1]}</h3>
                <p>{card[2]}</p>
                <ArrowRight />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const cards = [
    ["01", "Computer Science & Engineering"],
    ["02", "AI & ML Specialization"],
    ["03", "Java Full-Stack Development"],
    ["04", "Modern Web Development"],
  ];
  return (
    <section id="about" className="section">
      <div className="section-inner">
        <Reveal>
          <p className="eyebrow">THE PILOT</p>
          <h2 className="section-title">THE PERSON BEHIND THE CODE.</h2>
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-copy">
            <p>
              I am Ishan Gupta, an aspiring Software Engineer with a background
              in Computer Science and Engineering, specializing in Artificial
              Intelligence and Machine Learning.
            </p>
            <p>
              My primary interest lies in Java Full-Stack Development and
              building modern web applications. I enjoy working with Java,
              Spring Boot, React.js, JavaScript and MongoDB to develop practical
              digital solutions.
            </p>
            <p>
              Through academic projects, internship experience and leadership
              activities, I have developed a strong interest in problem-solving,
              teamwork and continuous learning.
            </p>
          </Reveal>
          <div className="about-cards">
            {cards.map(([n, t]) => (
              <Reveal key={n} className="about-card">
                <span>{n}</span>
                <h3>{t}</h3>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="interests">
          <span>PERSONAL INTERESTS</span>
          {["Football", "Singing", "Technology", "Learning new skills"].map(
            (v) => (
              <b key={v}>{v}</b>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="section">
      <div className="section-inner">
        <Reveal>
          <p className="eyebrow">MY JOURNEY</p>
          <h2 className="section-title">SEASONS & EPISODES</h2>
        </Reveal>
        <div className="timeline">
          {seasons.map((s) => (
            <Reveal key={s.number} className="timeline-card">
              <div className="episode-number">EP. {s.number}</div>
              <div>
                <p>{s.label}</p>
                <h3>{s.title}</h3>
                <span>{s.text}</span>
              </div>
              <ArrowRight />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection({
  onOpen,
}: {
  onOpen: (p: (typeof projects)[number]) => void;
}) {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-inner">
        <Reveal>
          <p className="eyebrow">ORIGINAL PRODUCTIONS</p>
          <h2 className="section-title">MY ORIGINALS</h2>
          <p className="section-lead">
            A collection of ideas, experiments and digital experiences built through code.
          </p>
        </Reveal>
        <div className="project-rail">
          {projects.map((p, i) => (
            <motion.article
              key={p.id}
              layoutId={`project-card-${p.id}`}
              className={`project-card art-${p.art}`}
              style={{
                "--project-from": p.palette.from,
                "--project-via": p.palette.via,
                "--project-to": p.palette.to,
                "--project-accent": p.palette.accent,
              } as CSSProperties}
              whileHover={{ y: -8 }}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${p.title}`}
              onClick={() => onOpen(p)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onOpen(p);
                }
              }}
            >
              <div className="project-art">
                <span>0{i + 1}</span>
                {p.coverImage ? (
                  <img
                    src={p.coverImage}
                    alt={`${p.title} project cover`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="project-art-ui" aria-hidden="true">
                    <div className="project-art-window">
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                )}
              </div>
              <div className="project-info">
                <div className="project-card-meta">
                  <p>{p.category}</p>
                  <span>{p.year}</span>
                </div>
                <h3>{p.title}</h3>
                <p className="project-logline">{p.logline}</p>
                <div className="tag-row">
                  {p.stack.slice(0, 4).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-card-actions">
                  <button type="button" tabIndex={-1}>
                    VIEW PROJECT <ArrowRight size={16} />
                  </button>
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${p.title} source code on GitHub`}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-inner">
        <Reveal>
          <p className="eyebrow">DEVELOPER TOOLKIT</p>
          <h2 className="section-title">TOOLS OF THE TRADE.</h2>
        </Reveal>
        <div className="skill-grid">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.title} className="skill-card">
              <span>0{i + 1}</span>
              <h3>{cat.title}</h3>
              <div>
                {cat.items.map((item) => (
                  <b key={item}>{item}</b>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-inner">
        <Reveal>
          <p className="eyebrow">PROFESSIONAL EXPERIENCE</p>
          <h2 className="section-title">THE CAREER CHAPTERS.</h2>
        </Reveal>
        <div className="experience-grid">
          <div className="education-column">
            <h3>EDUCATION</h3>
            {education.map((e) => (
              <Reveal key={e.degree} className="education-card">
                <p>{e.duration}</p>
                <h4>{e.degree}</h4>
                <span>
                  {e.field && `${e.field} — `}
                  {e.specialization}
                </span>
                <b>{e.school}</b>
              </Reveal>
            ))}
          </div>
          <div className="work-column">
            {experience.map((e, i) => (
              <Reveal key={e.company} className="work-card">
                <div className="work-head">
                  <span>
                    {e.kind} 0{i + 1}
                  </span>
                  <p>{e.duration}</p>
                </div>
                <h3>{e.company}</h3>
                <h4>{e.role}</h4>
                <ul>
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section id="leadership" className="section">
      <div className="section-inner">
        <Reveal>
          <p className="eyebrow">BEYOND THE CODE</p>
          <h2 className="section-title">BEYOND THE CODE.</h2>
        </Reveal>
        <div className="leadership-grid">
          {leadership.map((l, i) => (
            <Reveal key={l.title} className={`leadership-card lead-${i}`}>
              <span>0{i + 1}</span>
              <p>{l.duration || "ACHIEVEMENT"}</p>
              <h3>{l.title}</h3>
              <h4>{l.role}</h4>
              <p>{l.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="sports-banner">
          <div>
            <p>SPORTS ACHIEVEMENT</p>
            <h3>
              NATIONAL LEVEL
              <br />
              FOOTBALL PLAYER
            </h3>
          </div>
          <span>⚽</span>
        </Reveal>
      </div>
    </section>
  );
}

function ResumeSection({ onView }: { onView: () => void }) {
  return (
    <section id="resume" className="resume-section">
      <div className="resume-ring">
        <span>PDF</span>
      </div>
      <div>
        <Reveal>
          <p className="eyebrow">THE COMPLETE STORY</p>
          <h2>THE COMPLETE STORY</h2>
          <p>
            Explore my professional background, technical skills, academic
            journey and experience.
          </p>
          <div className="resume-actions">
            <button className="button primary" onClick={onView}>
              VIEW RESUME
            </button>
            <a className="button ghost" href={profile.resume} download>
              DOWNLOAD RESUME
            </a>
            <button
              className="button ghost"
              onClick={() => scrollTo("contact")}
            >
              LET'S CONNECT
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText)
        await navigator.clipboard.writeText(profile.email);
      else {
        const input = document.createElement("textarea");
        input.value = profile.email;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        input.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <section id="contact" className="contact-section">
      <div className="section-inner">
        <Reveal>
          <p className="eyebrow">FINAL EPISODE</p>
          <h2 className="contact-title">LET'S BUILD SOMETHING MEANINGFUL.</h2>
          <p className="contact-lead">
            Have an opportunity, an interesting project or an idea worth
            building? Let's connect.
          </p>
        </Reveal>
        <div className="contact-grid">
          <div>
            <span>EMAIL</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button onClick={copy} aria-label="Copy email">
              {copied ? (
                "COPIED"
              ) : (
                <>
                  <Copy size={15} /> COPY EMAIL
                </>
              )}
            </button>
          </div>
          <div>
            <span>PHONE</span>
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          </div>
          <div>
            <span>LOCATION</span>
            <p>{profile.location}</p>
          </div>
          <div>
            <span>SOCIAL</span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ExternalLink size={14} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ExternalLink size={14} />
            </a>
          </div>
        </div>
        <div className="contact-actions">
          <a className="button primary" href={`mailto:${profile.email}`}>
            <Mail size={17} /> EMAIL ME
          </a>
          <a className="button ghost" href={profile.resume} download>
            <Download size={17} /> DOWNLOAD RESUME
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer({ replay }: { replay: () => void }) {
  return (
    <footer>
      <div className="footer-brand">
        <h2>ISHAN GUPTA</h2>
        <p>DESIGNED & DEVELOPED WITH PASSION.</p>
      </div>
      <div className="footer-social">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <ExternalLink />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <ExternalLink />
        </a>
      </div>
      <button onClick={() => scrollTo("home")}>
        BACK TO TOP <ArrowDown className="rotate" />
      </button>
      <button onClick={replay}>
        REPLAY INTRO <Play size={14} />
      </button>
      <p className="copyright">
        © {currentYear} Ishan Gupta. TO BE CONTINUED...
      </p>
    </footer>
  );
}

function ProjectModal({
  project,
  onClose,
  onSwitch,
}: {
  project: (typeof projects)[number] | null;
  onClose: () => void;
  onSwitch: (project: (typeof projects)[number]) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocus.current = document.activeElement as HTMLElement;
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      document.body.classList.remove("modal-open");
      previousFocus.current?.focus();
    };
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const key = (event: KeyboardEvent) => {
      if (lightboxIndex !== null) {
        if (event.key === "Escape") setLightboxIndex(null);
        if (event.key === "ArrowLeft") {
          setLightboxIndex((current) =>
            current === null
              ? null
              : (current - 1 + project.screenshots.length) %
                project.screenshots.length,
          );
        }
        if (event.key === "ArrowRight") {
          setLightboxIndex((current) =>
            current === null ? null : (current + 1) % project.screenshots.length,
          );
        }
        return;
      }
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [project, lightboxIndex, onClose]);

  if (!project) return null;

  const screenshots = project.screenshots;
  const showLightbox = lightboxIndex !== null;
  const activeScreenshot =
    lightboxIndex !== null ? screenshots[lightboxIndex] : null;

  return (
    <AnimatePresence>
      <motion.div
        key={project.id}
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} project details`}
        onClick={onClose}
      >
        <motion.div
          layoutId={`project-card-${project.id}`}
          className="project-modal"
          onClick={(event) => event.stopPropagation()}
          initial={{ scale: 0.96, y: 24 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.96, y: 20 }}
          transition={{ type: "spring", stiffness: 180, damping: 24 }}
        >
          <button
            ref={closeRef}
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X />
          </button>

          <div
            className={`project-modal-hero art-${project.art}`}
            style={{
              "--project-from": project.palette.from,
              "--project-via": project.palette.via,
              "--project-to": project.palette.to,
              "--project-accent": project.palette.accent,
            } as CSSProperties}
          >
            {project.coverImage ? (
              <img src={project.coverImage} alt={`${project.title} cover`} />
            ) : (
              <div className="project-modal-artwork" aria-hidden="true">
                <span>{project.title}</span>
                <div className="project-modal-window"><i /><i /><i /></div>
              </div>
            )}
            <div className="project-modal-hero-copy">
              <p className="eyebrow">{project.genre}</p>
              <h2>{project.title}</h2>
              <p>{project.logline}</p>
              <div className="modal-meta">
                <span>{project.type}</span>
                <span>{project.role}</span>
                <span>{project.year}</span>
              </div>
            </div>
          </div>

          <div className="modal-content">
            <motion.section
              className="showcase-overview"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
            >
              <div>
                <p className="eyebrow">PROJECT OVERVIEW</p>
                <h3>What it is</h3>
                <p>{project.overview}</p>
                {project.problem && (
                  <>
                    <h3>Problem addressed</h3>
                    <p>{project.problem}</p>
                  </>
                )}
              </div>
              <div>
                {project.solution && (
                  <>
                    <h3>The approach</h3>
                    <p>{project.solution}</p>
                  </>
                )}
                <h3>My contribution</h3>
                <p>{project.contribution}</p>
              </div>
            </motion.section>

            <section className="showcase-section">
              <p className="eyebrow">VISUAL STORY</p>
              <h3>Project Screenshots</h3>
              {screenshots.length > 0 ? (
                <div className="project-gallery">
                  {screenshots.map((shot, index) => (
                    <button
                      key={shot.src}
                      className={index === 0 ? "gallery-feature" : "gallery-thumb"}
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`Open screenshot: ${shot.caption}`}
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        decoding="async"
                      />
                      <span>{shot.caption}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="gallery-placeholder">
                  <p>Authentic application screenshots will appear here.</p>
                  <span>Illustrative project artwork only</span>
                </div>
              )}
            </section>

            <section className="showcase-section">
              <p className="eyebrow">UNDER THE HOOD</p>
              <h3>Key Features</h3>
              <div className="feature-grid">
                {project.features.map((feature, index) => (
                  <motion.article
                    key={feature}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h4>{feature}</h4>
                  </motion.article>
                ))}
              </div>
            </section>

            <section className="showcase-section">
              <p className="eyebrow">MY ROLE</p>
              <h3>Personal Contribution</h3>
              <p className="showcase-contribution">{project.contribution}</p>
            </section>

            <section className="showcase-section">
              <p className="eyebrow">TECHNOLOGY STACK</p>
              <h3>Built with</h3>
              <div className="showcase-tech">
                {project.stack.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </section>

            <section className="showcase-section">
              <p className="eyebrow">DEVELOPMENT WORKFLOW</p>
              <h3>How it came together</h3>
              <div className="workflow-grid">
                {(project.workflow || project.build).map((step, index) => (
                  <article key={step}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{step}</p>
                  </article>
                ))}
              </div>
            </section>

            {(project.github || project.liveDemo || project.live) && (
              <section className="showcase-section showcase-links">
                <div>
                  <p className="eyebrow">PROJECT LINKS</p>
                  <h3>Explore the product</h3>
                </div>
                <div>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <ExternalLink size={18} /> VIEW SOURCE CODE
                    </a>
                  )}
                  {(project.liveDemo || project.live) && (
                    <a
                      href={project.liveDemo || project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={18} /> LIVE PROJECT
                    </a>
                  )}
                </div>
              </section>
            )}

            <section className="showcase-section more-projects">
              <p className="eyebrow">CONTINUE WATCHING</p>
              <h3>More Projects</h3>
              <div className="more-project-grid">
                {projects
                  .filter((item) => item.id !== project.id)
                  .map((item) => (
                    <button key={item.id} onClick={() => onSwitch(item)}>
                      <span>{item.genre}</span>
                      <strong>{item.title}</strong>
                      <ArrowRight size={18} />
                    </button>
                  ))}
              </div>
            </section>
          </div>
        </motion.div>

        <AnimatePresence>
          {showLightbox && activeScreenshot && (
            <motion.div
              className="project-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              role="dialog"
              aria-modal="true"
              aria-label="Project screenshot viewer"
              onClick={() => setLightboxIndex(null)}
              onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
              onTouchEnd={(event) => {
                if (touchStart === null) return;
                const distance = event.changedTouches[0].clientX - touchStart;
                if (Math.abs(distance) > 50) {
                  setLightboxIndex((current) =>
                    current === null
                      ? null
                      : (current + (distance < 0 ? 1 : -1) + screenshots.length) %
                        screenshots.length,
                  );
                }
                setTouchStart(null);
              }}
            >
              <button
                className="lightbox-close"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close screenshot viewer"
              >
                <X />
              </button>
              <button
                className="lightbox-nav lightbox-prev"
                onClick={(event) => {
                  event.stopPropagation();
                  setLightboxIndex(
                    ((lightboxIndex as number) - 1 + screenshots.length) %
                      screenshots.length,
                  );
                }}
                aria-label="Previous screenshot"
              >
                <ChevronLeft />
              </button>
              <motion.figure
                key={activeScreenshot.src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                onClick={(event) => event.stopPropagation()}
              >
                <img src={activeScreenshot.src} alt={activeScreenshot.alt} />
                <figcaption>
                  <span>{activeScreenshot.caption}</span>
                  <b>{(lightboxIndex as number) + 1} / {screenshots.length}</b>
                </figcaption>
              </motion.figure>
              <button
                className="lightbox-nav lightbox-next"
                onClick={(event) => {
                  event.stopPropagation();
                  setLightboxIndex(
                    ((lightboxIndex as number) + 1) % screenshots.length,
                  );
                }}
                aria-label="Next screenshot"
              >
                <ChevronRight />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}

function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [available, setAvailable] = useState<boolean | null>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", key);
    fetch(profile.resume)
      .then(async (r) => {
        const blob = await r.blob();
        setAvailable(r.ok && blob.size > 0);
      })
      .catch(() => setAvailable(false));
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", key);
    };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop resume-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Ishan Gupta resume"
          onClick={onClose}
        >
          <motion.div
            className="resume-modal"
            onClick={(event) => event.stopPropagation()}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
          >
            <div className="resume-modal-head">
              <div>
                <p>ISHAN GUPTA</p>
                <h2>THE COMPLETE STORY</h2>
              </div>
              <div>
                <a href={profile.resume} download>
                  <Download size={17} />
                </a>
                <button onClick={onClose}>
                  <X />
                </button>
              </div>
            </div>
            {available === null ? (
              <div className="resume-state">Preparing document...</div>
            ) : available ? (
              <iframe
                src={`${profile.resume}#toolbar=0&navpanes=0`}
                title="Ishan Gupta resume"
              />
            ) : (
              <div className="resume-state">
                <h3>Resume currently unavailable</h3>
                <p>The uploaded PDF could not be found or is empty.</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [opening, setOpening] = useState(true);
  const [project, setProject] = useState<(typeof projects)[number] | null>(
    null,
  );
  const [resume, setResume] = useState(false);
  const [active, setActive] = useState("home");
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let frame = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [reduced]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    navItems.forEach(([, id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const syncProjectFromUrl = () => {
      const slug = new URLSearchParams(window.location.search).get("project");
      setProject(projects.find((item) => item.slug === slug) || null);
    };
    syncProjectFromUrl();
    window.addEventListener("popstate", syncProjectFromUrl);
    return () => window.removeEventListener("popstate", syncProjectFromUrl);
  }, []);
  const openProject = (nextProject: (typeof projects)[number]) => {
    const url = new URL(window.location.href);
    url.searchParams.set("project", nextProject.slug);
    window.history.pushState({}, "", url);
    setProject(nextProject);
  };
  const closeProject = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    window.history.replaceState({}, "", url);
    setProject(null);
  };
  const replay = () => {
    setOpening(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <motion.div
        className="scroll-progress"
        style={{ scaleX: scrollYProgress }}
      />
      <AnimatePresence>
        {opening && <Opening onClose={() => setOpening(false)} />}
      </AnimatePresence>
      {!opening && (
        <>
          <Navbar active={active} />
          <main>
            <Hero />
            <ContinueExploring />
            <About />
            <Journey />
            <ProjectsSection onOpen={openProject} />
            <Skills />
            <Experience />
            <Leadership />
            <ResumeSection onView={() => setResume(true)} />
            <Contact />
          </main>
          <Footer replay={replay} />
          <ProjectModal
            key={project?.id || "project-closed"}
            project={project}
            onClose={closeProject}
            onSwitch={openProject}
          />
          <ResumeModal
            key={resume ? "resume-open" : "resume-closed"}
            open={resume}
            onClose={() => setResume(false)}
          />
        </>
      )}
    </>
  );
}
