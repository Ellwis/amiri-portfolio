import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, AudioLines, BriefcaseBusiness, Code2, Database, Github, GraduationCap, Layers3, MapPin, Menu, Phone, Rocket, Server, Terminal, X } from 'lucide-react';
const GalaxyScene = lazy(() => import('../components/GalaxyScene'));
const ScrollExperience = lazy(() => import('../components/ScrollExperience'));

const projects = [
  { id: '01', name: 'Fuel Switch', orbit: 'THE CORE PLANET', description: 'A distributed national fuel-quota platform. Secure token lifecycle, authenticated quota inquiries and high-throughput transaction processing.', stack: ['Java 21', 'Spring Boot', 'Kafka', 'Oracle', 'Redis', 'OAuth2 / JWT'], architecture: 'Microservices', patterns: 'Facade · Strategy · Repository' },
  { id: '02', name: 'TMS — Terminal Management', orbit: 'UPDATE CONSTELLATION / 01', description: 'The entry point of the terminal update pipeline. Publishes release packages and rollout assignments to connected station terminals.', stack: ['Java 21', 'Spring Boot', 'Oracle', 'gRPC', 'Protobuf', 'OpenFeign'], architecture: 'Layered Architecture', patterns: 'Facade · Observer · Builder · Repository' },
  { id: '03', name: 'QMS — Update Coordination', orbit: 'UPDATE CONSTELLATION / 02', description: 'Coordinates update metadata and release packages, connecting application release management with gateway update requests.', stack: ['Java', 'Spring Boot', 'Oracle', 'gRPC', 'Messaging'], architecture: 'Integration & Message Orchestration', patterns: 'Strategy · Observer · Builder · Repository' },
  { id: '04', name: 'MG — Media Gateway / IoT', orbit: 'UPDATE CONSTELLATION / 03', description: 'An IoT gateway running on petrol-station terminals. Receives update events, downloads packages in chunks, verifies signatures and coordinates connected devices.', stack: ['Java 21', 'Spring Boot', 'MQTT', 'gRPC', 'SQLite', 'mTLS'], architecture: 'Feature-oriented · DDD-inspired', patterns: 'Factory · Strategy · Template Method · Facade · Observer · Proxy' },
  { id: '05', name: 'PMS — Policy Management', orbit: 'POLICY CONSTELLATION / 01', description: 'Manages policy definitions and versions, validates policy files and notifies the Data Provider when a policy is finalized.', stack: ['Java', 'Spring Boot', 'Oracle', 'REST', 'Spring Security'], architecture: 'Domain-oriented services', patterns: 'Factory · Strategy · Observer' },
  { id: '06', name: 'DP — Data Provider', orbit: 'POLICY CONSTELLATION / 02', description: 'Receives policy-finalization events from PMS and coordinates policy-file storage and retrieval through File Management.', stack: ['Java 21', 'Spring Boot', 'Oracle', 'Spring Batch', 'gRPC'], architecture: 'Event-driven integration', patterns: 'Facade · Strategy · Repository' },
  { id: '07', name: 'FMS — File Management', orbit: 'POLICY CONSTELLATION / 03', description: 'Validates uploads, stores objects in MinIO and metadata in Oracle. Handles temporary-to-permanent approval and scheduled cleanup.', stack: ['Java 25', 'Spring Boot', 'Oracle', 'MinIO', 'REST'], architecture: 'Storage service', patterns: 'Strategy · Scheduler · Repository' },
  { id: '08', name: 'Housing Cooperative', orbit: 'ENTERPRISE SYSTEMS / 01', description: 'A real-estate and land management platform for handling property transactions, ownership transfers and shareholder equity records.', stack: [], architecture: 'Enterprise Management System' },
  { id: '09', name: 'Pleaser', orbit: 'ENTERPRISE SYSTEMS / 02', description: 'A digital welfare-goods platform that manages employee requests, item registration and multi-level approvals for transparent allocation.', stack: [], architecture: 'Workflow Management System' },
  { id: '10', name: 'Encouragement and Punishment', orbit: 'ENTERPRISE SYSTEMS / 03', description: 'A hierarchical performance and conduct management platform that tracks reported cases, evaluates them by organizational role and authority, and manages final approvals.', stack: [], architecture: 'Hierarchical Workflow System' },
  { id: '11', name: 'Cryptal.global', orbit: 'FRONT-END SYSTEMS / 01', description: 'A cryptocurrency and investment platform focused on responsive user experiences and clear financial data presentation.', stack: ['TypeScript', 'Next.js', 'React', 'Material UI', 'Web3'], architecture: 'Front-end Application', patterns: 'Component-based UI' },
  { id: '12', name: 'Adrina Laundry', orbit: 'FULL-STACK SYSTEMS / 01', description: 'A full-stack laundry service platform for managing customer accounts, service requests and order workflows.', stack: ['Next.js 16', 'React 19', 'Prisma', 'PostgreSQL', 'SQLite', 'Docker'], architecture: 'Full-stack Application', patterns: 'Layered Architecture · Repository' },
];

const experience = [
  { role: 'Java Developer', company: 'Behpardakht Mellat Bank', date: 'Jul 2025 — Present', detail: 'National Fuel Project', tech: 'Java 21 · Spring Boot · Microservices · gRPC · MQTT · Linux' },
  { role: 'Java Back-End Developer', company: 'Enterprise Software Team', date: 'Jan 2025 — Jul 2025', detail: 'Enterprise ERP projects', tech: 'Java 21 · Spring Data · Keycloak · RabbitMQ · React' },
  { role: 'Java Back-End Developer', company: 'Parstamin', date: 'Sep 2023 — Jan 2025', detail: 'ERP projects', tech: 'Java 8 · Spring Framework · Hibernate · JasperReports · RabbitMQ' },
  { role: 'Front-End Developer', company: 'Cryptal.global', date: '2020 — 2022', detail: 'Crypto and investment platform', tech: 'TypeScript · Next.js · Material UI · Web3' },
];

const skills = [
  { title: 'Backend Engineering', icon: Server, items: ['Java 8 / 17 / 21', 'Spring Boot & Spring Cloud', 'Spring Security · OAuth2', 'Spring Data · Hibernate', 'AOP · Batch · SOLID', 'REST · gRPC · WebSocket'] },
  { title: 'Frontend Development', icon: Code2, items: ['TypeScript · JavaScript', 'React · Next.js · Gatsby', 'Redux Toolkit', 'Tailwind CSS · Material UI', 'Responsive UI'] },
  { title: 'Data & Messaging', icon: Database, items: ['PostgreSQL · Oracle', 'SQL Server · SQLite · Redis', 'RabbitMQ · Kafka', 'MQTT'] },
  { title: 'Platform & Engineering', icon: Layers3, items: ['Docker · Linux · Bash', 'Git · Agile', 'JUnit · Mockito', 'Prometheus · Grafana', 'Swagger · OpenAPI'] },
];

const LINKEDIN_URL = ''; // Put your public LinkedIn profile URL here to show the LinkedIn link.

const navItems: [string, string][] = [['home', 'Home'], ['about', 'About'], ['experience', 'Experience'], ['skills', 'Skills'], ['projects', 'Projects'], ['education', 'Education'], ['contact', 'Contact']];

function Preloader() {
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), reduce ? 80 : 380);
    return () => window.clearTimeout(timer);
  }, [reduce]);
  return <AnimatePresence>{visible && <motion.div className="preloader" initial={{ opacity: 1 }} exit={{ opacity: 0, y: '-100%' }} transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}><div className="preloader-mark"><img src="/images/me.webp" alt="" width="72" height="72" /><i>.</i></div><div className="preloader-line"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: reduce ? 0.01 : 0.6 }} /></div><div className="preloader-copy"><span>CALIBRATING THE SHIP</span><span>AMIRI / 001</span></div></motion.div>}</AnimatePresence>;
}


function CinematicIntro({ onEnter }: { onEnter: () => void }) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), reduce ? 450 : 6200);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  const enter = () => {
    setVisible(false);
    window.setTimeout(onEnter, reduce ? 0 : 520);
  };

  return <AnimatePresence>
    {visible && <motion.div className="cinematic-intro" role="dialog" aria-modal="true" aria-label="Portfolio cinematic introduction"
      initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.1 : 0.65, ease: [0.76, 0, 0.24, 1] }}>
      <motion.div className="cinematic-vortex" aria-hidden="true" animate={reduce ? undefined : { rotate: 360, scale: [0.92, 1.08, 0.92] }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }} />
      <div className="cinematic-copy">
        <motion.span className="cinematic-overline" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>DEEP SPACE / HUMAN INGENUITY</motion.span>
        <motion.p className="cinematic-pretitle" initial={{ opacity: 0, letterSpacing: '0.8em' }} animate={{ opacity: 1, letterSpacing: '0.28em' }} transition={{ delay: 0.55, duration: 1.1 }}>A NEW JOURNEY BEGINS</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 36, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.9, duration: 1.1, ease: [0.2, 0.75, 0.2, 1] }}>MOHAMMAD <em>AMIRI</em></motion.h2>
        <motion.span className="cinematic-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.55 }}>SOFTWARE ENGINEER · SYSTEMS EXPLORER</motion.span>
        <motion.button type="button" className="cinematic-enter" onClick={enter} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.05, duration: 0.7 }}>ENTER THE GALAXY <Rocket size={16} /></motion.button>
      </div>
      <button type="button" className="cinematic-skip" onClick={enter}>SKIP INTRO <ArrowUpRight size={13} /></button>
      <motion.div className="cinematic-progress" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: reduce ? 0.1 : 6.2, ease: 'linear' }} />
    </motion.div>}
  </AnimatePresence>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="galaxy-header">
    <a href="#home" className="brand-lockup" aria-label="Mohammad Amiri home"><span className="brand-symbol"><img src="/images/me.webp" alt="" width="40" height="40" /></span><span className="brand-name">MOHAMMAD AMIRI<small>SOFTWARE ENGINEER / EXPLORER</small></span></a>
    <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">{navItems.filter(([id]) => id !== 'home').map(([id, label], index) => <a href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}><small>0{index + 1}</small>{label}</a>)}</nav>
    <a href="#contact" className="header-comms">ESTABLISH COMMS <ArrowUpRight size={14} /></a>
    <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
  </header>;
}

function SectionKicker({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-kicker"><span>{number}</span><i />{children}</div>;
}

type Project = (typeof projects)[number];

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

function ProjectExplorer() {
  const [active, setActive] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const openProject = (project: Project, event: React.MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = event.currentTarget;
    setActive(project);
  };

  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    const previousOverflow = root.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    root.style.overflow = 'hidden';
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
    window.dispatchEvent(new CustomEvent('galaxy:scroll-lock', { detail: true }));
    dialogRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setActive(null); return; }
      const dialog = dialogRef.current;
      if (event.key !== 'Tab' || !dialog) return;
      const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
      if (items.length === 0) { event.preventDefault(); dialog.focus(); return; }
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (event.shiftKey && (current === first || current === dialog)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && current === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      root.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      window.dispatchEvent(new CustomEvent('galaxy:scroll-lock', { detail: false }));
      triggerRef.current?.focus({ preventScroll: true });
    };
  }, [active]);

  return <>
    <div className="planet-grid">{projects.map((project, index) => <motion.button type="button" aria-haspopup="dialog" className={`planet-card planet-card-${index + 1}`} key={project.id} onClick={(event) => openProject(project, event)} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: (index % 3) * 0.08, duration: 0.65 }}>
      <span className="planet-card-orbit"><i /><i /><i /></span><span className="planet-card-index">{project.id} / SECTOR</span><span className="planet-card-title">{project.name}</span><span className="planet-card-type">{project.orbit}</span><span className="planet-card-action">SCAN PLANET <ArrowUpRight size={14} /></span>
    </motion.button>)}</div>
    {mounted && createPortal(<AnimatePresence>{active && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && setActive(null)}>
      <motion.article ref={dialogRef} tabIndex={-1} data-lenis-prevent className="planet-modal" role="dialog" aria-modal="true" aria-labelledby="planet-modal-title" initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.98 }} transition={{ duration: 0.28 }}>
        <button type="button" className="modal-close" onClick={() => setActive(null)} aria-label="Close project"><X /></button><span className="modal-kicker">DEEP SPACE SCAN / {active.id}</span><h3 id="planet-modal-title">{active.name}</h3><p className="modal-orbit">{active.orbit}</p><p className="modal-description">{active.description}</p><div className="modal-meta"><span>ARCHITECTURE</span><strong>{active.architecture}</strong></div>{active.patterns && <div className="modal-meta"><span>DESIGN PATTERNS</span><strong>{active.patterns}</strong></div>}{active.stack.length > 0 && <div className="modal-stack">{active.stack.map((item) => <span key={item}>{item}</span>)}</div>}
      </motion.article>
    </motion.div>}</AnimatePresence>, document.body)}
  </>;
}

// Contact details are assembled in the browser so they are not sitting in the static HTML for scrapers.
function ContactEmail() {
  const [href, setHref] = useState<string | undefined>(undefined);
  useEffect(() => setHref(`mailto:${['m.amiri82dev', 'gmail.com'].join('@')}`), []);
  return <a className="contact-email" href={href}>M.AMIRI82DEV<span>@</span>GMAIL.COM <ArrowUpRight size={20} /></a>;
}

function ContactPhone() {
  const [href, setHref] = useState<string | undefined>(undefined);
  useEffect(() => setHref(`tel:${['+98', '910', '907', '0808'].join('')}`), []);
  return <a className="contact-email" href={href}><Phone size={18} /> <span>0910</span> <span>907</span> <span>0808</span></a>;
}

// Scroll progress, HUD and section rail live in their own component so scrolling never re-renders the whole page.
function JourneyChrome() {
  const meterRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    let frame = 0;
    let lastRounded = -1;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      if (meterRef.current) meterRef.current.style.transform = `scaleX(${value / 100})`;
      const rounded = Math.round(value);
      if (rounded !== lastRounded) { lastRounded = rounded; setPercent(rounded); }
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id);
    }, { rootMargin: '-48% 0px -52% 0px' });
    navItems.forEach(([id]) => { const node = document.getElementById(id); if (node) observer.observe(node); });
    return () => observer.disconnect();
  }, []);

  return <>
    <div className="scroll-meter" ref={meterRef} style={{ transform: 'scaleX(0)' }} />
    <div className="flight-hud" aria-hidden="true"><span>SECTOR 0{Math.min(7, Math.floor(percent / 14.3) + 1)}</span><i /><span>{String(percent).padStart(2, '0')}% JOURNEY</span></div>
    <div className="side-rail" aria-label="Journey sections">{navItems.map(([id, label], index) => <a href={`#${id}`} key={id} className={activeSection === id ? 'active' : ''} aria-label={label} aria-current={activeSection === id ? 'true' : undefined}><span>0{index + 1}</span></a>)}</div>
  </>;
}

export default function IndexPage() {
  const [visualsReady, setVisualsReady] = useState(false);
  const stars = useMemo(() => Array.from({ length: 28 }, (_, index) => ({ left: (index * 37) % 100, top: (index * 61) % 100, delay: (index % 9) * 0.7 })), []);

  useEffect(() => {
    // Load the heavy 3D scene once the browser is idle so it never competes with first paint.
    const idleWindow = window as Window & { requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number; cancelIdleCallback?: (handle: number) => void };
    if (idleWindow.requestIdleCallback) {
      const handle = idleWindow.requestIdleCallback(() => setVisualsReady(true), { timeout: 900 });
      return () => idleWindow.cancelIdleCallback?.(handle);
    }
    const timer = window.setTimeout(() => setVisualsReady(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  return <main className="galaxy-site">
    <Suspense fallback={<div className="galaxy-fallback" aria-hidden="true" />}>{visualsReady && <><GalaxyScene /><ScrollExperience /></>}</Suspense><Preloader /><CinematicIntro onEnter={() => window.dispatchEvent(new CustomEvent('galaxy:intro-complete'))} />
    <div className="space-grain" aria-hidden="true" /><div className="space-stars" aria-hidden="true">{stars.map((star, i) => <i key={i} style={{ left: `${star.left}%`, top: `${star.top}%`, animationDelay: `${star.delay}s` }} />)}</div>
    <JourneyChrome /><Header />

    <section id="home" className="journey-section hero-section">
      <div className="hero-copy">
        <motion.div className="signal-pill" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}><span className="signal-dot" /> AVAILABLE FOR SELECT MISSIONS</motion.div>
        <motion.p className="hero-eyebrow" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>FULLSTACK ENGINEER <i /> TEHRAN, IRAN</motion.p>
        <h1><motion.span initial={{ opacity: 0, y: 70, rotateX: -45 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.25, duration: 0.7 }}>I BUILD</motion.span>{' '}<motion.span className="hero-outline" initial={{ opacity: 0, y: 70, rotateX: -45 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.38, duration: 0.7 }}>DIGITAL</motion.span>{' '}<motion.span initial={{ opacity: 0, y: 70, rotateX: -45 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.51, duration: 0.7 }}>UNIVERSES<span className="hero-period">.</span></motion.span></h1>
        <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}>From resilient backend systems to immersive interfaces. I turn complex engineering into experiences that move people.</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}><a href="#projects" className="button-launch">EXPLORE THE GALAXY <Rocket size={16} /></a><a href="#contact" className="button-transmit">LET’S CONNECT <ArrowUpRight size={15} /></a></motion.div>
        <div className="hero-coordinates"><span><MapPin size={13} /> 35°46' N / 51°25' E</span><span><Terminal size={13} /> JAVA · REACT · SYSTEMS</span></div>
      </div>
      <div className="hero-orbit-label"><span>01</span><i /> THE AMIRI SYSTEM</div><a href="#about" className="scroll-discovery"><span>SCROLL TO TRAVEL</span><span className="scroll-wheel"><i /></span><ArrowDown size={14} /></a><div className="hero-crosshair" aria-hidden="true">✳</div>
    </section>

    <section id="about" className="journey-section content-section"><div className="content-panel about-panel">
      <SectionKicker number="01">PILOT PROFILE / HUMAN ORIGIN</SectionKicker><div className="about-layout"><div><h2>CURIOUS BY<br /><em>DESIGN.</em></h2><p className="panel-lead">I turn complex problems into clean, dependable software.</p></div><div className="about-detail"><p>Fullstack Developer with around 5 years of programming experience. My work spans enterprise systems, IoT and embedded solutions, and a UAE-based blockchain product. I enjoy owning problems end-to-end: understanding the domain, shaping the architecture and shipping maintainable software.</p><div className="stat-row"><div><strong>05<span>+</span></strong><small>YEARS BUILDING</small></div><div><strong>03</strong><small>YEARS ENTERPRISE & IoT</small></div><div><strong>01<span>+</span></strong><small>YEAR BLOCKCHAIN</small></div></div></div><div className="about-portrait"><img src="/images/me.webp" alt="Mohammad Amiri" loading="lazy" decoding="async" /><span>THE PILOT / M.A.</span></div></div><div className="panel-bottomline"><span>HUMAN / DEVELOPER / PROBLEM SOLVER</span><span>TEHRAN · EARTH</span></div>
    </div></section>

    <section id="experience" className="journey-section content-section"><div className="content-panel timeline-panel">
      <SectionKicker number="02">FLIGHT LOG / CAREER TIMELINE</SectionKicker><div className="section-title-row"><h2>MISSIONS<br /><em>COMPLETED.</em></h2><span className="section-aside">2020 — PRESENT<br />4 LOG ENTRIES</span></div>
      <div className="mission-list">{experience.map((job, index) => <motion.article key={job.company} className="mission-entry" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.08 }}><span className="mission-index">0{index + 1}</span><div className="mission-main"><div className="mission-head"><div><h3>{job.role}</h3><span>{job.company}</span></div><time>{job.date}</time></div><p>{job.detail}</p><small>{job.tech}</small></div><ArrowUpRight size={17} /></motion.article>)}</div>
    </div></section>

    <section id="skills" className="journey-section content-section"><div className="content-panel skills-panel">
      <SectionKicker number="03">SHIP LOADOUT / TECHNICAL SKILLS</SectionKicker><div className="section-title-row"><h2>TOOLS OF<br /><em>THE TRADE.</em></h2><span className="section-aside">SYSTEMS ONLINE<br />ALL MODULES READY</span></div>
      <div className="loadout-grid">{skills.map((group, index) => { const Icon = group.icon; return <motion.article className="loadout-card" key={group.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}><div className="loadout-top"><Icon size={20} /><span>MODULE / 0{index + 1}</span></div><h3>{group.title}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></motion.article>; })}</div>
    </div></section>

    <section id="projects" className="journey-section content-section projects-section"><div className="content-panel projects-panel">
      <SectionKicker number="04">STAR MAP / SELECTED PROJECTS</SectionKicker><div className="section-title-row"><h2>MY LITTLE<br /><em>UNIVERSE.</em></h2><span className="section-aside">12 DISCOVERABLE WORLDS<br />SELECT A PLANET TO SCAN</span></div>
      <p className="projects-intro">Each planet represents a system I helped design or build. Explore the constellations and inspect the engineering behind them.</p><ProjectExplorer /><div className="constellation-legend"><span><i className="legend-dot red" /> APPLICATION UPDATE FLOW</span><span><i className="legend-dot violet" /> POLICY DATA FLOW</span><span>CLICK A WORLD TO INSPECT</span></div>
    </div></section>

    <section id="education" className="journey-section content-section"><div className="content-panel education-panel">
      <SectionKicker number="05">ORIGIN STORY / EDUCATION</SectionKicker><div className="education-symbol"><GraduationCap size={44} strokeWidth={1.2} /></div><h2>ALWAYS<br /><em>LEARNING.</em></h2><div className="education-detail"><span>ACADEMIC RECORD / 001</span><h3>Bachelor of Computer Engineering</h3><p>Software Engineering · Tehran, Iran</p><time>2022 — PRESENT</time></div>
    </div></section>

    <section id="contact" className="journey-section content-section contact-section"><div className="contact-panel">
      <SectionKicker number="06">OPEN CHANNEL / CONTACT</SectionKicker><span className="contact-overline">HAVE A MISSION IN MIND?</span><h2>LET’S BUILD<br /><em>WHAT’S NEXT.</em></h2><p>Have a challenging product, a complex system or an idea worth exploring? Send a signal. I’m listening.</p>
      <div className="contact-methods"><ContactEmail /><ContactPhone /></div><div className="contact-links"><a href="https://github.com/ellwis" target="_blank" rel="noreferrer"><Github size={16} /> GITHUB</a>{LINKEDIN_URL && <a href={LINKEDIN_URL} target="_blank" rel="noreferrer"><BriefcaseBusiness size={16} /> LINKEDIN</a>}<span><MapPin size={16} /> TEHRAN, IRAN</span></div><div className="contact-signal"><AudioLines size={17} /><span>CHANNEL OPEN</span><i /></div>
    </div></section>

    <footer className="galaxy-footer"><a href="#home" className="footer-mark" aria-label="Back to home"><img src="/images/me.webp" alt="" width="32" height="32" /></a><span>© {new Date().getFullYear()} MOHAMMAD AMIRI / BUILT TO EXPLORE</span><a href="#home">BACK TO ORIGIN ↑</a></footer>
  </main>;
}

export function Head() {
  const title = 'Amiri Web | Mohammad Amiri – Full-Stack Developer';
  const description = 'Mohammad Amiri is a Full-Stack Developer specializing in Java, Spring Boot, React, distributed systems and IoT.';
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Mohammad Amiri',
    url: 'https://amiriweb3.ir/en/',
    jobTitle: 'Full-Stack Developer',
    knowsAbout: ['Java', 'Spring Boot', 'React', 'TypeScript', 'Distributed Systems', 'IoT'],
    sameAs: ['https://github.com/ellwis'],
  };
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Amiri Web',
    url: 'https://amiriweb3.ir/en/',
    inLanguage: 'en',
  };
  return <>
    <html lang="en" />
    <title>{title}</title>
    <link rel="icon" href="/favicon.png" type="image/png" />
    <meta name="description" content={description} />
    <link rel="canonical" href="https://amiriweb3.ir/en/" />
    <link rel="alternate" hrefLang="en" href="https://amiriweb3.ir/en/" />
    <link rel="alternate" hrefLang="x-default" href="https://amiriweb3.ir/en/" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content="https://amiriweb3.ir/en/" />
    <meta property="og:image" content="https://amiriweb3.ir/images/og.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Mohammad Amiri — Full-Stack Developer" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="https://amiriweb3.ir/images/og.jpg" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <script type="application/ld+json">{JSON.stringify([personSchema, websiteSchema])}</script>
    <meta name="theme-color" content="#03030a" />
  </>;
}
