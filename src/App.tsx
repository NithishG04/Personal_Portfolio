import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUp,
  Award,
  Code2,
  Check,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Github,
  GraduationCap,
  Laptop,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  School,
  Send,
  Server,
  Trophy,
  Wrench,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS_LIST,
  BACKEND_SKILLS,
  BACKEND_EXTRA_SKILLS,
  CONTACT_INFO,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  FRONTEND_SKILLS,
  FRONTEND_EXTRA_SKILLS,
  DATA_AND_CORE_SKILLS,
  HERO_ROLES,
  PROFILE,
  PROJECTS_LIST,
  STATS_LIST,
  TOOLS_LIST,
  type ExperienceItem,
  type ProjectItem,
} from './portfolioData';

const EMAILJS = {
  serviceId: 'service_70wy5gp',
  templateId: 'template_swo081p',
  publicKey: 'REPLoypAwxrX85PF4',
};

const NAV_ITEMS = [
  { href: '#home', label: 'Home' },
  { href: '#education', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
];

const ORANGE_PARTICLES = [
  { r: 245, g: 158, b: 11 },
  { r: 249, g: 115, b: 22 },
  { r: 251, g: 191, b: 36 },
  { r: 255, g: 165, b: 0 },
  { r: 255, g: 140, b: 0 },
];

export default function App() {
  // Navigation & Modal State
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Hero Typewriter State
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Scroll & Animation State
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Contact Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [formNotice, setFormNotice] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormState('sending');
    setFormNotice('');

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: EMAILJS.serviceId,
          template_id: EMAILJS.templateId,
          user_id: EMAILJS.publicKey,
          template_params: {
            name,
            title: subject.trim() || 'Portfolio Contact',
            from_name: name,
            from_email: email,
            email,
            subject: subject.trim() || 'Portfolio Contact',
            message,
          },
        }),
      });

      if (!response.ok) {
        const reason = await response.text();
        throw new Error(reason || 'Email service rejected the message.');
      }

      setFormState('sent');
      setFormNotice(`Your message was sent to ${CONTACT_INFO.formRecipient}.`);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (error) {
      setFormState('error');
      setFormNotice(
        error instanceof Error
          ? `Could not send your message: ${error.message}`
          : 'Could not send your message. Please try again.'
      );
    }
  };

  // 1. Background Particle Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      colorRgb: { r: number; g: number; b: number };
      opacity: number;
    }[] = [];

    const initParticles = () => {
      const count = Math.min(140, Math.floor(window.innerWidth / 12));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 3.5 + 1.2,
        colorRgb: ORANGE_PARTICLES[Math.floor(Math.random() * ORANGE_PARTICLES.length)],
        opacity: Math.random() * 0.5 + 0.3,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(245, 158, 11, ${(1 - dist / 120) * 0.12})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.colorRgb.r}, ${p.colorRgb.g}, ${p.colorRgb.b}, ${p.opacity})`;
        if (p.radius > 2.2) {
          ctx.shadowBlur = 6;
          ctx.shadowColor = 'rgba(245, 158, 11, 0.6)';
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          ctx.fill();
        }
      }

      if (animate) {
        animationId = requestAnimationFrame(() => drawFrame(true));
      }
    };

    resize();
    drawFrame(!prefersReducedMotion);
    window.addEventListener('resize', resize);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // 2. Dynamic Role Typewriter Effect
  useEffect(() => {
    const current = HERO_ROLES[roleIndex];
    let delay = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === current.length) delay = 1500;
    else if (isDeleting && charIndex === 0) delay = 300;

    const timer = window.setTimeout(() => {
      if (!isDeleting && charIndex < current.length) {
        setCharIndex((c) => c + 1);
      } else if (!isDeleting && charIndex === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((idx) => (idx + 1) % HERO_ROLES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  // 3. Scroll Fade-In, Active Nav Highlight & Back-to-Top
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.id === 'skills') setSkillsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.fade-section').forEach((el) => observer.observe(el));

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
      const scrollPos = window.scrollY + 150;
      for (const item of NAV_ITEMS) {
        const id = item.href.slice(1);
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.clientHeight) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // 4. Close Modals on Escape Key
  useEffect(() => {
    if (!selectedExperience && !selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedExperience(null);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedExperience, selectedProject]);

  const displayedRole = HERO_ROLES[roleIndex].slice(0, charIndex);

  return (
    <div className="relative min-h-screen text-[#F3F4F6] overflow-x-hidden">
      {/* Background Layers */}
      <div className="animated-bg" aria-hidden="true" />
      <div className="orb orb1" aria-hidden="true" />
      <div className="orb orb2" aria-hidden="true" />
      <div className="orb orb3" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        id="particleCanvas"
        className="fixed inset-0 w-full h-full pointer-events-none z-0 block"
        aria-hidden="true"
      />

      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-[#0A0A1A]/85 backdrop-blur-[15px] border-b border-amber-500/25 z-[1000] py-3">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-[30px]">
          <nav className="flex justify-between items-center gap-4 md:gap-6">
            <a
              href="#home"
              className="text-[1.35rem] sm:text-[1.6rem] font-extrabold bg-gradient-to-br from-[#F59E0B] to-[#F97316] bg-clip-text text-transparent inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              {PROFILE.brandName}
              <span className="blinking-dot" aria-hidden="true" />
            </a>

            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      isActive ? 'text-[#F59E0B]' : 'text-[#CBD5E1] hover:text-[#F59E0B]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center bg-amber-500/20 border border-amber-500/40 px-3 py-2 rounded-xl text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </nav>

          {mobileMenuOpen && (
            <div className="md:hidden mt-3 py-3 px-4 rounded-2xl bg-[#0A0A1A]/95 border border-amber-500/30 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`min-h-[44px] flex items-center px-2 rounded-lg font-medium transition-colors ${
                      isActive
                        ? 'text-[#F59E0B] bg-amber-500/10'
                        : 'text-[#CBD5E1] hover:text-[#F59E0B]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="min-h-screen flex items-center pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-20 lg:pb-8 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-[30px] relative z-[2]"
        >
          <div className="w-full flex flex-col lg:flex-row items-center gap-8 sm:gap-10 lg:gap-12">
            <div className="flex-1 min-w-[210px] flex justify-center">
              <div className="hero-photo-wrapper">
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.fullName}
                  referrerPolicy="no-referrer"
                  className="w-[210px] h-[210px] sm:w-[250px] sm:h-[250px] md:w-[320px] md:h-[320px] object-cover object-top rounded-[28px] md:rounded-[32px] shadow-[0_25px_40px_rgba(0,0,0,0.5),0_0_0_3px_rgba(245,158,11,0.8),0_0_30px_rgba(245,158,11,0.6)] transition-all duration-400 relative z-[2] hover:scale-[1.02] hover:shadow-[0_25px_45px_rgba(0,0,0,0.55),0_0_0_3px_rgba(251,191,36,0.95),0_0_40px_rgba(245,158,11,0.75)]"
                />
              </div>
            </div>

            <div className="flex-[1.5] text-center lg:text-left w-full">
              <h1 className="text-[1.95rem] sm:text-[2.65rem] lg:text-[3.2rem] font-extrabold leading-tight bg-gradient-to-br from-white via-[#FBBF24] to-[#F59E0B] bg-clip-text text-transparent mb-3">
                Building <span className="text-[#FBBF24]">AI-Powered</span> Web Solutions
              </h1>

              <div className="text-lg sm:text-2xl font-semibold text-[#FBBF24] mb-2 min-h-[1.75rem] sm:min-h-[2rem]">
                <span>{displayedRole}</span>
                <span
                  className="inline-block w-[2px] h-5 bg-[#FBBF24] ml-1 align-middle animate-pulse"
                  aria-hidden="true"
                />
              </div>

              <div className="text-sm sm:text-base text-[#9CA3AF] space-y-3 mb-7 sm:mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {PROFILE.summary.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4">
                <a
                  href="#contact"
                  className="px-6 sm:px-7 py-3 min-h-[44px] rounded-full font-semibold bg-gradient-to-br from-[#F59E0B] to-[#F97316] text-[#0A0A1A] shadow-[0_5px_15px_rgba(245,158,11,0.3)] hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(245,158,11,0.5)] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4" />
                  Get In Touch
                </a>
                <a
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 sm:px-7 py-3 min-h-[44px] rounded-full font-semibold bg-gradient-to-br from-[#F59E0B] to-[#F97316] text-[#0A0A1A] shadow-[0_5px_15px_rgba(245,158,11,0.3)] hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(245,158,11,0.5)] transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                >
                  <Eye className="w-4 h-4" />
                  View Full Resume
                </a>
                <a
                  href={PROFILE.resume}
                  download="Nithish G_Resume_SD.pdf"
                  className="px-6 sm:px-7 py-3 min-h-[44px] rounded-full font-semibold bg-white/5 backdrop-blur-sm border border-amber-500/40 text-[#F3F4F6] hover:bg-amber-500/20 hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* Education Section */}
        <section
          id="education"
          className="fade-section py-14 sm:py-20 border-b border-amber-500/12 relative z-[2]"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-[30px]">
            <div className="text-center mb-9 sm:mb-12">
              <h2 className="text-[1.75rem] sm:text-[2.2rem] font-bold bg-gradient-to-br from-white to-[#FBBF24] bg-clip-text text-transparent">
                Education
              </h2>
              <p className="text-sm sm:text-base text-[#9CA3AF] mt-2">
                Academic journey and qualifications
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.degree} className="portfolio-card p-5 sm:p-7">
                  <div className="w-[50px] h-[50px] sm:w-[54px] sm:h-[54px] bg-gradient-to-br from-[#F59E0B] to-[#F97316] rounded-[16px] sm:rounded-[18px] flex items-center justify-center mb-4 sm:mb-5 text-[#0A0A1A]">
                    {edu.icon === 'graduation' ? (
                      <GraduationCap className="w-6 h-6" />
                    ) : (
                      <School className="w-6 h-6" />
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1">{edu.degree}</h3>
                  <p className="font-semibold text-gray-200 text-sm sm:text-base">{edu.field}</p>
                  <p className="text-gray-300 text-sm sm:text-base mt-1">{edu.institution}</p>
                  <span className="inline-block text-[#FBBF24] text-sm sm:text-base mt-2 font-medium">
                    {edu.period}
                  </span>
                  {edu.grade && (
                    <p className="font-semibold text-white text-sm sm:text-base mt-1">
                      {edu.grade}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7 mt-6 sm:mt-8">
              {STATS_LIST.map((stat) => (
                <div key={stat.label} className="portfolio-card p-5 sm:p-7">
                  <div className="text-[1.95rem] sm:text-[2.5rem] font-extrabold bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] bg-clip-text text-transparent leading-tight">
                    {stat.value}
                  </div>
                  <p className="text-gray-300 text-xs sm:text-base mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section
          id="experience"
          className="fade-section py-14 sm:py-20 border-b border-amber-500/12 relative z-[2]"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-[30px]">
            <div className="text-center mb-9 sm:mb-12">
              <h2 className="text-[1.75rem] sm:text-[2.2rem] font-bold bg-gradient-to-br from-white to-[#FBBF24] bg-clip-text text-transparent">
                Experience
              </h2>
              <p className="text-sm sm:text-base text-[#9CA3AF] mt-2">
                Professional internships and hands-on learning
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
              {EXPERIENCE_LIST.map((exp) => (
                <div key={exp.id} className="portfolio-card p-5 sm:p-7 flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-4 sm:mb-5">
                    <div className="w-[50px] h-[50px] sm:w-[54px] sm:h-[54px] bg-gradient-to-br from-[#F59E0B] to-[#F97316] rounded-[16px] sm:rounded-[18px] flex items-center justify-center text-[#0A0A1A] shrink-0">
                      {exp.icon === 'code' ? (
                        <Code2 className="w-6 h-6" />
                      ) : (
                        <Laptop className="w-6 h-6" />
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedExperience(exp)}
                      className="px-4 py-1.5 min-h-[36px] text-xs font-medium rounded-full bg-emerald-500/15 border border-[#10B981] text-[#10B981] hover:bg-[#10B981] hover:text-[#0A0A1A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      View
                    </button>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white">{exp.role}</h3>
                  <p className="font-semibold text-gray-200 text-sm sm:text-base mt-1">
                    {exp.company}
                  </p>
                  <span className="inline-block self-start bg-amber-500/12 px-3.5 py-1 rounded-full text-xs border border-amber-500/30 text-amber-300 mt-2.5 mb-3">
                    {exp.period}
                  </span>
                  <p className="text-gray-300 text-sm leading-relaxed flex-1">{exp.description}</p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-amber-500/12 px-3.5 py-1 rounded-full text-xs border border-amber-500/30 text-gray-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          className="fade-section py-14 sm:py-20 border-b border-amber-500/12 relative z-[2]"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-[30px]">
            <div className="text-center mb-9 sm:mb-12">
              <h2 className="text-[1.75rem] sm:text-[2.2rem] font-bold bg-gradient-to-br from-white to-[#FBBF24] bg-clip-text text-transparent">
                Technical Skills
              </h2>
              <p className="text-sm sm:text-base text-[#9CA3AF] mt-2">
                Technologies and tools I work with
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
              <div className="portfolio-card p-5 sm:p-7">
                <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5 mb-5">
                  <Code2 className="w-5 h-5 text-[#F59E0B]" />
                  Frontend
                </h3>
                <div className="space-y-4">
                  {FRONTEND_SKILLS.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm font-medium text-gray-200 mb-1.5">
                        <span>{skill.name}</span>
                        <span>{skill.level}%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#F59E0B] to-[#F97316] rounded-full transition-all duration-1000 ease-out"
                          style={{ width: skillsVisible ? `${skill.level}%` : '0%' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 mt-5">
                  {FRONTEND_EXTRA_SKILLS.map((skill) => <span key={skill} className="bg-amber-500/12 px-3 py-1.5 rounded-full text-xs font-medium border border-amber-500/30 text-gray-200">{skill}</span>)}
                </div>
              </div>

              <div className="portfolio-card p-5 sm:p-7">
                <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5 mb-5">
                  <Server className="w-5 h-5 text-[#F59E0B]" />
                  Backend &amp; Programming
                </h3>
                <div className="space-y-4">
                  {BACKEND_SKILLS.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm font-medium text-gray-200 mb-1.5">
                        <span>{skill.name}</span>
                        <span>{skill.level}%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#F59E0B] to-[#F97316] rounded-full transition-all duration-1000 ease-out"
                          style={{ width: skillsVisible ? `${skill.level}%` : '0%' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 mt-5">
                  {BACKEND_EXTRA_SKILLS.map((skill) => <span key={skill} className="bg-amber-500/12 px-3 py-1.5 rounded-full text-xs font-medium border border-amber-500/30 text-gray-200">{skill}</span>)}
                </div>
              </div>

              <div className="portfolio-card p-5 sm:p-7">
                <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5 mb-5">
                  <Wrench className="w-5 h-5 text-[#F59E0B]" />
                  Tools &amp; Platforms
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {TOOLS_LIST.map((tool) => (
                    <span
                      key={tool}
                      className="bg-amber-500/12 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-medium border border-amber-500/30 text-gray-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              <div className="portfolio-card p-5 sm:p-7">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-5">AI, Data &amp; Core Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {DATA_AND_CORE_SKILLS.map((skill) => (
                    <span key={skill} className="bg-amber-500/12 px-3 py-1.5 rounded-full text-xs font-medium border border-amber-500/30 text-gray-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section
          id="projects"
          className="fade-section py-14 sm:py-20 border-b border-amber-500/12 relative z-[2]"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-[30px]">
            <div className="text-center mb-9 sm:mb-12">
              <h2 className="text-[1.75rem] sm:text-[2.2rem] font-bold bg-gradient-to-br from-white to-[#FBBF24] bg-clip-text text-transparent">
                Featured Projects
              </h2>
              <p className="text-sm sm:text-base text-[#9CA3AF] mt-2">Some of my recent work</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
              {PROJECTS_LIST.map((project) => (
                <div key={project.id} className="portfolio-card p-5 sm:p-7 flex flex-col h-full">
                  {project.image ? (
                    <div className="h-[170px] sm:h-[180px] rounded-[22px] sm:rounded-[28px] overflow-hidden mb-5 bg-gradient-to-br from-amber-500/15 to-orange-500/15">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      className="h-[170px] sm:h-[180px] rounded-[22px] sm:rounded-[28px] mb-5 bg-gradient-to-br from-amber-500/15 to-orange-500/15 border border-dashed border-amber-500/30"
                      aria-label={`${project.title} image placeholder`}
                    />
                  )}

                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-amber-500/12 px-3 sm:px-3.5 py-1 rounded-full text-xs border border-amber-500/30 text-gray-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-5 w-full min-h-[44px] py-3 px-6 rounded-full font-semibold bg-white/5 backdrop-blur-sm border border-amber-500/40 text-[#F3F4F6] hover:bg-amber-500/20 hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    View Project <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements & Certifications Section */}
        <section
          id="achievements"
          className="fade-section py-14 sm:py-20 border-b border-amber-500/12 relative z-[2]"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-[30px]">
            <div className="text-center mb-9 sm:mb-12">
              <h2 className="text-[1.75rem] sm:text-[2.2rem] font-bold bg-gradient-to-br from-white to-[#FBBF24] bg-clip-text text-transparent">
                Achievements &amp; Certifications
              </h2>
              <p className="text-sm sm:text-base text-[#9CA3AF] mt-2">
                Recognition and professional certifications
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-5 sm:gap-7">
              {ACHIEVEMENTS_LIST.map((item) => (
                <div key={item.id} className="portfolio-card p-5 sm:p-7 flex flex-col h-full">
                  <div className="w-[50px] h-[50px] sm:w-[54px] sm:h-[54px] bg-gradient-to-br from-[#F59E0B] to-[#F97316] rounded-[16px] sm:rounded-[18px] flex items-center justify-center mb-4 sm:mb-5 text-[#0A0A1A] shrink-0">
                    {item.icon === 'trophy' ? (
                      <Trophy className="w-6 h-6" />
                    ) : (
                      <Award className="w-6 h-6" />
                    )}
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {item.title}
                  </h4>
                  <p className="font-semibold text-amber-300 text-sm mt-1">{item.issuer}</p>
                  <p className="text-gray-300 text-sm mt-2 leading-relaxed flex-1">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-5 flex justify-end">
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-1.5 min-h-[36px] text-xs font-medium rounded-full bg-emerald-500/15 border border-[#10B981] text-[#10B981] hover:bg-[#10B981] hover:text-[#0A0A1A] transition-colors whitespace-nowrap shrink-0"
                    >
                      View Certificate
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="fade-section py-14 sm:py-20 border-b border-amber-500/12 relative z-[2]"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-[30px]">
            <div className="text-center mb-9 sm:mb-12">
              <h2 className="text-[1.75rem] sm:text-[2.2rem] font-bold bg-gradient-to-br from-white to-[#FBBF24] bg-clip-text text-transparent">
                Get In Touch
              </h2>
              <p className="text-sm sm:text-base text-[#9CA3AF] mt-2">
                Have a project in mind? Let&apos;s discuss.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="bg-[#161B33]/65 backdrop-blur-md border border-amber-500/20 rounded-[24px] sm:rounded-[32px] p-5 sm:p-8 max-w-[700px] mx-auto"
            >
              <div className="mb-4 sm:mb-5">
                <label htmlFor="contact-name" className="block text-sm font-medium text-gray-200 mb-2">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 sm:py-3.5 bg-white/5 border border-amber-500/30 rounded-2xl sm:rounded-3xl text-white placeholder:text-gray-500 focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div className="mb-4 sm:mb-5">
                <label htmlFor="contact-email" className="block text-sm font-medium text-gray-200 mb-2">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 sm:py-3.5 bg-white/5 border border-amber-500/30 rounded-2xl sm:rounded-3xl text-white placeholder:text-gray-500 focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div className="mb-4 sm:mb-5">
                <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-200 mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject of your message"
                  className="w-full px-4 py-3 sm:py-3.5 bg-white/5 border border-amber-500/30 rounded-2xl sm:rounded-3xl text-white placeholder:text-gray-500 focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="contact-message" className="block text-sm font-medium text-gray-200 mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full px-4 py-3 sm:py-3.5 bg-white/5 border border-amber-500/30 rounded-2xl sm:rounded-3xl text-white placeholder:text-gray-500 focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <button
                type="submit"
                disabled={formState === 'sending'}
                className="w-full min-h-[48px] py-3.5 sm:py-4 rounded-full font-semibold bg-gradient-to-br from-[#F59E0B] to-[#F97316] text-[#0A0A1A] hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {formState === 'sending' && <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>}
                {formState === 'sent' && <><Check className="w-4 h-4" /> Sent!</>}
                {formState === 'error' && <><AlertTriangle className="w-4 h-4" /> Try Again</>}
                {formState === 'idle' && <><Send className="w-4 h-4" /> Send Message</>}
              </button>
              {formNotice && (
                <p role="status" className={`mt-4 text-center text-sm ${formState === 'error' ? 'text-amber-300' : 'text-emerald-400'}`}>
                  {formNotice}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="fade-section bg-black/30 py-10 sm:py-12 text-center mt-8 border-t border-amber-500/12 relative z-[2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-[30px]">
          <div className="text-[1.5rem] sm:text-[1.8rem] font-extrabold bg-gradient-to-br from-[#F59E0B] to-[#F97316] bg-clip-text text-transparent inline-flex items-center gap-1.5">
            {PROFILE.brandName}
            <span className="blinking-dot" aria-hidden="true" />
          </div>

          <div className="flex justify-center gap-4 sm:gap-5 my-6">
            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 bg-amber-500/12 rounded-full flex items-center justify-center text-[#F3F4F6] hover:bg-[#F59E0B] hover:text-[#0A0A1A] hover:-translate-y-1 transition-all"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 bg-amber-500/12 rounded-full flex items-center justify-center text-[#F3F4F6] hover:bg-[#F59E0B] hover:text-[#0A0A1A] hover:-translate-y-1 transition-all"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              aria-label="Email"
              className="w-11 h-11 bg-amber-500/12 rounded-full flex items-center justify-center text-[#F3F4F6] hover:bg-[#F59E0B] hover:text-[#0A0A1A] hover:-translate-y-1 transition-all"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-6 my-4 text-[#9CA3AF] text-sm">
            <span className="inline-flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" />
              {CONTACT_INFO.phone}
            </span>
            <span className="inline-flex items-center gap-2 break-all">
              <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
              {CONTACT_INFO.email}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0" />
              {CONTACT_INFO.location}
            </span>
          </div>

          <div className="mt-8 text-[#6B7280] text-xs sm:text-sm">
            &copy; 2026 {PROFILE.fullName}. All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`fixed bottom-5 right-5 sm:bottom-8 sm:right-8 bg-[#F59E0B] w-[46px] h-[46px] rounded-full flex items-center justify-center text-[#0A0A1A] z-[99] transition-opacity duration-200 cursor-pointer shadow-lg hover:bg-[#FBBF24] ${
          showBackToTop ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Experience Certificate Modal */}
      {selectedExperience && (
        <div
          className="fixed inset-0 bg-black/85 backdrop-blur-md z-[2000] flex items-center justify-center p-4"
          onClick={() => setSelectedExperience(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <div
            className="bg-[#161B33] rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 max-w-[500px] w-full border border-[#F59E0B] text-center relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedExperience(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 id="cert-modal-title" className="text-xl font-bold text-[#FBBF24] mb-2">
              Internship Certificate
            </h3>
            <p className="text-sm text-gray-300 mb-5">
              {selectedExperience.role} · {selectedExperience.company}
            </p>

            <a
              href={selectedExperience.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-2xl bg-amber-500/15 border border-amber-500/40 text-[#F59E0B] hover:bg-amber-500/25 transition-colors font-medium mb-5"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>{selectedExperience.certificateLabel}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>

            <button
              type="button"
              onClick={() => setSelectedExperience(null)}
              className="px-6 py-2 bg-[#F59E0B] rounded-full text-[#0A0A1A] font-semibold hover:bg-[#FBBF24] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/85 backdrop-blur-md z-[2000] flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="bg-[#161B33] rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 max-w-[540px] w-full border border-[#F59E0B] text-left relative shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3
              id="project-modal-title"
              className="text-xl sm:text-2xl font-bold text-[#FBBF24] mb-3 pr-8"
            >
              {selectedProject.title}
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-5">
              {selectedProject.description}
            </p>

            <div className="mb-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2.5">
                Key Highlights
              </h4>
              <ul className="space-y-2 text-sm text-gray-300">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-amber-500/12 px-3.5 py-1 rounded-full text-xs border border-amber-500/30 text-gray-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap justify-end gap-3">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 min-h-[44px] rounded-full bg-white/5 border border-amber-500/40 text-[#F3F4F6] font-semibold inline-flex items-center justify-center gap-2 hover:bg-amber-500/20 transition-colors whitespace-nowrap"
              >
                <Github className="w-4 h-4" />
                GitHub Repo
              </a>
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 min-h-[44px] rounded-full bg-gradient-to-br from-[#F59E0B] to-[#F97316] text-[#0A0A1A] font-semibold inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity whitespace-nowrap"
                >
                  View Demo <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 min-h-[44px] bg-[#F59E0B] rounded-full text-[#0A0A1A] font-semibold hover:bg-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
