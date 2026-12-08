'use client';

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import SmoothMotion from './SmoothMotion';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone,
  Download, Code2, Server, Database, Cpu, Globe2, BriefcaseBusiness,
  GraduationCap, ExternalLink, Sparkles, Terminal
} from 'lucide-react';

const copy = {
  en: {
    nav: ['Home','About','Experience','Skills','Projects','Contact'],
    eyebrow: 'FULLSTACK DEVELOPER · TEHRAN, IRAN',
    titleA: 'Engineering', titleB: 'digital', titleC: 'experiences.',
    intro: 'I build reliable software — from scalable backend systems to thoughtful, high-performance interfaces.',
    explore: 'Explore my work', contact: 'Let’s talk',
    available: 'OPEN TO THE RIGHT OPPORTUNITY',
    aboutTag: 'A LITTLE ABOUT ME', aboutTitle: 'I turn complex problems into clean, dependable software.',
    about: 'Fullstack Developer with around 5 years of programming experience. My background spans enterprise systems, IoT and embedded solutions, and a UAE-based blockchain product. I enjoy owning problems end-to-end: understanding the domain, designing the architecture, and shipping maintainable software.',
    stats: [['05','Years building'],['03','Years enterprise & IoT'],['01+','Year blockchain']],
    expTag: 'WHERE I’VE WORKED', expTitle: 'Experience',
    jobs: [
      { role:'Java Developer', company:'Behpardakht Mellat Bank', place:'Iran', date:'Jul 2025 — Present', desc:'National Fuel Project', items:['Java 21 · Spring Boot','Microservice architecture','gRPC · MQTT · Spring Batch','IoT terminals · Linux VMs'] },
      { role:'Java Back-End Developer', company:'Enterprise Software Team', place:'Iran', date:'Jan 2025 — Jul 2025', desc:'Enterprise ERP projects', items:['Java 21 · Spring Data','Keycloak · Spring Security','RabbitMQ','React · Next.js · Redux Toolkit'] },
      { role:'Java Back-End Developer', company:'Parstamin', place:'Tehran, Iran', date:'Sep 2023 — Jan 2025', desc:'ERP projects', items:['Java 8 · Spring Framework','Spring Security · AOP · Batch','Hibernate · JasperReports','RabbitMQ'] },
      { role:'Front-End Developer', company:'Cryptal.global', place:'United Arab Emirates', date:'2020 — 2022', desc:'Crypto and investment platform', items:['TypeScript · Next.js','Material UI','Wagmi · Web3 integrations'] },
    ],
    skillTag:'MY TOOLKIT', skillTitle:'Skills & technologies', skillIntro:'A practical toolkit across backend engineering, frontend development, infrastructure and connected devices.',
    skillGroups:[['Backend engineering',['Java 8 / 17 / 21','Spring Boot & Spring Cloud','Spring Security · OAuth2','Spring Data · Hibernate','AOP · Batch · SOLID','REST · gRPC · WebSocket']],['Frontend development',['TypeScript · JavaScript','React · Next.js · Vite','Redux Toolkit','Tailwind CSS · Material UI','Responsive & mobile-first UI']],['Data & messaging',['PostgreSQL · Oracle','SQL Server · SQLite · Redis','RabbitMQ · Kafka','MQTT']],['Platform & engineering',['Docker · Linux · Bash','Git & Git Flow · Agile','JUnit · Mockito','Swagger · OpenAPI','Kibana · Zabbix']]],
    projectTag:'SYSTEM ROADMAP', projectTitle:'Connected systems, one delivery flow.',
    projects:[
      ['01','Fuel Switch','Core Platform · Foundation','A distributed fuel-quota switching and token-management platform, providing authenticated quota inquiries and token-consumption workflows.','Java 21','Spring Boot','Oracle','Kafka','Redis','OAuth2 · JWT','Architecture: Microservices','Pattern: Facade (WithdrawFacade)'],
      ['02','TMS — Terminal Management Service','Application Update Pipeline · Stage 01','Publishes application release packages and rollout assignments. It is the entry point of the terminal update delivery flow.','Java 21','Spring Boot','Oracle','gRPC · Protobuf','OpenFeign','Architecture: Layered','Patterns: Facade · Observer · Builder · Repository'],
      ['03','QMS — Update Coordination Service','Application Update Pipeline · Stage 02','Brokers update metadata and stores release packages, connecting terminal release management with gateway update requests.','Java','Spring Boot','Oracle','Messaging · gRPC','Architecture: Integration & Message Orchestration','Patterns: Strategy (VersionStrategy) · Observer · Builder · Repository'],
      ['04','MG — Media Gateway','Application Update Pipeline · Stage 03','An IoT gateway service running on petrol-station terminals. It receives update notifications, downloads packages in chunks, verifies signatures, extracts releases and records update execution steps while communicating with connected devices.','Java 21','Spring Boot','IoT · Embedded Systems','SQLite','MQTT · TLS','gRPC · mTLS','Architecture: Feature-oriented · DDD-inspired','Patterns: Strategy (OnlineModeStrategy · ConfigModeStrategy) · Factory (SubscribeArriveFactory) · Template Method · Facade · Observer · Proxy/AOP · Builder'],
      ['05','PMS — Policy Management Service','Policy Data Pipeline · Stage 01','Manages policy definitions and versions, validates policy files, and notifies the Data Provider when a policy is finalized.','Java','Spring Boot','Oracle','REST APIs','Spring Security','Prometheus'],
      ['06','DP — Data Provider','Policy Data Pipeline · Stage 02','Receives policy-finalization events from PMS and coordinates policy-file storage and retrieval through File Management over gRPC.','Java 21','Spring Boot','Oracle','Spring Batch','gRPC · Protobuf','OpenFeign'],
      ['07','FMS — File Management Service','Policy Data Pipeline · Stage 03','Validates uploads, stores file objects in MinIO and metadata in Oracle. DP confirms finalization and promotes temporary files to permanent storage; expiration and cleanup are also managed.','Java 25','Spring Boot','Oracle','MinIO Object Storage','gRPC · REST APIs','Protocol Buffers','Temporary → Permanent lifecycle'],
    ],
    eduTag:'EDUCATION', eduTitle:'The foundation', degree:'Bachelor of Computer Engineering', branch:'Software Engineering', school:'Tehran, Iran', period:'2022 — Present',
    contactTag:'HAVE A PROJECT IN MIND?', contactTitle:'Let’s build something', contactAccent:'meaningful.', contactText:'Have a challenging product, a complex system, or an interesting idea? I’d be glad to hear about it.',
    email:'Email me', footer:'Designed & built with intention.', download:'Download CV',
  }
};

const navIds = ['home','about','experience','skills','projects','contact'];
const icons = [Server, Code2, Database, Cpu];

export default function Home() {
  const shouldReduceMotion = useReducedMotion();
  const t = copy.en;
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress,[0,1],[0,100]);

  return (
    <main className="site" dir="ltr">
      <SmoothMotion />
      <motion.div className="scroll-progress" style={{scaleX:progress}} />
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">M<span>.</span></span><span>MOHAMMAD AMIRI<small>FULLSTACK ENGINEER</small></span></a>
        <nav className="nav-links">
          {t.nav.map((label,i)=><a key={navIds[i]} href={`#${navIds[i]}`}>{label}</a>)}
        </nav>
        <div className="top-actions">
          <a className="top-cta" href="#contact">{t.contact}<ArrowUpRight size={15}/></a>
        </div>
      </header>

      <section id="home" className="hero section-shell">
        <div className="hero-copy">
          <motion.div className="availability" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.2}}><span className="pulse-dot"/>{t.available}</motion.div>
          <motion.p className="eyebrow" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.3}}>{t.eyebrow}</motion.p>
          <h1><motion.span initial={{opacity:0,y:45}} animate={{opacity:1,y:0}} transition={{delay:.42,duration:.7}}>{t.titleA}</motion.span><motion.span className="outline-word" initial={{opacity:0,y:45}} animate={{opacity:1,y:0}} transition={{delay:.55,duration:.7}}>{t.titleB}</motion.span><motion.span initial={{opacity:0,y:45}} animate={{opacity:1,y:0}} transition={{delay:.68,duration:.7}}>{t.titleC}</motion.span></h1>
          <motion.p className="hero-intro" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.9}}>{t.intro}</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:1}}><a className="button-primary" href="#projects">{t.explore}<ArrowUpRight size={17}/></a><a className="button-ghost" href="#contact">{t.contact}</a></motion.div>
          <div className="hero-meta"><span><MapPin size={14}/> Tehran, Iran</span><span><Terminal size={14}/> Java · React · Next.js</span></div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.35}}>
          <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/>
          <motion.div className="portrait-frame" animate={shouldReduceMotion ? undefined : {y:[0,-13,0],rotate:[1.5,2.5,1.5]}} transition={{duration:7,repeat:Infinity,ease:'easeInOut'}}><img src="/images/me.jpg" alt="Mohammad Amiri portrait"/><div className="portrait-overlay"/></motion.div>
          <motion.div className="floating-code" animate={shouldReduceMotion ? undefined : {y:[0,-9,0]}} transition={{duration:5,repeat:Infinity,ease:'easeInOut'}}><div className="terminal-top"><span className="code-dot"/><span>DEVELOPER TERMINAL</span><b>● ● ●</b></div><div className="terminal-command">$ whoami</div><span className="terminal-output">Mohammad Amiri</span><div className="terminal-role">$ role <b>Fullstack Developer</b></div></motion.div>
          <motion.div className="floating-badge" animate={shouldReduceMotion ? undefined : {y:[0,10,0]}} transition={{duration:6,repeat:Infinity,ease:'easeInOut',delay:.4}}><Code2 size={17}/><span>FULLSTACK<br/><b>DEVELOPER</b></span></motion.div>
          <div className="visual-index">06 <span>/ 25 / 2003</span></div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section id="about" className="section-shell content-section about-section">
        <div className="section-kicker"><span>01</span>{t.aboutTag}</div>
        <div className="about-grid"><h2>{t.aboutTitle}</h2><div className="about-copy"><p>{t.about}</p><div className="stats">{t.stats.map(([num,label])=><div className="stat" key={label}><strong>{num}</strong><span>{label}</span></div>)}</div></div></div>
      </section>

      <section id="experience" className="section-shell content-section">
        <div className="section-heading"><div><div className="section-kicker"><span>02</span>{t.expTag}</div><h2>{t.expTitle}<i>.</i></h2></div><span className="heading-side">CAREER TIMELINE / 2020—NOW</span></div>
        <div className="experience-list"><div className="timeline-track" aria-hidden="true"/>{t.jobs.map((job,i)=><motion.article className="experience-item" key={job.company} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay:i*.08}}><div className="exp-number">0{i+1}</div><div className="exp-main"><div className="exp-top"><div><h3>{job.role}</h3><div className="company">{job.company} <span>· {job.place}</span></div></div><time>{job.date}</time></div><p>{job.desc}</p><div className="tag-row">{job.items.map((item:string)=><span key={item}>{item}</span>)}</div></div><ArrowUpRight className="exp-arrow" size={20}/></motion.article>)}</div>
      </section>

      <section id="skills" className="section-shell content-section skills-section">
        <div className="section-heading"><div><div className="section-kicker"><span>03</span>{t.skillTag}</div><h2>{t.skillTitle}<i>.</i></h2></div><p className="section-description">{t.skillIntro}</p></div>
        <div className="skill-grid">{t.skillGroups.map(([title,items],i)=>{const Icon=icons[i];return <motion.div className="skill-card" key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} whileHover={{y:-8,scale:1.015}} viewport={{once:true}} transition={{delay:i*.08,duration:.55}}><div className="skill-card-head"><span className="skill-icon"><Icon size={20}/></span><span>0{i+1}</span></div><h3>{title}</h3><ul>{Array.isArray(items) && items.map((item:string)=><li key={item}>{item}</li>)}</ul></motion.div>})}</div>
      </section>

      <section id="projects" className="section-shell content-section projects-section">
        <div className="section-heading"><div><div className="section-kicker"><span>04</span>{t.projectTag}</div><h2>{t.projectTitle}<i>.</i></h2></div><span className="heading-side">SELECTED CASES / 2022—2026</span></div>
        <div className="project-list roadmap-list">{t.projects.map(([num,title,client,desc,...tags])=><motion.article className="project-item roadmap-node" key={num} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} onMouseMove={(event)=>{if(shouldReduceMotion)return;const rect=event.currentTarget.getBoundingClientRect();const x=(event.clientX-rect.left)/rect.width;const y=(event.clientY-rect.top)/rect.height;event.currentTarget.style.setProperty("--tilt-x",`${(0.5-y)*5}deg`);event.currentTarget.style.setProperty("--tilt-y",`${(x-0.5)*7}deg`);event.currentTarget.style.setProperty("--glow-x",`${x*100}%`);event.currentTarget.style.setProperty("--glow-y",`${y*100}%`);}} onMouseLeave={(event)=>{event.currentTarget.style.removeProperty("--tilt-x");event.currentTarget.style.removeProperty("--tilt-y");event.currentTarget.style.removeProperty("--glow-x");event.currentTarget.style.removeProperty("--glow-y");}}><span className="project-num"><i aria-hidden="true"/>{num}</span><div className="project-info"><h3>{title}</h3><span className="project-client">{client}</span><p>{desc}</p><div className="tag-row">{tags.map(tag=><span key={tag}><strong>{tag}</strong></span>)}</div></div><ArrowUpRight className="project-arrow" size={22}/></motion.article>)}</div>
      </section>

      <section className="section-shell content-section education-section">
        <div className="section-kicker"><span>05</span>{t.eduTag}</div><div className="education-card"><div className="edu-icon"><GraduationCap size={26}/></div><div><h3>{t.degree}</h3><p>{t.branch} · {t.school}</p></div><time>{t.period}</time></div>
      </section>

      <section id="contact" className="contact-section section-shell">
        <div className="section-kicker"><span>06</span>{t.contactTag}</div><h2>{t.contactTitle}<br/><em>{t.contactAccent}</em></h2><p>{t.contactText}</p>
        <a className="contact-email" href="mailto:m.amiri82dev@gmail.com">m.amiri82dev@gmail.com <ArrowUpRight size={19}/></a>
        <div className="contact-details"><a href="tel:+989109070808"><Phone size={15}/> +98 910 907 0808</a><a href="https://github.com/ellwis" target="_blank" rel="noreferrer"><Github size={15}/> github.com/ellwis</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={15}/> LinkedIn</a></div>
      </section>
      <footer className="footer section-shell"><a className="brand" href="#home"><span className="brand-mark">M<span>.</span></span></a><span>© {new Date().getFullYear()} Mohammad Amiri. {t.footer}</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
