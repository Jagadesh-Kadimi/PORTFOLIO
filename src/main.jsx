import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  ChevronDown,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Rocket,
  Send,
  Sparkles,
  Sun,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import './styles.css';

const ProjectsSection = lazy(() => Promise.resolve({ default: Projects }));
const CertificationsSection = lazy(() => Promise.resolve({ default: Certifications }));

const profile = {
  name: 'Jagadesh Kadimi',
  initials: 'JK',
  email: 'jagadesh.kadimi4@gmail.com',
  phone: '+91 6303555014',
  linkedin: 'https://www.linkedin.com/in/jagadeshkadimi/',
  github: 'https://github.com/Jagadesh-Kadimi',
  leetcode: 'https://leetcode.com/u/M8C0jAXokm/',
  resume: '/Jagadesh_Kadimi_Resume.pdf',
};

const roles = ['AI/ML Engineer', 'Backend Developer', 'Full Stack Developer', 'Python Developer'];

const navItems = [
  'home',
  'about',
  'experience',
  'education',
  'skills',
  'projects',
  'certifications',
  'achievements',
  'contact',
];

const stats = [
  { value: 8.22, suffix: '', label: 'B.Tech CGPA' },
  { value: 90.5, suffix: '%', label: 'Diploma score' },
  { value: 5, suffix: '+', label: 'Certifications' },
];

const education = [
  {
    year: '2023 - 2026',
    title: 'B.Tech - Computer Science & Engineering',
    place: 'Sagi Ramakrishnam Raju Engineering College',
    detail: 'CGPA: 8.22. Focused on software engineering, backend systems, data structures, AI/ML workflows, and scalable application development.',
  },
  {
    year: '2020 - 2023',
    title: 'Diploma - Computer Science Engineering',
    place: 'A.A.N.M & V.V.R.S.R Polytechnic',
    detail: 'Percentage: 90.50. Built the foundation for programming, databases, SDLC, debugging, and practical software development.',
  },
  {
    year: '2024 - 2025',
    title: 'Applied AI, Cloud, and Web Certifications',
    place: 'Cisco, HackerRank, Google Cloud, AWS, freeCodeCamp',
    detail: 'Strengthened Python, SQL, cloud fundamentals, responsive web design, and applied engineering fundamentals through certification work.',
  },
];

const experiences = [
  {
    period: 'May 2024 - Jul 2024',
    role: 'AI/ML & Data Science Intern',
    company: 'Black Bucks Technologies',
    points: [
      'Developed recommendation system workflows using Python and machine learning techniques.',
      'Processed and transformed structured datasets for analytical model-building tasks.',
      'Improved workflow efficiency through debugging, optimization, and team collaboration.',
    ],
  },
  {
    period: 'Jul 2022 - Jan 2023',
    role: 'C# / MySQL Developer Intern',
    company: 'Dbase Solution',
    points: [
      'Developed backend modules using C# and MySQL for data management workflows.',
      'Wrote optimized SQL queries for efficient data retrieval, validation, and CRUD operations.',
      'Participated in SDLC-based development, debugging, and backend workflow improvements.',
    ],
  },
];

const skills = [
  { name: 'Python', level: 92, group: 'Language' },
  { name: 'Java', level: 86, group: 'Language' },
  { name: 'SQL', level: 88, group: 'Database' },
  { name: 'Machine Learning', level: 84, group: 'AI/ML' },
  { name: 'REST APIs', level: 86, group: 'Backend' },
  { name: 'React.js', level: 82, group: 'Frontend' },
  { name: 'Spring Boot', level: 78, group: 'Backend' },
  { name: 'Node.js', level: 76, group: 'Backend' },
];

const projects = [
  {
    title: 'Legal Chatbot',
    category: 'AI/ML',
    image: 'linear-gradient(135deg, #1d4ed8, #14b8a6)',
    desc: 'NLP-based chatbot for processing legal queries with backend API integrations, modular response processing, debugging, and text-processing workflows.',
    stack: ['Python', 'NLP', 'APIs'],
  },
  {
    title: 'Phishing Website Detection System',
    category: 'Machine Learning',
    image: 'linear-gradient(135deg, #be123c, #f59e0b)',
    desc: 'Machine learning system for malicious URL detection using preprocessing, feature extraction, classification models, and optimized model evaluation.',
    stack: ['Python', 'ML', 'Cybersecurity'],
  },
  {
    title: 'AI Resume Analyzer System',
    category: 'AI/ML',
    image: 'linear-gradient(135deg, #0f766e, #7c3aed)',
    desc: 'NLP application that analyzes resumes, extracts technical skills, handles upload workflows, and automates text analysis for faster screening.',
    stack: ['Python', 'NLP', 'Backend APIs'],
  },
  {
    title: 'Smart Visitor Management System',
    category: 'Full Stack',
    image: 'linear-gradient(135deg, #334155, #22c55e)',
    desc: 'Full-stack visitor management app with authentication, role-based access control, Spring Boot REST APIs, MySQL workflows, and backend validation.',
    stack: ['Java', 'Spring Boot', 'React', 'MySQL'],
  },
  {
    title: 'Community Connect Hub',
    category: 'MERN',
    image: 'linear-gradient(135deg, #4338ca, #06b6d4)',
    desc: 'Scalable community platform with user authentication, responsive interfaces, real-time interaction workflows, MongoDB, and collaborative Git workflows.',
    stack: ['MongoDB', 'Express', 'React', 'Node'],
  },
];

const certs = [
  'Cisco Python Certification (2025)',
  'SQL Certification - HackerRank',
  'Google Cloud Computing Foundations',
  'AWS Workshop - SRKR College',
  'freeCodeCamp Responsive Web Design',
];

const achievements = [
  { icon: Trophy, value: 90, suffix: '%', label: 'ML phishing detection accuracy' },
  { icon: Award, value: 5, suffix: '+', label: 'Verified certifications' },
  { icon: Rocket, value: 2, suffix: '', label: 'Professional internships' },
];

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
      },
      { threshold: 0.35 }
    );
    navItems.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [loading]);

  return (
    <LazyMotion features={domAnimation}>
      <AnimatePresence mode="wait">{loading && <Loader />}</AnimatePresence>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <CustomCursor />
      <BackgroundEffects />
      <Navbar
        active={active}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        theme={theme}
        setTheme={setTheme}
      />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Suspense fallback={<SkeletonGrid />}>
          <ProjectsSection />
          <CertificationsSection />
        </Suspense>
        <Achievements />
        <Contact />
      </main>
    </LazyMotion>
  );
}

function Loader() {
  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, pointerEvents: 'none' }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="loader-mark"
        animate={{ rotate: 360, scale: [1, 1.12, 1] }}
        transition={{ rotate: { repeat: Infinity, duration: 1.1, ease: 'linear' }, scale: { repeat: Infinity, duration: 1 } }}
      />
      <div className="loader-lines">
        <span />
        <span />
        <span />
      </div>
    </motion.div>
  );
}

function BackgroundEffects() {
  return (
    <div className="background-effects" aria-hidden="true">
      {Array.from({ length: 26 }).map((_, index) => (
        <motion.i
          key={index}
          className="particle"
          style={{ left: `${(index * 37) % 100}%`, top: `${(index * 53) % 100}%` }}
          animate={{ y: [-12, 12, -12], opacity: [0.2, 0.75, 0.2] }}
          transition={{ repeat: Infinity, duration: 4 + (index % 5), delay: index * 0.08 }}
        />
      ))}
    </div>
  );
}

function Navbar({ active, menuOpen, setMenuOpen, theme, setTheme }) {
  return (
    <motion.header className="navbar" initial={{ y: -70, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
      <a href="#home" className="brand magnetic">{profile.initials}</a>
      <nav className="desktop-nav">
        {navItems.map((item) => (
          <a key={item} href={`#${item}`} className={active === item ? 'active' : ''}>
            {item}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="icon-button magnetic" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="icon-button mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
          >
            {navItems.map((item) => (
              <a key={item} href={`#${item}`} onClick={() => setMenuOpen(false)} className={active === item ? 'active' : ''}>
                {item}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-copy">
        <Reveal>
          <span className="eyebrow"><Sparkles size={16} /> Computer Science undergraduate - 2026</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h1>Jagadesh Kadimi builds AI-driven backend and full-stack systems.</h1>
        </Reveal>
        <TypingRoles />
        <Reveal delay={0.18}>
          <p>
            I work with Python, Java, SQL, REST APIs, machine learning, NLP, and React to build practical applications,
            intelligent workflows, and reliable backend systems.
          </p>
        </Reveal>
        <Reveal delay={0.26}>
          <div className="hero-actions">
            <a className="button primary magnetic" href="#projects"><BriefcaseBusiness size={18} /> View work</a>
            <a className="button ghost magnetic" href={`mailto:${profile.email}`}><Mail size={18} /> Contact me</a>
            <a className="button icon-only magnetic" href={profile.resume} download aria-label="Download resume"><Download size={18} /></a>
          </div>
        </Reveal>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
        <motion.div className="profile-glow" animate={{ boxShadow: ['0 0 30px rgba(45,212,191,.35)', '0 0 70px rgba(244,63,94,.42)', '0 0 30px rgba(45,212,191,.35)'] }} transition={{ repeat: Infinity, duration: 4 }} />
        <div className="profile-card">
          <div className="avatar">{profile.initials}</div>
          <div className="code-window">
            <span>const candidate = &#123;</span>
            <span>  name: 'Jagadesh Kadimi',</span>
            <span>  focus: 'AI + backend',</span>
            <span>  cgpa: 8.22,</span>
            <span>  status: 'open to roles'</span>
            <span>&#125;</span>
          </div>
        </div>
        {['Python', 'SQL', 'ML', 'APIs'].map((icon, index) => (
          <motion.span
            key={icon}
            className={`tech-float float-${index}`}
            animate={{ y: [-8, 10, -8], rotate: [-2, 3, -2] }}
            transition={{ repeat: Infinity, duration: 3.5 + index * 0.4, delay: index * 0.2 }}
          >
            {icon}
          </motion.span>
        ))}
      </motion.div>
      <motion.a className="scroll-indicator" href="#about" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} aria-label="Scroll to about">
        <ChevronDown />
      </motion.a>
    </section>
  );
}

function TypingRoles() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');

  useEffect(() => {
    const role = roles[roleIndex];
    let cursor = 0;
    const type = setInterval(() => {
      cursor += 1;
      setText(role.slice(0, cursor));
      if (cursor === role.length) {
        clearInterval(type);
        setTimeout(() => setRoleIndex((roleIndex + 1) % roles.length), 1300);
      }
    }, 70);
    return () => clearInterval(type);
  }, [roleIndex]);

  return <motion.h2 className="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{text}<span /></motion.h2>;
}

function About() {
  return (
    <section id="about" className="section">
      <SectionHeader kicker="About" title="AI/ML interest, backend discipline, and full-stack execution." />
      <div className="about-grid">
        <Reveal className="about-panel">
          <p>
            I am a Computer Science undergraduate from Sagi Ramakrishnam Raju Engineering College with hands-on
            experience in AI/ML workflows, NLP applications, backend APIs, database-driven systems, and full-stack
            development. My projects include a legal chatbot, phishing website detector, AI resume analyzer,
            visitor management system, and MERN community platform.
          </p>
        </Reveal>
        <div className="stats-grid">
          {stats.map((stat) => <CounterCard key={stat.label} {...stat} />)}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeader kicker="Experience" title="Internship experience across ML workflows and backend systems." />
      <div className="experience-grid">
        {experiences.map((item, index) => (
          <Reveal className="experience-card" key={item.role} delay={index * 0.08}>
            <div className="experience-icon"><BriefcaseBusiness /></div>
            <small>{item.period}</small>
            <h3>{item.role}</h3>
            <strong>{item.company}</strong>
            <ul>
              {item.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Education() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] });
  return (
    <section id="education" className="section" ref={ref}>
      <SectionHeader kicker="Education" title="A timeline of focused growth." />
      <div className="timeline">
        <motion.div className="timeline-progress" style={{ scaleY: scrollYProgress }} />
        {education.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08} className="timeline-item">
            <span className="timeline-dot" />
            <small>{item.year}</small>
            <h3>{item.title}</h3>
            <strong>{item.place}</strong>
            <p>{item.detail}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeader kicker="Skills" title="A practical stack for AI workflows and scalable applications." />
      <div className="skills-layout">
        <div className="skill-bars">
          {skills.map((skill, index) => <SkillBar key={skill.name} skill={skill} delay={index * 0.05} />)}
        </div>
        <div className="orbit-card">
          {skills.slice(0, 4).map((skill, index) => <CircularSkill key={skill.name} skill={skill} index={index} />)}
          <motion.div className="orbit-core" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}>
            <Zap />
            <span>60 FPS</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const categories = ['All', ...new Set(projects.map((project) => project.category))];
  const filtered = filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="section">
      <SectionHeader kicker="Projects" title="Applied projects across AI, ML, backend APIs, and full-stack systems." />
      <div className="filter-row">
        {categories.map((category) => (
          <button key={category} className={filter === category ? 'chip active' : 'chip'} onClick={() => setFilter(category)}>
            {category}
          </button>
        ))}
      </div>
      <motion.div className="project-grid" layout>
        <AnimatePresence>
          {filtered.map((project, index) => <ProjectCard key={project.title} project={project} index={index} onOpen={setSelected} />)}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}

function ProjectCard({ project, index, onOpen }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const onMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    rotateX.set(((event.clientY - rect.top) / rect.height - 0.5) * -10);
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 10);
  };
  return (
    <motion.article
      className="project-card"
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.06 }}
      viewport={{ once: true, margin: '-80px' }}
      onMouseMove={onMove}
      onMouseLeave={() => { rotateX.set(0); rotateY.set(0); }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      whileHover={{ y: -8 }}
    >
      <div className="project-image" style={{ background: project.image }} />
      <div className="project-body">
        <span>{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <div className="stack-row">{project.stack.map((item) => <small key={item}>{item}</small>)}</div>
        <button className="text-button magnetic" onClick={() => onOpen(project)}>Preview <ExternalLink size={16} /></button>
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal" initial={{ y: 50, scale: 0.94 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30, scale: 0.96 }} onClick={(event) => event.stopPropagation()}>
        <button className="icon-button modal-close" onClick={onClose} aria-label="Close modal"><X /></button>
        <div className="modal-hero" style={{ background: project.image }} />
        <h3>{project.title}</h3>
        <p>{project.desc} This project highlights debugging, workflow optimization, API integration, and clear engineering documentation.</p>
      </motion.div>
    </motion.div>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="section">
      <SectionHeader kicker="Certifications" title="Certifications aligned with Python, SQL, cloud, and web foundations." />
      <motion.div className="cert-track" drag="x" dragConstraints={{ left: -260, right: 0 }}>
        {certs.map((cert, index) => (
          <motion.article className="cert-card" key={cert} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }} whileHover={{ y: -8, boxShadow: '0 22px 70px rgba(45, 212, 191, .2)' }} viewport={{ once: true }}>
            <BadgeCheck />
            <h3>{cert}</h3>
            <p>Verified learning milestone connected to practical software, cloud, database, and web development work.</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="section">
      <SectionHeader kicker="Achievements" title="A few measurable signals from the resume." />
      <div className="achievement-grid">
        {achievements.map((item, index) => <AchievementCard key={item.label} item={item} delay={index * 0.08} />)}
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="section contact-section">
      <SectionHeader kicker="Contact" title="Open to AI/ML, backend, and full-stack opportunities." />
      <form
        className="contact-form"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
          setTimeout(() => setSent(false), 2600);
        }}
      >
        {['Name', 'Email', 'Message'].map((field) => (
          <motion.label key={field} whileFocus={{ scale: 1.02 }}>
            <span>{field}</span>
            {field === 'Message' ? <textarea required rows="5" /> : <input required type={field === 'Email' ? 'email' : 'text'} />}
          </motion.label>
        ))}
        <motion.button className="button primary magnetic" whileTap={{ scale: 0.96 }} type="submit">
          <Send size={18} /> Send message
        </motion.button>
        <AnimatePresence>
          {sent && (
            <motion.div className="success" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              Thanks. You can also reach me directly at {profile.email}.
            </motion.div>
          )}
        </AnimatePresence>
      </form>
      <div className="contact-details">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
        <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
      </div>
      <div className="social-row">
        {[
          { Icon: Github, href: profile.github, label: 'GitHub' },
          { Icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
          { Icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
        ].map(({ Icon, href, label }) => (
          <motion.a className="social magnetic" href={href} key={label} whileHover={{ y: -6, rotate: 4 }} aria-label={label} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
            <Icon />
          </motion.a>
        ))}
      </div>
    </section>
  );
}

function CounterCard({ value, suffix, label }) {
  const count = useAnimatedCount(value);
  return (
    <motion.article className="stat-card" whileHover={{ y: -6 }}>
      <strong>{count}{suffix}</strong>
      <span>{label}</span>
    </motion.article>
  );
}

function useAnimatedCount(value) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    let current = 0;
    const step = Math.max(1, Math.ceil(value / 36));
    const timer = setInterval(() => {
      current += step;
      setCount(Math.min(value, current));
      if (current >= value) clearInterval(timer);
    }, 26);
    return () => clearInterval(timer);
  }, [inView, value]);

  return <span ref={ref} className="count-anchor">{count}</span>;
}

function SkillBar({ skill, delay }) {
  return (
    <Reveal className="skill-row" delay={delay}>
      <div><strong>{skill.name}</strong><span>{skill.group}</span></div>
      <div className="bar"><motion.i initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} transition={{ duration: 1, delay }} viewport={{ once: true }} /></div>
      <small>{skill.level}%</small>
    </Reveal>
  );
}

function CircularSkill({ skill, index }) {
  return (
    <motion.div className={`circle-skill circle-${index}`} whileHover={{ scale: 1.08 }}>
      <svg viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="32" />
        <motion.circle cx="40" cy="40" r="32" initial={{ pathLength: 0 }} whileInView={{ pathLength: skill.level / 100 }} transition={{ duration: 1.2, delay: index * 0.1 }} viewport={{ once: true }} />
      </svg>
      <span>{skill.name}</span>
    </motion.div>
  );
}

function AchievementCard({ item, delay }) {
  const Icon = item.icon;
  const count = useAnimatedCount(item.value);
  return (
    <Reveal className="achievement-card" delay={delay}>
      <motion.div animate={{ rotate: [0, -7, 7, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
        <Icon />
      </motion.div>
      <strong>{count}{item.suffix}</strong>
      <span>{item.label}</span>
    </Reveal>
  );
}

function SectionHeader({ kicker, title }) {
  return (
    <Reveal className="section-header">
      <span className="eyebrow">{kicker}</span>
      <h2>{title}</h2>
    </Reveal>
  );
}

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: '-70px' }}
    >
      {children}
    </motion.div>
  );
}

function SkeletonGrid() {
  return (
    <section className="section">
      <div className="skeleton-grid">{Array.from({ length: 3 }).map((_, index) => <span key={index} />)}</div>
    </section>
  );
}

function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 38 });
  const springY = useSpring(y, { stiffness: 500, damping: 38 });
  const scale = useMotionValue(1);

  useEffect(() => {
    const move = (event) => {
      x.set(event.clientX - 10);
      y.set(event.clientY - 10);
    };
    const over = (event) => event.target.closest('a, button, .magnetic') && scale.set(1.9);
    const out = () => scale.set(1);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    window.addEventListener('mouseout', out);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      window.removeEventListener('mouseout', out);
    };
  }, [scale, x, y]);

  return <motion.div className="cursor" style={{ x: springX, y: springY, scale }} />;
}

createRoot(document.getElementById('root')).render(<App />);
