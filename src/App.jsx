import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Code2,
  GraduationCap,
  Menu,
  X,
} from 'lucide-react';
import DotField from './components/DotField';
import FlipCard from './components/FlipCard';
import SplashCursor from './components/SplashCursor';
import CircularCarousel from './components/CircularCarousel';
import FolderFloat from './components/FolderFloat';

const projects = [
  {
    number: '01',
    name: 'AirSense',
    subtitle: 'A new way to interact with your computer.',
    description:
      'Touchless gesture-control OS automation powered by MediaPipe hand tracking, PyAutoGUI and a custom TCP pipeline. No extra hardware—just a camera and a more intuitive way to get things done.',
    stack: 'Python · MediaPipe · Speech Recognition · TCP Sockets · Multithreading',
    tags: ['Hand Tracking', 'PyAutoGUI'],
    tone: 'lilac',
    glyph: '✳',
  },
  {
    number: '02',
    name: 'AgriTrend',
    subtitle: 'Useful signals for the people who grow our food.',
    description:
      'A farmer-focused app pairing CNN-based plant-disease detection from leaf images with an LSTM for real-time crop-price prediction, using cleaned mandi API data and pytest-validated tests.',
    stack: 'Python · TensorFlow · Flutter · Flask · Keras · REST APIs',
    tags: ['CNN', 'LSTM', 'Flutter', 'pytest'],
    tone: 'mint',
    glyph: '↗',
  },
  {
    number: '03',
    name: 'TraumaAID',
    subtitle: 'Clearer guidance when every second matters.',
    description:
      'An AI emergency trauma-triage concept combining computer vision and LLM reasoning to identify injuries, estimate severity and return structured guidance.',
    stack: 'FastAPI · React/Vite · CLIP · OpenRouter LLM · RAG',
    tags: ['Triage', 'LLM Reasoning', 'FastAPI', 'RAG'],
    tone: 'rose',
    glyph: '⌁',
  },
  {
    number: '04',
    name: 'ResQMesh',
    subtitle: 'A shared picture of the incident—even offline.',
    description:
      'An offline-first disaster-response platform where drones, cameras and phones share observations with a local host. The backend merges incoming data into one incident view for command teams.',
    stack: 'Offline-first architecture · Disaster response · Backend',
    tags: ['Offline-First', 'Drones', 'Incident Mapping'],
    tone: 'blue',
    glyph: '⌘',
  },
];

const experiences = [
  {
    company: 'Geniemode Global Pvt Ltd',
    short: 'Geniemode',
    role: 'Tech Intern',
    period: 'Dec 22, 2025–Jan 5, 2026',
    description: 'Completed a Tech Internship focused on strengthening technical skills through practical tasks and exposure to a professional work environment. The experience helped me grow my problem-solving ability, adaptability, and appreciation for collaboration and precision in technical projects.',
    reflection: 'I’m grateful to the Geniemode team for their guidance and support. The internship motivated me to keep learning and growing in the tech domain, and I look forward to applying these learnings in future opportunities.',
  },
  {
    company: 'BIT Mesra',
    short: 'BIT Mesra',
    role: 'Research Intern',
    period: '2026',
    projects: [
      {
        name: 'Van Mitra',
        description: 'Software + hardware system detecting wildlife intrusion in farmland across 16 animal species. Delivers real-time alerts with live footage, geofencing, and medical/financial aid modules.',
      },
      {
        name: 'Digital India Twin',
        description: 'AI immersive tourism that adapts to location, time, weather, festivals, language, and interests—with a 3D map, AR history, a 22+ language guide, and gamified exploration.',
      },
    ],
  },
  {
    company: 'Radisys India Limited',
    short: 'Radisys',
    role: 'Industrial Training Intern',
    description: 'Learned and practically applied concepts in 5G networks, computer networking, backend development, databases, and web technologies. The training covered 5G architecture and RACH, IP addressing, latency, TCP/UDP communication, DNS, ICMP, OSI/TCP-IP, SDLC, and software testing.',
    projects: [
      {
        name: '5G Network Monitoring & Diagnostic Dashboard',
        description: 'A functional monitoring and diagnostic platform that brought together the concepts learned during the internship.',
        features: [
          '5G network device monitoring, device-status tracking, and network alerts',
          'Network latency monitoring and visualization, with analytics and performance statistics',
          'Ping/ICMP, TCP, UDP, and DNS diagnostic tools',
          '5G User Equipment (UE) registration simulation',
          'Database integration to store and retrieve network data',
          'REST API communication between the frontend and backend',
        ],
        stack: 'Python · Flask · JavaScript · HTML · CSS · MySQL · REST APIs · Chart.js · Git · GitHub',
      },
    ],
    reflection: 'Building the dashboard let me learn a concept and put it into practice right away, showing how networking theory translates into a working application. Along the way, I strengthened my problem-solving, debugging, troubleshooting, analytical thinking, and project-development skills.',
    gratitude: 'Thank you to the Radisys India Limited team for making this a valuable learning experience. I’m grateful for what I learned and look forward to building on these skills in future projects.',
  },
  {
    company: 'Dream Merchants Club (VIT)',
    short: 'Dream Merchants',
    role: 'Design Head',
    period: '2025–2026',
    description: 'Served as Design Head from 2025 to 2026, helping create the posters needed to promote events and college fests at VIT. I worked with club members to shape visual ideas into clear, engaging event creatives and support consistent club branding.',
    reflection: 'The role strengthened my teamwork and collaboration, along with communication, time management, and adaptability. Coordinating with others and working toward event timelines taught me how to balance creative ideas with practical requirements.',
  },
];

const skillGroups = [
  {
    number: '01',
    name: 'Languages & core',
    items: ['Python', 'JavaScript', 'SQL', 'Data Structures & Algorithms'],
  },
  {
    number: '02',
    name: 'ML & computer vision',
    items: ['TensorFlow', 'Keras', 'MediaPipe', 'CLIP', 'CNN & LSTM', 'RAG', 'OpenRouter LLMs'],
  },
  {
    number: '03',
    name: 'Web & app',
    items: ['React/Vite', 'FastAPI', 'Flask', 'Flutter', 'REST APIs'],
  },
  {
    number: '04',
    name: 'Systems & networking',
    items: ['TCP Sockets', 'Multithreading', 'PyAutoGUI', 'Speech Recognition'],
  },
  {
    number: '05',
    name: 'Architecture & practice',
    items: ['Offline-first design', 'Backend development', 'pytest validation', 'Data cleaning & pipelines'],
  },
];

function SectionHeading({ index, eyebrow, title, accent }) {
  return (
    <div className="section-heading">
      <div className="section-kicker"><span>{index}</span><span className="kicker-line" />{eyebrow}</div>
      <h2>{title} <em>{accent}</em></h2>
    </div>
  );
}

function BackContent() {
  return (
    <div className="badge-back-content">
      <div className="badge-back-head">
        <div className="badge-monogram">PR</div>
        <div>
          <p className="badge-name">Prisha Rawat</p>
          <p className="badge-degree">B.Tech CSE · CGPA 8.97/10</p>
        </div>
      </div>
      <p className="badge-intro">Vellore Institute of Technology · 2024–2028<br />Building projects that solve real-life problems with engineering.</p>

      <div className="badge-mini-section">
        <p className="badge-label">RECOGNITION</p>
        <p><b>2nd place</b> · Sense Hackathon, 350+ teams</p>
        <p><b>Top 20 / 2,000</b> · Code2Create</p>
      </div>

      <div className="badge-mini-section badge-internships">
        <p className="badge-label">EXPERIENCE</p>
        <p><b>Geniemode Global</b> · Tech Intern <span>Dec ’25–Jan ’26</span></p>
        <p><b>BIT Mesra</b> · Research Intern <span>2026</span><br />Van Mitra wildlife-intrusion detection · Digital India Twin AI tourism</p>
        <p><b>Radisys</b> · Industrial Training <span>Networking · 5G</span></p>
      </div>

      <p className="badge-role"><span>ROLE</span> Design Head · Dream Merchants Club, VIT</p>

      <div className="badge-mini-section badge-chips-section">
        <p className="badge-label">TOOLKIT</p>
        <div className="badge-chips">
          {['Java', 'Python', 'C', 'C++', 'JavaScript', 'SQL', 'React Native', 'Flutter', 'Git', 'Docker', 'Figma', 'DSA', 'OOP', 'DBMS', 'OS'].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>

      <div className="badge-certs"><span className="badge-label">CERTS</span> Machine Learning · Advanced Learning Algorithms · Supervised ML</div>
      <div className="badge-back-footer"><span>VIT VELLORE</span><span>24BCE2545</span></div>
    </div>
  );
}

function Reveal({ children, className = '' }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function ExperienceCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = experiences[activeIndex];
  const carouselItems = experiences.map((experience) => ({
    title: experience.company,
    subtitle: experience.role,
    metadata: experience.period,
  }));

  return (
    <CircularCarousel
      items={carouselItems}
      activeIndex={activeIndex}
      onActiveIndexChange={setActiveIndex}
      preset="cylinder"
      intro="rise"
      cardWidth={220}
      aspectRatio={1}
      speed={14}
      captions={false}
      gap={25}
      tilt={-5}
      curve={1}
      perspective={2500}
      autoplay="drift"
      interval={3}
      direction="left"
      momentum={0.6}
      snap
      pauseOnHover
      focusOnClick
      draggable
      parallax={0.3}
      stretch={0.5}
      fadeColor="#071522"
      depthFade={0.55}
      innerShade={0.6}
      cornerRadius={12}
    >
      {({ isPaused }) => (
        <>
          <div className="experience-picker" role="group" aria-label="Choose a work experience">
            {experiences.map((experience, index) => (
              <button
                type="button"
                className={index === activeIndex ? 'experience-pick is-active' : 'experience-pick'}
                key={experience.company}
                aria-label={`Show ${experience.company}`}
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span><span>{experience.short}</span>
              </button>
            ))}
          </div>
          <article className="experience-card experience-detail" aria-live={isPaused ? 'polite' : 'off'} aria-atomic="true">
            <div className="experience-card-content">
              <div className="experience-role-meta"><span className={active.role === 'Design Head' ? 'experience-role-highlight' : undefined}>{active.role}</span>{active.period && <><i />{active.period}</>}</div>
              <h3>{active.company}</h3>
              {active.description && <p className="experience-description">{active.description}</p>}
              {active.projects && (
                <div className="experience-projects">
                  {active.projects.map((project) => (
                  <div className="experience-project" key={project.name}>
                    <h4>{project.name}</h4>
                    <p>{project.description}</p>
                    {project.features && <ul className="experience-feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>}
                    {project.stack && <p className="experience-project-stack"><strong>Tools & technologies</strong>{project.stack}</p>}
                  </div>
                ))}
              </div>
            )}
            {active.reflection && <p className="experience-follow-up">{active.reflection}</p>}
            {active.gratitude && <p className="experience-follow-up">{active.gratitude}</p>}
            </div>
          </article>
        </>
      )}
    </CircularCarousel>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.add('js-ready');
    const items = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      document.body.classList.remove('js-ready');
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell relative min-h-screen">
      <DotField
        gradientFrom="#153C54"
        gradientTo="#B7E4F0"
        dotRadius={1.5}
        dotSpacing={14}
        cursorRadius={240}
        bulgeStrength={0.6}
        glowRadius={160}
        pattern="grid"
        glowColor="#E8F7FB"
        gradientAngle={135}
        twist={0}
        glowIntensity={0.8}
        baseOpacity={0.55}
        waveAmplitude={0}
        speed={1}
        sparkle={false}
        holdToZoom
        intro
        lightMode={false}
      />
      <SplashCursor
        rainbow={false}
        size={1}
        force={1}
        swirl={3}
        trail={1}
        clickSplash
        colorSpeed={1}
        intensity={1}
        momentum={1}
        shading={1}
        glow={0}
        quality="high"
        intro
        contained={false}
      />

      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar">
        <div className="nav-inner">
          <a className="wordmark" href="#home" aria-label="Prisha Rawat home" onClick={closeMenu}>
            <span className="wordmark-mark">P<span>R</span><i /></span>
            <span>Prisha Rawat</span>
          </a>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <nav className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Primary navigation">
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#contact" className="nav-contact" onClick={closeMenu}>Contact <ArrowUpRight size={13} /></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <Reveal>
              <p className="eyebrow"><span className="status-dot" /> COMPUTER SCIENCE & ENGINEERING <span className="eyebrow-divider">/</span> VIT VELLORE</p>
              <h1>Prisha <em>Rawat</em><span className="title-period">.</span></h1>
              <div className="hero-quote">
                <span className="quote-mark">“</span>
                <p>Technology is best when it brings people together and makes a difference.</p>
                <span className="quote-credit">— Matt Mullenweg</span>
              </div>
              <p className="hero-intro">A curious builder, learning by making. I turn simple ideas into thoughtful technology for real-world problems.</p>
              <div className="hero-meta"><span><GraduationCap size={15} /> B.Tech CSE · 2024–2028</span><i /> Vellore Institute of Technology</div>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={16} /></a>
                <a className="button button-quiet" href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
              </div>
            </Reveal>
          </div>

          <Reveal className="hero-card-wrap">
            <div className="lanyard" aria-hidden="true"><span className="lanyard-loop" /><span className="lanyard-strap" /><span className="lanyard-clip"><i /></span></div>
            <FlipCard
              front={<div className="badge-front"><img className="badge-portrait-main" src="/prisha.webp" alt="Prisha Rawat" /><div className="badge-photo-shade" /><div className="badge-slot" /><div className="badge-front-copy"><p className="badge-front-name">PRISHA RAWAT</p><p className="badge-front-sub">B.Tech CSE <span>|</span> VIT Vellore</p><span className="open-badge"><i /> Open to opportunities</span><span className="badge-scribble">Prisha</span><span className="badge-barcode" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></span></div></div>}
              back={<BackContent />}
              axis="y"
              flipOnClick
              draggable
              dragDistance={0}
              tilt
              tiltMax={12}
              glare
              glareOpacity={0.22}
              hoverScale={1.03}
              perspective={1100}
              stiffness={170}
              damping={20}
              width={300}
              height={400}
              radius={22}
              background="#102839"
              color="#edf7fa"
              shadow
              shadowColor="#000000"
              shadowOpacity={0.45}
              onFlipChange={flipped => console.log(flipped)}
            />
            <p className="card-hint">Tap / click to flip</p>
          </Reveal>

          <a className="hero-scroll" href="#about" aria-label="Scroll to about section"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
          <div className="hero-index" aria-hidden="true"><span>01</span> / 06</div>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <Reveal className="about-layout">
            <div className="about-title-col">
              <SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title="Build to" accent="understand." />
              <div className="about-annotation"><span className="annotation-mark">↘</span><span>Curiosity, meet<br />implementation.</span></div>
            </div>
            <div className="about-body">
              <p className="about-lead">I believe the best way to learn technology is to build with it.</p>
              <p>I’m fascinated by how a simple idea, well executed, becomes a solution to a real-world problem. I experiment, challenge conventional approaches and bring ideas to life; coding is about understanding problems and finding better ways.</p>
              <p>I explore, build, break, learn and build again—treating every project as a chance to go beyond the classroom and create purposeful solutions.</p>
              <div className="education-card">
                <div className="education-icon"><GraduationCap size={20} /></div>
                <div><span className="education-label">CURRENTLY LEARNING AT</span><p>B.Tech Computer Science & Engineering</p><span className="education-school">Vellore Institute of Technology <i>·</i> 2024–2028</span></div>
                <ArrowUpRight className="education-arrow" size={16} />
              </div>
            </div>
          </Reveal>
        </section>

        <section className="experience section-wrap section-pad" id="experience">
          <Reveal>
            <div className="experience-heading-row">
              <SectionHeading index="02" eyebrow="WHERE I’VE LEARNED BY DOING" title="Work" accent="experience." />
              <p className="section-aside">Engineering, research, networks<br />and a little design along the way.</p>
            </div>
            <ExperienceCarousel />
          </Reveal>
        </section>

        <section className="projects section-wrap section-pad" id="projects">
          <Reveal>
            <div className="projects-heading-row">
              <SectionHeading index="03" eyebrow="SELECTED WORK" title="Ideas into" accent="impact." />
              <p className="section-aside">A few things I’ve built<br />and learned along the way.</p>
            </div>
            <FolderFloat
              items={projects.map((project) => project.name)}
              label="My projects"
              sublabel={`${projects.length} projects`}
              trigger="hover"
              closeOnSelect
              physics
              drift={0.5}
              folderColor="#173347"
              frontColor="#21465b"
              paperColor="#e9f4f8"
              itemColor="#e9f4f8"
              itemTextColor="#102432"
              labelColor="#f0f8fb"
              width={260}
              height={154}
              radius={14}
              onSelect={(_, index) => document.getElementById(`project-${String(index + 1).padStart(2, '0')}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            />
            <div className="project-grid">
              {projects.map((project) => (
                <article className={`project-card project-${project.tone}`} id={`project-${project.number}`} key={project.number}>
                  <div className="project-card-top"><span className="project-number">{project.number} <i /> FEATURED PROJECT</span><span className="project-glyph" aria-hidden="true">{project.glyph}</span></div>
                  <div className="project-title-line"><h3>{project.name}</h3><ArrowUpRight size={17} className="project-arrow" /></div>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-description">{project.description}</p>
                  <p className="project-stack">{project.stack}</p>
                  <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-bottom-rule"><span /></div>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="skills section-wrap section-pad" id="skills">
          <Reveal>
            <div className="skills-heading-row">
              <SectionHeading index="04" eyebrow="TOOLS I WORK WITH" title="My creative" accent="toolkit." />
              <div className="skills-intro"><Code2 size={17} /><span>Tools change. The fun is<br />in learning how to use them.</span></div>
            </div>
            <div className="skills-list">
              {skillGroups.map((group) => (
                <div className="skill-row" key={group.number}>
                  <div className="skill-row-title"><span>{group.number}</span><h3>{group.name}</h3></div>
                  <div className="skill-pills">{group.items.map((item) => <span className="skill-pill" key={item}>{item}</span>)}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="contact section-wrap section-pad" id="contact">
          <Reveal className="contact-panel">
            <div className="contact-ornament" aria-hidden="true"><span /><span /><span /></div>
            <div className="section-kicker"><span>05</span><span className="kicker-line" />OPEN CHANNEL</div>
            <h2>Have an idea?<br /><em>Let’s make it matter.</em></h2>
            <p>Always open to talking about projects, ideas and building things that make a difference.</p>
            <a className="button button-primary contact-button" href="mailto:?subject=Let%E2%80%99s%20build%20something%20meaningful">Start a conversation <ArrowUpRight size={16} /></a>
            <span className="contact-note">Your email app will open a draft—add your preferred contact details.</span>
          </Reveal>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="footer-signature" href="#home">Made with curiosity <span>✳</span></a>
        <span>© {new Date().getFullYear()} Prisha Rawat</span>
        <a href="#home" className="back-top">Back to top <ArrowRight size={13} /></a>
      </footer>
    </div>
  );
}
