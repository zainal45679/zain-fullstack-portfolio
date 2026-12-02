'use client';

import { motion, useScroll, useTransform, AnimatePresence, useAnimationFrame, useMotionValue, Variants } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { 
  SiMongodb, 
  SiExpress, 
  SiReact, 
  SiNodedotjs, 
  SiNextdotjs,
  SiFigma,
  SiJavascript,
  SiPython,
  SiWordpress,
  SiGithub,
  SiTailwindcss,
  SiWhatsapp,
  SiGmail,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiPostgresql,
  SiPostman,
  SiStripe,
  SiPandas
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { MdDesignServices, MdPhone } from "react-icons/md";
import { VscVscode } from "react-icons/vsc";

// Custom SVGs for tools not in react-icons
const ClaudeIcon = ({ className, color }: { className?: string, color?: string }) => (
  <svg role="img" viewBox="0 0 24 24" width="1em" height="1em" fill={color || "currentColor"} className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z"/>
  </svg>
);

const AntigravityIcon = ({ className, color }: { className?: string, color?: string }) => (
  <svg role="img" viewBox="0 0 24 24" width="1em" height="1em" fill={color || "currentColor"} className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"/>
  </svg>
);

// Icons for marquee
const tools = [
  "Next.js", "React.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL", 
  "Tailwind CSS", "TypeScript", "JavaScript", "Python", 
  "Adobe Illustrator", "Adobe InDesign", "Photoshop", "Premiere Pro",
  "Claude", "Antigravity"
];

// Duplicate for infinite marquee effect
const marqueeItems = [...tools, ...tools, ...tools];

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

function InfiniteMarquee({ children, speed = 10, direction = -1 }: { children: React.ReactNode, speed?: number, direction?: number }) {
  const baseX = useMotionValue(0);
  const x = useTransform(baseX, (v) => `${v}%`);
  
  useAnimationFrame((t, delta) => {
    let moveBy = direction * speed * (delta / 1000);
    baseX.set(wrap(-50, 0, baseX.get() + moveBy));
  });

  return (
    <div style={{ overflow: "hidden", display: "flex", width: "100%", padding: '20px 0' }}>
      <motion.div
        style={{ x, display: "flex", width: "max-content", cursor: "grab" }}
        whileTap={{ cursor: "grabbing" }}
        onPan={(e, info) => {
          baseX.set(wrap(-50, 0, baseX.get() + (info.delta.x / window.innerWidth) * 50));
        }}
      >
        <div style={{ display: 'flex' }}>
          {children}
          {children}
          {children}
          {children}
        </div>
        <div style={{ display: 'flex' }}>
          {children}
          {children}
          {children}
          {children}
        </div>
      </motion.div>
    </div>
  );
}

// Stagger animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, type: "spring" } }
};

const rowVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3
    }
  }
};

const cardVariantsLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, type: "spring", bounce: 0.2 } }
};

const cardVariantsRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, type: "spring", bounce: 0.2 } }
};

const dotVariants: Variants = {
  hidden: { scale: 0, opacity: 0, x: "-50%", y: "-50%" },
  visible: { scale: 1, opacity: 1, x: "-50%", y: "-50%", transition: { type: "spring", stiffness: 300, damping: 20 } }
};

const StoryExperience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const firstDotRef = useRef<HTMLDivElement>(null);
  const lastDotRef = useRef<HTMLDivElement>(null);
  const [lineStyles, setLineStyles] = useState({ top: 0, height: 0, opacity: 0 });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"]
  });

  useEffect(() => {
    const updateLine = () => {
      if (ref.current && firstDotRef.current && lastDotRef.current) {
        const wrapperRect = ref.current.getBoundingClientRect();
        const firstDotRect = firstDotRef.current.getBoundingClientRect();
        const lastDotRect = lastDotRef.current.getBoundingClientRect();

        const topOffset = (firstDotRect.top - wrapperRect.top) + (firstDotRect.height / 2);
        const bottomOffset = (lastDotRect.top - wrapperRect.top) + (lastDotRect.height / 2);
        const height = bottomOffset - topOffset;

        setLineStyles({
          top: topOffset,
          height: height,
          opacity: 1
        });
      }
    };

    updateLine();
    
    const resizeObserver = new ResizeObserver(() => {
      updateLine();
    });
    
    if (ref.current) {
      resizeObserver.observe(ref.current);
    }
    window.addEventListener('resize', updateLine);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateLine);
    };
  }, []);
  
  return (
    <div id="experience" style={{ backgroundColor: '#ffffff', width: '100%', overflow: 'hidden' }}>
      
      {/* Section Header */}
      <div className="container experience-header" style={{ maxWidth: '1400px', padding: '24px 48px 0 48px' }}>
        <div className="approach-top-bar" style={{ color: '#111', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '24px', marginBottom: '24px' }}>
          <div className="approach-label">
            <div className="approach-label-square" style={{ backgroundColor: '#111' }}></div>
            Experience & Journey
          </div>
          <div>(CQ® — 03)</div>
          <div>©2026</div>
        </div>
      </div>

      <div className="timeline-wrapper" ref={ref}>
        {/* Animated Center Line */}
        <motion.div 
          className="timeline-center-line"
          style={{ 
            x: "-50%", 
            originY: 0, 
            scaleY: useTransform(scrollYProgress, [0.1, 0.9], [0, 1]),
            top: lineStyles.top ? `${lineStyles.top}px` : '150px',
            height: lineStyles.height ? `${lineStyles.height}px` : 'auto',
            bottom: lineStyles.height ? 'auto' : '150px',
            opacity: lineStyles.opacity
          }}
        ></motion.div>
        
        {[
          {
            side: "left",
            date: "Oct 2025 – Nov 2026",
            title: "AI Powered Full-Stack Developer",
            company: "Urbanhub Innovations",
            desc: "Owned Cue Eats, an end-to-end restaurant management platform, as sole developer across architecture and delivery. Contributed to Cue FMS, client web apps, LLM integration, prompt engineering, and AI-driven automation.",
            tools: ["React.js", "Laravel", "Inertia.js", "Node.js", "MySQL", "LLM Integration", "Prompt Engineering"],
          },
          {
            side: "right",
            date: "Apr 2025 – Oct 2025",
            title: "MERN Stack Developer Intern",
            company: "Urbanhub Innovations",
            desc: "Developed full-stack applications with the MERN Stack and Next.js, building responsive React.js interfaces and Node.js/Express.js REST APIs. Designed MongoDB databases and implemented JWT/OAuth authentication.",
            tools: ["MongoDB", "Express.js", "React.js", "Node.js", "Next.js", "JWT / OAuth"],
          },
          {
            side: "left",
            date: "Jan 2025 – Apr 2025",
            title: "Freelance Full-Stack Developer",
            company: "Self-Employed",
            desc: "Delivered 3–4 responsive client websites and web applications using the MERN Stack and Next.js, including e-commerce product listings and custom shopping carts.",
            tools: ["Next.js", "React.js", "Node.js", "MongoDB"],
          },
          {
            side: "right",
            date: "Jan 2025 – Jun 2025",
            title: "Data Science Intern",
            company: "Datamites",
            desc: "Performed data analysis, cleaning, and visualization using Python on real-world datasets.",
            tools: ["Python", "Pandas", "Data Analysis"],
          },
        ].map((exp, idx, arr) => {
          const isLeft = exp.side === "left";
          const dotRef = idx === 0 ? firstDotRef : idx === arr.length - 1 ? lastDotRef : undefined;
          const content = (
            <motion.div
              className="timeline-content"
              variants={isLeft ? cardVariantsLeft : cardVariantsRight}
            >
              <div className="timeline-date">{exp.date}</div>
              <div className="timeline-title">{exp.title}</div>
              <div className="timeline-company">{exp.company}</div>
              <div className="timeline-desc">{exp.desc}</div>
              <div className="timeline-tools">
                {exp.tools.map((tool) => (
                  <span key={tool} className="timeline-tool-badge">{tool}</span>
                ))}
              </div>
            </motion.div>
          );
          const dot = (
            <motion.div className="timeline-dot-center" ref={dotRef} variants={dotVariants}></motion.div>
          );
          const empty = <div className="timeline-empty"></div>;

          return (
            <motion.div
              key={`${exp.title}-${exp.date}`}
              className={`timeline-row ${exp.side}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={rowVariants}
            >
              {isLeft ? (
                <>
                  {content}
                  {dot}
                  {empty}
                </>
              ) : (
                <>
                  {empty}
                  {dot}
                  {content}
                </>
              )}
            </motion.div>
          );
        })}

      </div>
    </div>
  );
};
const Typewriter = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState("");
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, [text]);

  return (
    <div style={{ position: 'relative' }}>
      {/* Invisible spacer to prevent layout shift */}
      <p 
        style={{ color: 'transparent', fontWeight: 500, fontSize: '1.25rem', lineHeight: 1.5, letterSpacing: '0.01em', margin: 0, fontFamily: "'Courier New', Courier, monospace", userSelect: 'none' }} 
        aria-hidden="true"
      >
        {text}_
      </p>
      
      {/* Actual animated typing text */}
      <p style={{ position: 'absolute', top: 0, left: 0, color: 'white', fontWeight: 500, fontSize: '1.25rem', lineHeight: 1.5, letterSpacing: '0.01em', margin: 0, fontFamily: "'Courier New', Courier, monospace" }}>
        {displayedText}
        <motion.span 
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ repeat: Infinity, duration: 1, times: [0, 0.5, 0.5, 1] }}
          style={{ marginLeft: '4px', fontWeight: 800 }}
        >
          _
        </motion.span>
      </p>
    </div>
  );
};


export default function Home() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Custom cursor state
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const projectsTrackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateProjectScrollState = () => {
    const el = projectsTrackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateProjectScrollState();
    window.addEventListener('resize', updateProjectScrollState);
    return () => window.removeEventListener('resize', updateProjectScrollState);
  }, []);

  const slideProjects = (direction: -1 | 1) => {
    const el = projectsTrackRef.current;
    if (!el) return;
    const firstCard = el.querySelector('.about-img-card') as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 20 : el.clientWidth / 3;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const rotateBg = useTransform(scrollYProgress, [0, 1], [0, 180]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const res = await fetch('https://formsubmit.co/ajax/zainal45679@gmail.com', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: "New Message from Portfolio Website!"
        })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage('Failed to send message');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <main className="page-wrapper" onMouseLeave={() => setIsHovering(false)}>
      {/* Custom Cursor */}
      <motion.div 
        className={`custom-cursor ${isHovering ? 'hovering' : ''}`}
        animate={{ x: mousePosition.x, y: mousePosition.y }}
        transition={{ type: "tween", ease: "backOut", duration: 0.15 }}
      />
      
      <div className="hero-top-border"></div>
      
      {/* 1. HERO SECTION (Full Screen Image) */}
      <section 
        className="hero-section section bg-black" 
        style={{ 
          display: 'flex', 
          flexDirection: 'column',
          minHeight: '100vh', 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          padding: 0
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.6) 100%), linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 40%, rgba(0,0,0,0.8) 100%)', zIndex: 0 }}></div>
        
        {/* Navigation Layer */}
        <nav className="hero-nav">
          <div className="hero-logo" style={{ zIndex: 100 }}>
            Zain<span style={{ color: 'var(--accent-orange)' }}>*</span>
          </div>
          
          <div 
            className="mobile-menu-btn" 
            style={{ display: 'none', fontSize: '2rem', fontWeight: 300, zIndex: 100, transform: isMobileMenuOpen ? 'rotate(45deg)' : 'none', transition: 'transform 0.3s' }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            +
          </div>

          <div className="hero-links">
            <Link href="#home" className="hero-link">Home<sup>01</sup></Link>
            <Link href="#about" className="hero-link">About<sup>02</sup></Link>
            <Link href="#projects" className="hero-link">Work<sup>03</sup></Link>
            <Link href="#experience" className="hero-link">Exp<sup>04</sup></Link>
            <Link href="#contact" className="hero-link">Contact<sup>05</sup></Link>
          </div>
          
          <Link href="#contact" className="hero-btn-contact hide-on-mobile" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
            <span className="btn-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </span>
            Get in touch
          </Link>
          
          {/* Mobile Fullscreen Menu Overlay */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  width: '100vw',
                  height: '100vh',
                  backgroundColor: '#000000',
                  zIndex: 50,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  justifyContent: 'flex-start',
                  paddingTop: '80px',
                  paddingRight: '24px',
                  gap: '16px'
                }}
              >
                <Link href="#home" className="hero-link" style={{ fontSize: '1rem' }} onClick={() => setIsMobileMenuOpen(false)}>Home<sup>01</sup></Link>
                <Link href="#about" className="hero-link" style={{ fontSize: '1rem' }} onClick={() => setIsMobileMenuOpen(false)}>About<sup>02</sup></Link>
                <Link href="#projects" className="hero-link" style={{ fontSize: '1rem' }} onClick={() => setIsMobileMenuOpen(false)}>Work<sup>03</sup></Link>
                <Link href="#experience" className="hero-link" style={{ fontSize: '1rem' }} onClick={() => setIsMobileMenuOpen(false)}>Exp<sup>04</sup></Link>
                <Link href="#contact" className="hero-link" style={{ fontSize: '1rem' }} onClick={() => setIsMobileMenuOpen(false)}>Contact<sup>05</sup></Link>
                <Link href="#contact" className="hero-btn-contact" onClick={() => setIsMobileMenuOpen(false)} style={{ marginTop: '10px', display: 'inline-flex', fontSize: '0.9rem', padding: '10px 16px' }}>
                  Get in touch
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Content Layer */}
        <div className="hero-content-layer">
          
          {/* Bottom Left: Huge Text */}
          <div className="hero-bottom-left">
            <div className="hero-copyright">©2026</div>
            <div className="hero-huge-text">
              Zain<br />al Faisal<span style={{ color: 'var(--accent-orange)' }}>*</span>
            </div>
          </div>
          
          {/* Middle Right: Intro Text */}
          <div className="hero-right-content">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px' }}>
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
            <Typewriter text="Hi, I am Zain® I'm a Full Stack Developer and highly talented Designer with experience in the MERN Stack, UI/UX, and Adobe Creative Cloud." />
          </div>
          
          {/* Bottom Right: CV Button */}
          <div className="hero-bottom-right">
            <a 
              href="/images/projects/Zain_CV.pdf" 
              download 
              className="hero-btn-contact"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <span className="btn-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <polyline points="19 12 12 19 5 12"></polyline>
                </svg>
              </span>
              Download CV
            </a>
          </div>

        </div>
      </section>      {/* 2. ABOUT & PROJECTS UNIFIED SECTION */}
      <section className="about-section" id="about">
        <div className="about-content-wrapper">
          
          <motion.div 
            className="approach-top-bar" 
            style={{ borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '24px', marginBottom: '24px' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="approach-label">
              <div className="approach-label-square" style={{ backgroundColor: '#111' }}></div>
              Hey, Just An Intro
            </div>
            <div>(CQ® — 01)</div>
            <div>©2026</div>
          </motion.div>
          
          <motion.div 
            className="about-top-grid"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            {/* Empty column to keep the text pushed to the right, matching previous layout */}
            <div className="hide-on-mobile"></div>
            
            <div>
              <div className="about-huge-text">
                A Full Stack Developer in Kerala, crafting scalable backends and dynamic interfaces.®
              </div>
              
              <div className="about-buttons-container">
                <Link href="#contact" className="about-btn" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
                  <span className="btn-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </span>
                  Get in touch
                </Link>
                
                <a href="/images/projects/Zain_CV.pdf" download className="about-btn show-on-mobile" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
                  <span className="btn-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                  </span>
                  Download CV
                </a>
              </div>
            </div>
          </motion.div>
          
          <div className="about-columns-grid">
            <motion.div 
              className="about-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <h3>Robust Engineering</h3>
              <p>I specialize in transforming complex requirements into scalable MERN stack applications. With expertise in Next.js, Node.js, and MongoDB, my code is designed for performance and reliability.</p>
            </motion.div>
            <motion.div 
              className="about-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3>Beautiful Design</h3>
              <p>I am not just a coder—I am also a designer. I leverage tools like Adobe Illustrator, InDesign, and Photoshop to create visually stunning interfaces, bridging the gap between design and engineering.</p>
            </motion.div>
          </div>
          
          <div className="projects-header-row hide-on-mobile" id="projects">
            <div className="projects-heading" style={{ marginBottom: 0 }}>
              Selected Projects
            </div>
            <div className="projects-carousel-controls">
              <button
                type="button"
                aria-label="Previous projects"
                className="projects-nav-btn"
                onClick={() => slideProjects(-1)}
                disabled={!canScrollPrev}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12"></line>
                  <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next projects"
                className="projects-nav-btn"
                onClick={() => slideProjects(1)}
                disabled={!canScrollNext}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          </div>
          
          <motion.div 
            className="approach-top-bar show-on-mobile" 
            style={{ color: '#111', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '24px', marginBottom: '40px' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="approach-label">
              Selected Projects
            </div>
            <div>(CQ® — 02)</div>
            <div>©2026</div>
          </motion.div>
          <div
            className="about-images-grid"
            ref={projectsTrackRef}
            onScroll={updateProjectScrollState}
          >
            {[
              {
                title: "CUE EATS",
                href: "/projects/cue-eats",
                image: "/images/projects/cue-eats.jpg",
                hoverImage: "/images/projects/cue-eats-hover.jpg",
                desc: "End-to-end restaurant management platform built with Laravel, Inertia.js, React, and MySQL featuring RBAC, purchasing, and inventory.",
              },
              {
                title: "FIELDMATE",
                href: "/projects/fieldmate",
                image: "/images/projects/fieldmate.jpg",
                hoverImage: "/images/projects/fieldmate-hover.jpg",
                desc: "Sales force management platform with 4 role-based portals, GPS-stamped visit logging, order automation, and target analytics.",
              },
              {
                title: "CHASMA OPTICALS",
                href: "/projects/opticals",
                image: "/images/projects/optical-1.jpg",
                hoverImage: "/images/projects/hover-1.jpg",
                desc: "A full-stack ecommerce platform for eyewear, featuring virtual try-ons and inventory management.",
              },
              {
                title: "ZTITCH ECOMMERCE",
                href: "/projects/ztitch",
                image: "/images/projects/ztitch.jpg",
                hoverImage: "/images/projects/hover-2.jpg",
                desc: "A custom tailoring ecommerce solution with detailed measurement configurations and dynamic cart.",
              },
              {
                title: "BRANDING",
                href: "/projects/branding",
                image: "/images/projects/thumbnail-1.jpg",
                hoverImage: "/images/projects/gallery1.jpg",
                desc: "Complete A-Z brand identity design including logo conceptualization, letterheads, and brand guidelines.",
              },
            ].map((project, idx) => (
              <motion.div
                key={project.href}
                className="about-img-card"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: Math.min(idx, 2) * 0.15 }}
              >
                <img src={project.image} alt={project.title} />
                <img src={project.hoverImage} alt={`${project.title} Hover`} className="hover-img" />
                <Link href={project.href} className="project-overlay">
                  <div className="project-top-row">
                    <div className="project-title">{project.title}</div>
                    <div className="project-arrow">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </div>
                  </div>
                  <div className="project-desc">{project.desc}</div>
                </Link>
              </motion.div>
            ))}
          </div>
          
          {/* Scrolling Marquees */}
          <div style={{ width: '100%', borderTop: '1px solid rgba(0,0,0,0.1)' }}>
            <InfiniteMarquee speed={0.5} direction={-1}>
              <div className="about-logo-strip">
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <SiMongodb size={24} color="#47A248" /> MongoDB
                </div>
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center', fontWeight: 'bold' }}>
                  <SiExpress size={24} /> Express.js
                </div>
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <SiReact size={24} color="#61DAFB" /> React
                </div>
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <SiNodedotjs size={24} color="#339933" /> Node.js
                </div>
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <SiNextdotjs size={24} /> Next.js
                </div>
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <SiJavascript size={24} color="#F7DF1E" /> JavaScript
                </div>
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <SiPython size={24} color="#3776AB" /> Python
                </div>
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <SiWordpress size={24} color="#21759B" /> WordPress
                </div>
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <SiGithub size={24} /> GitHub
                </div>
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <SiTailwindcss size={24} color="#06B6D4" /> Tailwind CSS
                </div>
              </div>
            </InfiniteMarquee>
          </div>
          
          <div style={{ width: '100%', borderTop: '1px solid rgba(0,0,0,0.1)', borderBottom: '1px solid rgba(0,0,0,0.1)', marginBottom: '20px' }}>
            <InfiniteMarquee speed={0.5} direction={1}>
              <div className="about-logo-strip">
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <div style={{width:'24px',height:'24px',backgroundColor:'#330000',color:'#FF9A00',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'bold',fontSize:'12px',borderRadius:'4px'}}>Ai</div> Illustrator
                </div>
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <div style={{width:'24px',height:'24px',backgroundColor:'#001E36',color:'#31A8FF',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'bold',fontSize:'12px',borderRadius:'4px'}}>Ps</div> Photoshop
                </div>
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <div style={{width:'24px',height:'24px',backgroundColor:'#49021F',color:'#FF3366',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'bold',fontSize:'12px',borderRadius:'4px'}}>Id</div> InDesign
                </div>
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <SiFigma size={24} color="#F24E1E" /> Figma
                </div>
                <div className="about-logo-item" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <MdDesignServices size={24} /> UI/UX Design
                </div>
              </div>
            </InfiniteMarquee>
          </div>
          
        </div>
      </section>

      {/* 3. APPROACH STYLE SECTION */}
      <section className="approach-section" id="approach">
        <div className="container" style={{ maxWidth: '1400px' }}>
          
          <motion.div 
            className="approach-top-bar"
            style={{ color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '24px', marginBottom: '40px' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="approach-label">
              <div className="approach-label-square" style={{ backgroundColor: 'var(--accent-orange)' }}></div>
              Approach Style
            </div>
            <div>(CQ® — 02)</div>
            <div>©2026</div>
          </motion.div>
          
          <div className="approach-cards-grid">
            {/* Card 1 */}
            <motion.div 
              className="approach-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <div className="approach-card-top">
                <div className="approach-card-number">01</div>
                <div className="approach-card-dots">
                  <div className="approach-dot active"></div>
                  <div className="approach-dot"></div>
                  <div className="approach-dot"></div>
                </div>
              </div>
              <div>
                <div className="approach-card-title">
                  <div className="approach-label-square"></div>
                  Strategy & Planning
                  <span className="approach-badge">FREE</span>
                </div>
                <div className="approach-card-desc">
                  We start by understanding your vision and business goals. Through in-depth research and strategic planning, we define the core structure and key elements needed for your project.
                </div>
              </div>
            </motion.div>
            
            {/* Card 2 */}
            <motion.div 
              className="approach-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <div className="approach-card-top">
                <div className="approach-card-number">02</div>
                <div className="approach-card-dots">
                  <div className="approach-dot"></div>
                  <div className="approach-dot active"></div>
                  <div className="approach-dot"></div>
                </div>
              </div>
              <div>
                <div className="approach-card-title">
                  <div className="approach-label-square"></div>
                  Design & Development
                </div>
                <div className="approach-card-desc">
                  Our team crafts a visually stunning and functional design that aligns with your brand. We focus on responsive layouts, and high-performance development to ensure a smooth experience.
                </div>
              </div>
            </motion.div>
            
            {/* Card 3 */}
            <motion.div 
              className="approach-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <div className="approach-card-top">
                <div className="approach-card-number">03</div>
                <div className="approach-card-dots">
                  <div className="approach-dot"></div>
                  <div className="approach-dot"></div>
                  <div className="approach-dot active"></div>
                </div>
              </div>
              <div>
                <div className="approach-card-title">
                  <div className="approach-label-square"></div>
                  Launch & Growth
                </div>
                <div className="approach-card-desc">
                  Once everything is tested and refined, we launch your project with precision. Post-launch, we provide ongoing support, updates, and strategies to help you scale and maximize results.
                </div>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            className="approach-bottom-grid"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            {/* Removed Contact now button as requested */}
            <div className="hide-on-mobile"></div>
            
            <div className="approach-list">
              <div className="approach-list-item">
                <div className="approach-list-marker"></div>
                <span>Strategy</span>
                <span>25%</span>
              </div>
              <div className="approach-list-item">
                <div className="approach-list-marker"></div>
                <span>Design</span>
                <span>60%</span>
              </div>
              <div className="approach-list-item">
                <div className="approach-list-marker"></div>
                <span>Launch</span>
                <span>100%</span>
              </div>
            </div>
          </motion.div>
          
        </div>
      </section>

      {/* 5. TOOLS & KNOWLEDGE SECTION (TIMELINE) */}
      <StoryExperience />

      {/* SKILLS SECTION */}
      <section className="skills-section" id="skills">
        <div className="container" style={{ maxWidth: '1400px', paddingLeft: '48px', paddingRight: '48px' }}>
          <div className="approach-top-bar" style={{ color: '#aaa', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '24px', marginBottom: '40px' }}>
            <div className="approach-label" style={{ color: '#fff' }}>
              <div className="approach-label-square" style={{ backgroundColor: 'var(--accent-orange)' }}></div>
              Technical Arsenal
            </div>
            <div>(CQ® — 04)</div>
            <div>©2026</div>
          </div>

          <div className="skills-desktop-grid">
            
            {/* Section 1 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h3 className="skills-heading">
                Frontend
              </h3>
              <div className="skills-list">
                <div className="skill-item"><SiHtml5 className="skill-icon" color="#E34F26" /> HTML</div>
                <div className="skill-item"><SiCss className="skill-icon" color="#1572B6" /> CSS</div>
                <div className="skill-item"><SiJavascript className="skill-icon" color="#F7DF1E" /> JavaScript</div>
                <div className="skill-item"><SiTypescript className="skill-icon" color="#3178C6" /> TypeScript</div>
                <div className="skill-item"><SiNextdotjs className="skill-icon" color="#fff" /> Next.js</div>
                <div className="skill-item"><SiReact className="skill-icon" color="#61DAFB" /> React.js</div>
                <div className="skill-item"><SiTailwindcss className="skill-icon" color="#06B6D4" /> Tailwind CSS</div>
                <div className="skill-item"><SiBootstrap className="skill-icon" color="#7952B3" /> Bootstrap</div>
              </div>
            </motion.div>

            {/* Section 2 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <h3 className="skills-heading">
                Backend & DB
              </h3>
              <div className="skills-list">
                <div className="skill-item"><SiPython className="skill-icon" color="#3776AB" /> Python</div>
                <div className="skill-item"><SiNodedotjs className="skill-icon" color="#339933" /> Node.js</div>
                <div className="skill-item"><SiExpress className="skill-icon" color="#fff" /> Express.js</div>
                <div className="skill-item"><SiMongodb className="skill-icon" color="#47A248" /> MongoDB</div>
                <div className="skill-item"><SiPostgresql className="skill-icon" color="#336791" /> PostgreSQL</div>
                <div className="skill-item"><div className="custom-icon" style={{backgroundColor:'#003B57'}}>SQL</div> SQL</div>
              </div>
            </motion.div>

            {/* Section 3 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <h3 className="skills-heading">
                Design & CMS
              </h3>
              <div className="skills-list">
                <div className="skill-item"><SiFigma className="skill-icon" color="#F24E1E" /> Figma</div>
                <div className="skill-item"><div className="custom-icon" style={{backgroundColor:'#330000',color:'#FF9A00'}}>Ai</div> Illustrator</div>
                <div className="skill-item"><div className="custom-icon" style={{backgroundColor:'#001E36',color:'#31A8FF'}}>Ps</div> Photoshop</div>
                <div className="skill-item"><div className="custom-icon" style={{backgroundColor:'#49021F',color:'#FF3366'}}>Id</div> InDesign</div>
                <div className="skill-item"><div className="custom-icon" style={{backgroundColor:'#00005d',color:'#9999ff'}}>Pr</div> Premiere Pro</div>
                <div className="skill-item"><SiWordpress className="skill-icon" color="#21759B" /> WordPress</div>
              </div>
            </motion.div>

            {/* Section 4 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <h3 className="skills-heading">
                Tools
              </h3>
              <div className="skills-list">
                <div className="skill-item"><SiGithub className="skill-icon" color="#fff" /> Git & GitHub</div>
                <div className="skill-item"><VscVscode className="skill-icon" color="#007ACC" /> VS Code</div>
                <div className="skill-item"><SiPostman className="skill-icon" color="#FF6C37" /> Postman</div>
                <div className="skill-item"><SiStripe className="skill-icon" color="#635BFF" /> Stripe API</div>
                <div className="skill-item"><SiPandas className="skill-icon" color="#150458" /> Pandas</div>
                <div className="skill-item"><ClaudeIcon className="skill-icon" color="#D97757" /> Claude</div>
                <div className="skill-item"><AntigravityIcon className="skill-icon" color="#4A90E2" /> Antigravity</div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 6. CONTACT & CV SECTION */}
      <section className="contact-section" id="contact">
        <div className="container" style={{ maxWidth: '1400px' }}>
          
          <div className="approach-top-bar" style={{ color: '#aaa', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '24px', marginBottom: '24px' }}>
            <div className="approach-label" style={{ color: '#fff' }}>
              <div className="approach-label-square" style={{ backgroundColor: 'var(--accent-orange)' }}></div>
              Let's Work Together
            </div>
            <div>(CQ® — 13)</div>
            <div>©2026</div>
          </div>

          <div className="contact-grid">
            
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="contact-tag">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
                Contact Now
              </div>
              
              <div className="contact-huge-title">Contact Me!</div>
              
              <div className="contact-desc">
                Let's create something amazing together! Reach out I'd love to hear about your project and ideas.
              </div>
              
              <div className="contact-divider"></div>
              
              <div className="contact-bullet">
                <div className="contact-bullet-icon">+</div>
                24/7 Full Time Support
              </div>
              <div className="contact-bullet">
                <div className="contact-bullet-icon">+</div>
                Available Worldwide
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginTop: '32px', flexWrap: 'wrap' }}>
                <a href="#contact" className="contact-pill-btn" style={{ margin: 0 }}>
                  <div className="contact-pill-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                  Contact now
                </a>
                
                <div style={{ display: 'flex', gap: '12px' }}>
                  <a href="mailto:zainal45679@gmail.com" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', textDecoration: 'none', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-orange)'; e.currentTarget.style.borderColor = 'var(--accent-orange)'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}>
                    <SiGmail size={20} />
                  </a>
                  <a href="https://wa.me/919744145679" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', textDecoration: 'none', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-orange)'; e.currentTarget.style.borderColor = 'var(--accent-orange)'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}>
                    <SiWhatsapp size={20} />
                  </a>
                  <a href="tel:+919744145679" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', textDecoration: 'none', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-orange)'; e.currentTarget.style.borderColor = 'var(--accent-orange)'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}>
                    <MdPhone size={20} />
                  </a>
                  <a href="https://www.linkedin.com/in/zain-al-faisal-62a6a6326" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', textDecoration: 'none', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-orange)'; e.currentTarget.style.borderColor = 'var(--accent-orange)'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}>
                    <FaLinkedin size={20} />
                  </a>
                  <a href="https://github.com/zainal45679" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', textDecoration: 'none', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-orange)'; e.currentTarget.style.borderColor = 'var(--accent-orange)'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}>
                    <SiGithub size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
            
            {/* Right Column: Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="contact-form-container">
                <div className="contact-form-accent"></div>
                
                <form onSubmit={handleSubmit} onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
                  <input 
                    type="text" 
                    id="name" 
                    className="contact-input" 
                    placeholder="Name*"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                  
                  <input 
                    type="email" 
                    id="email" 
                    className="contact-input" 
                    placeholder="Email*"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                  
                  <textarea 
                    id="message" 
                    className="contact-input contact-textarea" 
                    placeholder="Message*"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                  ></textarea>
                  
                  <button type="submit" className="contact-submit" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Sending...' : 'Submit Now'}
                  </button>
                  
                  <AnimatePresence>
                    {status === 'success' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0, marginTop: 0 }} 
                        animate={{ opacity: 1, height: 'auto', marginTop: '16px' }} 
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ padding: '16px 20px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#4CAF50' }}></div>
                          <span style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 400 }}>Thank you! Your message has been sent successfully.</span>
                        </div>
                      </motion.div>
                    )}
                    
                    {status === 'error' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0, marginTop: 0 }} 
                        animate={{ opacity: 1, height: 'auto', marginTop: '16px' }} 
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ padding: '16px 20px', backgroundColor: 'rgba(255, 90, 54, 0.05)', border: '1px solid rgba(255, 90, 54, 0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-orange)' }}></div>
                          <span style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 400 }}>{errorMessage || 'Failed to send message. Please try again.'}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>
    </main>
  );
}
