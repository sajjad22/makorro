import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Code2, 
  Database, 
  Globe, 
  GraduationCap, 
  Building2, 
  Users, 
  Layers, 
  Mail, 
  Phone, 
  Languages, 
  CheckCircle2, 
  ExternalLink,
  Sparkles,
  Award,
  Terminal,
  Cpu,
  FileCode2,
  Server,
  Menu,
  X,
  Info,
  ShieldCheck,
  Heart,
  ExternalLink as LinkIcon
} from 'lucide-react';

export default function App() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);

  const triggerConfetti = () => {
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#ea580c', '#0284c7', '#16a34a']
    });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("sajjad224@gmail.com");
    setCopiedEmail(true);
    triggerConfetti();
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const projects = [
    {
      title: "School Management System",
      category: "Full-Stack Web App",
      icon: <GraduationCap className="w-5 h-5 text-orange-600" />,
      description: "Comprehensive ERP for educational institutions featuring student enrollment, fee collection, attendance, grading engine, and parent portals.",
      tech: ["Laravel", "CodeIgniter", "MySQL", "React"]
    },
    {
      title: "Learning Management System (LMS)",
      category: "Web Application",
      icon: <FileCode2 className="w-5 h-5 text-blue-600" />,
      description: "Interactive online learning platform with course management, quiz builder, student progress tracking, and certificate generation.",
      tech: ["Laravel", "Oracle APEX", "PL/SQL", "Bootstrap"]
    },
    {
      title: "Enterprise CRM Solution",
      category: "Business Software",
      icon: <Building2 className="w-5 h-5 text-emerald-600" />,
      description: "Customer relationship manager supporting sales lead pipelines, automated email notifications, customer history, and analytical dashboards.",
      tech: ["CodeIgniter", "React", "Oracle Forms / APEX"]
    },
    {
      title: "Oracle Forms & APEX Modernization",
      category: "Database & Enterprise",
      icon: <Server className="w-5 h-5 text-purple-600" />,
      description: "Migrating legacy Oracle Forms systems into sleek, modern, web-native Oracle APEX applications with optimized database tuning.",
      tech: ["Oracle DB 19c/21c", "Oracle APEX", "PL/SQL", "SQL Tuning"]
    }
  ];

  const services = [
    {
      title: "Laravel & CodeIgniter Development",
      description: "Building new web applications or enhancing existing codebases using PHP frameworks like Laravel & CodeIgniter with clean architecture.",
      icon: <FileCode2 style={{ color: '#ea580c' }} />
    },
    {
      title: "UI/UX Beautification & Code Modification",
      description: "Transforming clunky, outdated systems into modern, responsive, visually stunning web interfaces with clean user experience.",
      icon: <Sparkles style={{ color: '#ec4899' }} />
    },
    {
      title: "Oracle DBA & APEX Applications",
      description: "Expert Oracle Database Administration, database tuning, and enterprise APEX / Forms development.",
      icon: <Database style={{ color: '#0284c7' }} />
    }
  ];

  const languages = [
    { name: "English", level: "Professional Working Proficiency" },
    { name: "Urdu (اردو)", level: "Native / Fluent" },
    { name: "Sindhi (سنڌي)", level: "Native / Fluent" }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--background)' }}>
      
      {/* HEADER / NAVIGATION */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid var(--border)'
      }}>
        <div style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '12px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Logo & Brand */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <img 
              src="/assets/makorro.png" 
              alt="Makorro Logo" 
              style={{ width: '38px', height: '38px', objectFit: 'contain' }}
            />
            <div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--foreground)', letterSpacing: '-0.5px' }}>
                makorro<span style={{ color: 'var(--primary)' }}>.com</span>
              </span>
              <div style={{ fontSize: '0.68rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>
                Sajjad Ali • Web Dev & Oracle DBA
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="nav-links-desktop">
            <a href="#about" style={{ color: 'var(--muted-foreground)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>About</a>
            <a href="#services" style={{ color: 'var(--muted-foreground)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Services</a>
            <a href="#projects" style={{ color: 'var(--muted-foreground)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Projects</a>
            <button 
              onClick={() => setShowInfoModal(true)} 
              title="App Info & Privacy Notice"
              style={{
                background: 'var(--secondary)',
                border: '1px solid var(--border)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--primary)',
                transition: 'all 0.2s ease'
              }}
            >
              <Info size={20} />
            </button>
            <button onClick={handleCopyEmail} className="shad-btn-primary">
              <Mail size={16} /> Contact Me
            </button>
          </nav>

          {/* Mobile Menu Hamburger Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button 
              onClick={() => setShowInfoModal(true)} 
              className="mobile-info-btn"
              title="App Info & Privacy Notice"
              style={{
                background: 'var(--secondary)',
                border: '1px solid var(--border)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--primary)'
              }}
            >
              <Info size={20} />
            </button>
            <button 
              className="mobile-menu-btn" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div style={{
            background: '#ffffff',
            borderBottom: '1px solid var(--border)',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)} 
              style={{ color: 'var(--foreground)', textDecoration: 'none', fontSize: '1rem', fontWeight: 600, padding: '8px 0' }}
            >
              About
            </a>
            <a 
              href="#services" 
              onClick={() => setMobileMenuOpen(false)} 
              style={{ color: 'var(--foreground)', textDecoration: 'none', fontSize: '1rem', fontWeight: 600, padding: '8px 0' }}
            >
              Services
            </a>
            <a 
              href="#projects" 
              onClick={() => setMobileMenuOpen(false)} 
              style={{ color: 'var(--foreground)', textDecoration: 'none', fontSize: '1rem', fontWeight: 600, padding: '8px 0' }}
            >
              Projects
            </a>
            <button 
              onClick={() => { handleCopyEmail(); setMobileMenuOpen(false); }} 
              className="shad-btn-primary" 
              style={{ width: '100%', marginTop: '8px' }}
            >
              <Mail size={16} /> Contact Me
            </button>
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '24px 20px', flex: 1, width: '100%' }}>
        
        {/* HERO SECTION */}
        <section id="about" style={{ padding: '20px 0 40px 0' }}>
          <div className="hero-grid">
            <div>
              <div className="shad-badge shad-badge-primary" style={{ marginBottom: '16px', display: 'inline-flex' }}>
                <Sparkles size={14} style={{ marginRight: '6px' }} />
                <span>HIGH QUALITY • AFFORDABLE FREELANCE RATES</span>
              </div>

              <h1 className="hero-title" style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--foreground)', lineHeight: 1.2, marginBottom: '16px' }}>
                Hi, I'm <span style={{ color: 'var(--primary)' }}>Sajjad Ali</span>. <br />
                Full-Stack Web Developer & Oracle DBA.
              </h1>

              <p style={{ fontSize: '1rem', color: 'var(--muted-foreground)', marginBottom: '20px', lineHeight: 1.6 }}>
                Welcome to <strong>makorro.com</strong>! I am an experienced freelance software engineer specialized in building new web applications as well as <strong>modifying, upgrading, and beautifying existing legacy projects</strong>. 
                Whether you need a project in <strong>Laravel, CodeIgniter, React, or Oracle Forms / APEX</strong>, I deliver top-tier, highly affordable solutions.
              </p>

              {/* Language Tags */}
              <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--foreground)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Languages size={16} color="var(--primary)" /> Languages:
                </span>
                {languages.map((lang, idx) => (
                  <span key={idx} className="shad-badge shad-badge-secondary">
                    {lang.name}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button onClick={handleCopyEmail} className="shad-btn-primary">
                  {copiedEmail ? <CheckCircle2 size={16} /> : <Mail size={16} />}
                  {copiedEmail ? "Email Copied!" : "Get In Touch (sajjad224@gmail.com)"}
                </button>
                <a href="#projects" className="shad-btn-outline">
                  View My Work
                </a>
              </div>
            </div>

            {/* Profile Logo Card */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="shad-card" style={{ padding: '28px', textAlign: 'center', maxWidth: '320px', width: '100%' }}>
                <div style={{
                  width: '100px',
                  height: '100px',
                  margin: '0 auto 16px auto',
                  borderRadius: '50%',
                  background: '#fff7ed',
                  border: '2px solid #ffedd5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '10px'
                }}>
                  <img src="/assets/makorro.png" alt="Makorro Ant Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--foreground)' }}>Makorro Concept</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted-foreground)', marginTop: '6px' }}>
                  Hardworking, focused, and capable of delivering big results for every client.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES / EXPERTISE */}
        <section id="services" style={{ padding: '30px 0' }}>
          <div style={{ textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '1px', marginBottom: '6px' }}>
            WHAT I DO
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--foreground)', marginBottom: '20px' }}>
            Core Expertise & Services
          </h2>

          <div className="services-grid">
            {services.map((srv, idx) => (
              <div key={idx} className="shad-card" style={{ padding: '24px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'var(--secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '14px'
                }}>
                  {srv.icon}
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--foreground)', marginBottom: '8px' }}>
                  {srv.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--muted-foreground)', lineHeight: 1.5 }}>
                  {srv.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section id="projects" style={{ padding: '30px 0' }}>
          <div style={{ textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '1px', marginBottom: '6px' }}>
            PORTFOLIO
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--foreground)', marginBottom: '20px' }}>
            Delivered Solutions & Projects
          </h2>

          <div className="projects-grid">
            {projects.map((proj, idx) => (
              <div key={idx} className="shad-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                    {proj.icon}
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--foreground)' }}>{proj.title}</h3>
                  </div>
                  <span className="shad-badge shad-badge-secondary" style={{ marginBottom: '12px' }}>
                    {proj.category}
                  </span>
                  <p style={{ fontSize: '0.88rem', color: 'var(--muted-foreground)', margin: '10px 0 16px 0', lineHeight: 1.5 }}>
                    {proj.description}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
                  {proj.tech.map((t, i) => (
                    <span key={i} style={{
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)',
                      background: 'var(--secondary)',
                      color: 'var(--foreground)',
                      padding: '3px 8px',
                      borderRadius: '4px'
                    }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section style={{ padding: '30px 0 10px 0' }}>
          <div className="shad-card cta-box" style={{ padding: '32px 20px', textAlign: 'center', background: 'linear-gradient(135deg, #ffffff, #fff7ed)' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--foreground)', marginBottom: '10px' }}>
              Have a Project in Mind?
            </h2>
            <p style={{ color: 'var(--muted-foreground)', maxWidth: '540px', margin: '0 auto 20px auto', fontSize: '0.9rem' }}>
              Whether you are looking to build a new Web Application, School ERP, CRM, LMS, or need assistance with your Oracle Database & APEX systems, let's talk!
            </p>
            <button onClick={handleCopyEmail} className="shad-btn-primary" style={{ padding: '10px 24px', fontSize: '0.95rem' }}>
              <Mail size={18} /> Contact Sajjad Ali (sajjad224@gmail.com)
            </button>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        backgroundColor: '#ffffff',
        padding: '20px',
        marginTop: '30px'
      }}>
        <div style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img src="/assets/makorro.png" alt="Logo" style={{ width: '22px', height: '22px' }} />
            <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--foreground)' }}>makorro.com</span>
            <span style={{ fontSize: '0.82rem', color: 'var(--muted-foreground)' }}>— Sajjad Ali</span>
          </div>

          <div style={{ fontSize: '0.82rem', color: 'var(--muted-foreground)' }}>
            © {new Date().getFullYear()} Makorro. All rights reserved.
          </div>
        </div>
      </footer>

      {/* INFO / CREDIT & OFFLINE PRIVACY MODAL */}
      {showInfoModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.6)',
          backdropFilter: 'blur(4px)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="shad-card" style={{
            maxWidth: '480px',
            width: '100%',
            padding: '28px',
            position: 'relative',
            backgroundColor: '#ffffff',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
          }}>
            {/* Close Button */}
            <button 
              onClick={() => setShowInfoModal(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--muted-foreground)'
              }}
            >
              <X size={20} />
            </button>

            {/* Modal Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#fff7ed',
                border: '1px solid #ffedd5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)'
              }}>
                <Info size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--foreground)' }}>
                  App Info & Privacy
                </h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  Made with <Heart size={14} color="#ea580c" fill="#ea580c" /> • 100% Free
                </div>
              </div>
            </div>

            {/* Credits Section */}
            <div style={{
              background: 'var(--secondary)',
              padding: '12px 16px',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontWeight: 600,
              color: 'var(--foreground)',
              marginBottom: '16px'
            }}>
              Developed by <strong>Sajjad Ali</strong>
            </div>

            {/* Offline First & IndexedDB Notice */}
            <div style={{ fontSize: '0.88rem', color: 'var(--muted-foreground)', lineHeight: 1.6, marginBottom: '16px' }}>
              <p style={{ marginBottom: '10px', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <ShieldCheck size={18} color="#16a34a" style={{ minWidth: '18px', marginTop: '2px' }} />
                <span>
                  <strong>Completely Offline-First App:</strong> All your data stays strictly inside your device. No external servers or third parties can see or access your information.
                </span>
              </p>

              <div style={{
                background: '#fef2f2',
                border: '1px solid #fee2e2',
                borderRadius: '8px',
                padding: '12px',
                color: '#991b1b',
                fontSize: '0.85rem'
              }}>
                ⚠️ <strong>Important Backup Recommendation:</strong> The main data source is stored locally in your browser's <code>IndexedDB</code>. Please make sure to keep backups frequently so you don't lose data if browser cache is cleared.
              </div>
            </div>

            {/* Twitter Link */}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <a 
                href="https://x.com/makorro" 
                target="_blank" 
                rel="noreferrer"
                style={{
                  color: 'var(--primary)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                Follow on X: x.com/makorro <LinkIcon size={14} />
              </a>

              <button 
                onClick={() => setShowInfoModal(false)}
                className="shad-btn-primary"
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                Got It
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
