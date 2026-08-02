import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Code2, 
  Database, 
  Globe, 
  GraduationCap, 
  Building2, 
  Users, 
  Layers, 
  MessageCircle, 
  Phone, 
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
  ExternalLink as LinkIcon,
  ShoppingCart,
  HeartPulse,
  UserCheck,
  BookOpen
} from 'lucide-react';

export default function App() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ea580c', '#0284c7', '#16a34a', '#ec4899']
    });
  };

  const openChat = () => {
    if (window.Tawk_API && typeof window.Tawk_API.toggle === 'function') {
      window.Tawk_API.toggle();
    } else {
      alert("Live chat is still loading. Please wait a moment.");
    }
  };

  const topSystems = [
    {
      title: "School Management System (ERP)",
      category: "Education",
      icon: <GraduationCap className="w-6 h-6 text-orange-600" />,
      description: "Comprehensive system covering admissions, fee tracking, attendance, timetable, and parent-student portals. Tailored to your school's unique rules."
    },
    {
      title: "Shop Management & POS",
      category: "Retail / Wholesale",
      icon: <ShoppingCart className="w-6 h-6 text-emerald-600" />,
      description: "Point of Sale system with real-time inventory tracking, supplier management, barcode scanning, and daily sales reporting."
    },
    {
      title: "Enterprise CRM",
      category: "Business",
      icon: <Users className="w-6 h-6 text-blue-600" />,
      description: "Manage client relationships, track sales leads, automate follow-ups, and get insightful analytics on team performance."
    },
    {
      title: "Learning Management System (LMS)",
      category: "Education",
      icon: <BookOpen className="w-6 h-6 text-purple-600" />,
      description: "Interactive online learning platform with course management, quiz builder, student progress tracking, and certificate generation."
    },
    {
      title: "HR & Payroll System",
      category: "Enterprise",
      icon: <UserCheck className="w-6 h-6 text-indigo-600" />,
      description: "Automate employee attendance, leave management, salary calculation, payslip generation, and tax deductions."
    },
    {
      title: "Hospital / Clinic Management",
      category: "Healthcare",
      icon: <HeartPulse className="w-6 h-6 text-rose-600" />,
      description: "Patient registration, appointment scheduling, doctor modules, billing, and pharmacy inventory management."
    }
  ];

  const services = [
    {
      title: "Custom Web Development",
      description: "Building entirely new, scalable web applications tailored specifically for your business operations and workflows.",
      icon: <FileCode2 style={{ color: '#ea580c' }} />
    },
    {
      title: "UI/UX Beautification",
      description: "Transforming clunky, outdated legacy software into modern, responsive, visually stunning web interfaces.",
      icon: <Sparkles style={{ color: '#ec4899' }} />
    },
    {
      title: "Database Administration",
      description: "Expert database administration, tuning, and enterprise-grade data management solutions.",
      icon: <Database style={{ color: '#0284c7' }} />
    }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* HEADER / NAVIGATION */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.90)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Logo & Brand */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <div style={{
              width: '42px', height: '42px', 
              background: 'var(--accent)', 
              borderRadius: '12px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid #ffedd5'
            }}>
              <img 
                src="/assets/makorro.png" 
                alt="Makorro Logo" 
                style={{ width: '28px', height: '28px', objectFit: 'contain' }}
              />
            </div>
            <div>
              <span style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--foreground)', letterSpacing: '-0.5px' }}>
                makorro<span style={{ color: 'var(--primary)' }}>.com</span>
              </span>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', fontWeight: 600 }}>
                Premium Software Solutions
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="nav-links-desktop">
            <a href="#services" style={{ color: 'var(--foreground)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 600 }}>Services</a>
            <a href="#systems" style={{ color: 'var(--foreground)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 600 }}>Ready Systems</a>
            <button 
              onClick={() => setShowInfoModal(true)} 
              title="App Info"
              style={{
                background: 'var(--secondary)',
                border: '1px solid var(--border)',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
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
            <button onClick={openChat} className="shad-btn-primary">
              <MessageCircle size={16} /> Live Chat
            </button>
          </nav>

          {/* Mobile Menu Hamburger Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="mobile-menu-btn">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--foreground)' }}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div style={{
            background: '#ffffff',
            borderBottom: '1px solid var(--border)',
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--foreground)', textDecoration: 'none', fontSize: '1.1rem', fontWeight: 600 }}>Services</a>
            <a href="#systems" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--foreground)', textDecoration: 'none', fontSize: '1.1rem', fontWeight: 600 }}>Ready Systems</a>
            <button onClick={() => { openChat(); setMobileMenuOpen(false); }} className="shad-btn-primary" style={{ width: '100%', marginTop: '8px', padding: '14px' }}>
              <MessageCircle size={18} /> Live Chat
            </button>
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px', flex: 1, width: '100%' }}>
        
        {/* HERO SECTION */}
        <section id="hero" className={`animate-on-scroll ${isVisible['hero'] ? 'visible' : ''}`} style={{ padding: '60px 0 80px 0', textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="shad-badge shad-badge-primary" style={{ marginBottom: '24px', display: 'inline-flex' }}>
              <Sparkles size={16} style={{ marginRight: '8px' }} />
              <span>HIGH QUALITY & AFFORDABLE RATES</span>
            </div>

            <h1 className="hero-title" style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--foreground)', lineHeight: 1.15, marginBottom: '24px' }}>
              Premium Software Solutions & <span style={{ color: 'var(--primary)' }}>Web Development</span>
            </h1>

            <p style={{ fontSize: '1.15rem', color: 'var(--muted-foreground)', marginBottom: '36px', lineHeight: 1.7, margin: '0 auto 36px auto' }}>
              We specialize in delivering high-quality, customized web applications and software systems tailored to your business operations. Whether you need a brand-new application from scratch or a beautiful, ready-to-deploy enterprise system, we have you covered.
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button onClick={openChat} className="shad-btn-primary">
                <MessageCircle size={18} /> Start Live Chat
              </button>
              <a href="#systems" className="shad-btn-outline">
                View Ready Systems
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className={`animate-on-scroll ${isVisible['services'] ? 'visible' : ''}`} style={{ padding: '40px 0' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '2px', marginBottom: '8px' }}>
              WHAT WE DO
            </div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--foreground)' }}>
              Core Expertise & Services
            </h2>
          </div>

          <div className="services-grid">
            {services.map((srv, idx) => (
               <div key={idx} className="shad-card" style={{ padding: '32px' }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '16px',
                  background: 'var(--secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px'
                }}>
                  {srv.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--foreground)', marginBottom: '12px' }}>
                  {srv.title}
                </h3>
                <p style={{ fontSize: '1rem', color: 'var(--muted-foreground)', lineHeight: 1.6 }}>
                  {srv.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* READY SYSTEMS SECTION */}
        <section id="systems" className={`animate-on-scroll ${isVisible['systems'] ? 'visible' : ''}`} style={{ padding: '80px 0' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <div style={{ textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '2px', marginBottom: '8px' }}>
              TAILORED SOLUTIONS
            </div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--foreground)', marginBottom: '16px' }}>
              Ready-to-Deploy Systems
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--muted-foreground)', maxWidth: '700px', margin: '0 auto' }}>
              Need a system fast? We provide top-selling robust software systems that are fully tailored and customized perfectly to fit your business needs at an affordable rate.
            </p>
          </div>

          <div className="projects-grid">
            {topSystems.map((sys, idx) => (
              <div key={idx} className="shad-card" style={{ padding: '36px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <div style={{ padding: '10px', background: 'var(--secondary)', borderRadius: '12px' }}>
                      {sys.icon}
                    </div>
                    <div>
                      <span className="shad-badge shad-badge-secondary" style={{ marginBottom: '6px', fontSize: '0.7rem' }}>
                        {sys.category}
                      </span>
                      <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--foreground)' }}>{sys.title}</h3>
                    </div>
                  </div>
                  <p style={{ fontSize: '1.05rem', color: 'var(--muted-foreground)', margin: '16px 0 0 0', lineHeight: 1.6 }}>
                    {sys.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className={`animate-on-scroll ${isVisible['cta'] ? 'visible' : ''}`} id="cta" style={{ padding: '20px 0 60px 0' }}>
          <div className="shad-card cta-box" style={{ 
            padding: '60px 40px', 
            textAlign: 'center', 
            background: 'linear-gradient(135deg, #ffffff, #fff7ed)',
            border: '2px solid #ffedd5'
          }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--foreground)', marginBottom: '16px' }}>
              Ready to start your next project?
            </h2>
            <p style={{ color: 'var(--muted-foreground)', maxWidth: '600px', margin: '0 auto 30px auto', fontSize: '1.15rem', lineHeight: 1.6 }}>
              Whether you want a ready-made system customized for your business or a completely new application built from scratch, let's make it happen.
            </p>
            <button onClick={openChat} className="shad-btn-primary" style={{ padding: '16px 36px', fontSize: '1.1rem' }}>
              <MessageCircle size={20} /> Start Live Chat
            </button>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        backgroundColor: '#ffffff',
        padding: '30px 24px',
        marginTop: '20px'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src="/assets/makorro.png" alt="Logo" style={{ width: '28px', height: '28px' }} />
            <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--foreground)' }}>makorro.com</span>
            <span style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>— Premium Solutions</span>
          </div>

          <div style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>
            © {new Date().getFullYear()} Makorro. All rights reserved.
          </div>
        </div>
      </footer>

      {/* INFO MODAL */}
      {showInfoModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.7)',
          backdropFilter: 'blur(6px)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="shad-card" style={{
            maxWidth: '500px',
            width: '100%',
            padding: '32px',
            position: 'relative',
            backgroundColor: '#ffffff',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            <button 
              onClick={() => setShowInfoModal(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--muted-foreground)'
              }}
            >
              <X size={24} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: '#fff7ed',
                border: '2px solid #ffedd5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)'
              }}>
                <Info size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--foreground)' }}>
                  App Info
                </h3>
                <div style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Made with <Heart size={16} color="#ea580c" fill="#ea580c" /> • 100% Free
                </div>
              </div>
            </div>

            <div style={{
              background: 'var(--secondary)',
              padding: '16px 20px',
              borderRadius: '12px',
              fontSize: '1rem',
              fontWeight: 600,
              color: 'var(--foreground)',
              marginBottom: '24px'
            }}>
              Developed by <strong>Sajjad Ali</strong>
            </div>

            <div style={{ fontSize: '0.95rem', color: 'var(--muted-foreground)', lineHeight: 1.6, marginBottom: '24px' }}>
              <p style={{ marginBottom: '16px', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <ShieldCheck size={20} color="#16a34a" style={{ minWidth: '20px', marginTop: '2px' }} />
                <span>
                  <strong>Completely Offline-First App:</strong> All your data stays strictly inside your device. No external servers or third parties can see or access your information.
                </span>
              </p>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '20px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
              <button 
                onClick={() => setShowInfoModal(false)}
                className="shad-btn-primary"
                style={{ padding: '10px 24px', fontSize: '0.95rem' }}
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
