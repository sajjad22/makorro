import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Bug, 
  Sparkles, 
  Code2, 
  Terminal, 
  Layers, 
  Zap, 
  FolderGit2, 
  ExternalLink, 
  Mail, 
  Globe, 
  MessageSquare, 
  Award, 
  CheckCircle2, 
  ChevronRight,
  ShieldCheck,
  Cpu,
  Feather,
  Compass
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('all');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [calcWeight, setCalcWeight] = useState(70);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#06b6d4', '#f59e0b', '#38bdf8']
    });
  };

  const projects = [
    {
      id: 1,
      title: "Micro-Grid Kernel",
      category: "systems",
      description: "Ultra-compact event loop scheduler for microservices capable of handling 500k ops/sec with sub-millisecond footprint.",
      tech: ["Rust", "WebAssembly", "C++"],
      impact: "50x weight-to-output efficiency",
      github: "https://github.com",
      live: "https://makorro.com"
    },
    {
      id: 2,
      title: "AntColony AI Agent Router",
      category: "ai",
      description: "Distributed task orchestrator that coordinates hundreds of mini AI subagents working synchronously like an ant colony.",
      tech: ["React", "TypeScript", "Python", "FastAPI"],
      impact: "99.4% task completion rate",
      github: "https://github.com",
      live: "https://makorro.com"
    },
    {
      id: 3,
      title: "Titanium Web Engine",
      category: "web",
      description: "Lightweight frontend design system and component library built with modern CSS custom properties and zero overhead.",
      tech: ["React", "Vanilla CSS", "Vite"],
      impact: "12KB total bundle size",
      github: "https://github.com",
      live: "https://makorro.com"
    },
    {
      id: 4,
      title: "PicoDB Embedded Store",
      category: "systems",
      description: "Single-file key-value store optimized for low memory environments with zero dependency locking.",
      tech: ["Go", "SQLite", "RPC"],
      impact: "1.2MB binary executable",
      github: "https://github.com",
      live: "https://makorro.com"
    }
  ];

  const philosophyPoints = [
    {
      icon: <Feather className="w-6 h-6 text-cyan-400" />,
      title: "Minimal Footprint",
      description: "Just like the Makorro ant, every line of code is tiny, precision-engineered, and free of unnecessary bulk."
    },
    {
      icon: <Cpu className="w-6 h-6 text-amber-400" />,
      title: "Exponential Strength",
      description: "An ant carries 50 times its body weight. We build small architectures that handle massive enterprise loads."
    },
    {
      icon: <Compass className="w-6 h-6 text-sky-400" />,
      title: "Collective Intelligence",
      description: "Modular components and clean micro-services working together in perfect harmony to solve complex problems."
    }
  ];

  const achievements = [
    { label: "Projects Delivered", value: "40+" },
    { label: "Code Footprint Reduced", value: "75%" },
    { label: "System Uptime", value: "99.99%" },
    { label: "Payload Capacity multiplier", value: "50x" }
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hello@makorro.com");
    setCopiedEmail(true);
    triggerConfetti();
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Background Decorative Glows */}
      <div style={{
        position: 'fixed',
        top: '-10%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '600px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, rgba(8,12,20,0) 70%)',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      {/* Header Navigation */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        background: 'rgba(8, 12, 20, 0.8)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Logo Brand */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #06b6d4, #f59e0b)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px rgba(6, 182, 212, 0.4)'
            }}>
              <Bug size={22} color="#080c14" style={{ strokeWidth: 2.5 }} />
            </div>
            <div>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.5px' }}>
                makorro<span style={{ color: '#06b6d4' }}>.com</span>
              </span>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Tiny Ant • Big Output
              </div>
            </div>
          </a>

          {/* Nav Links */}
          <nav style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <a href="#about" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }} className="nav-link">Concept</a>
            <a href="#projects" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }} className="nav-link">Work</a>
            <a href="#philosophy" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }} className="nav-link">Philosophy</a>
            <a href="#calculator" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }} className="nav-link">Strength Calc</a>
            <button onClick={handleCopyEmail} className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.9rem' }}>
              <Mail size={16} /> Contact
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px', flex: 1, zIndex: 10 }}>
        
        {/* HERO SECTION */}
        <section id="about" style={{ padding: '60px 0', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '48px', alignItems: 'center' }}>
          <div>
            <div className="ant-badge" style={{ marginBottom: '20px' }}>
              <Bug size={16} />
              <span>MAKORRO = TINY ANT</span>
            </div>
            
            <h1 style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1.15, marginBottom: '24px' }}>
              Small by design, <br />
              <span className="gradient-text">Massive by performance.</span>
            </h1>

            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', marginBottom: '32px', maxWidth: '580px' }}>
              Welcome to <strong style={{ color: '#fff' }}>makorro.com</strong>. In my native language, <em>Makorro</em> means a tiny ant. 
              Small creatures move mountains through relentless focus, efficiency, and engineering precision. 
              I craft clean, high-impact software systems that lift 50x their weight.
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn-primary" onClick={triggerConfetti}>
                <Sparkles size={18} /> Explore What I've Done
              </a>
              <button onClick={handleCopyEmail} className="btn-secondary">
                {copiedEmail ? <CheckCircle2 size={18} color="#06b6d4" /> : <Mail size={18} />}
                {copiedEmail ? "Email Copied!" : "hello@makorro.com"}
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div style={{ marginTop: '48px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', paddingTop: '24px', borderTop: '1px solid var(--border-light)' }}>
              {achievements.map((item, idx) => (
                <div key={idx}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#06b6d4' }}>{item.value}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 3D Ant Mascot Showcase */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              background: 'radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 70%)',
              borderRadius: '50%',
              filter: 'blur(40px)',
              zIndex: -1
            }} />
            <div className="glass-panel animate-float" style={{ padding: '16px', borderRadius: '24px', maxWidth: '380px' }}>
              <img 
                src="/assets/makorro_mascot.jpg" 
                alt="Makorro Tiny Ant Mascot" 
                style={{ width: '100%', height: 'auto', borderRadius: '16px', display: 'block' }}
              />
              <div style={{ padding: '16px 8px 8px 8px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>The Makorro Archetype</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Micro footprint • Maximum payload capacity
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PHILOSOPHY CARDS */}
        <section id="philosophy" style={{ padding: '60px 0' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 700 }}>The Ant Engineering Mindset</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Why the tiny ant concept guides everything I create.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {philosophyPoints.map((item, idx) => (
              <div key={idx} className="glass-panel" style={{ padding: '32px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px'
                }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '12px', color: '#fff' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS / WHAT I HAVE DONE */}
        <section id="projects" style={{ padding: '60px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
            <div>
              <div className="ant-badge" style={{ marginBottom: '12px' }}>
                <FolderGit2 size={14} />
                <span>PORTFOLIO & PROOF</span>
              </div>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 700 }}>Things I Have Built & Accomplished</h2>
            </div>

            {/* Filter Tabs */}
            <div style={{ display: 'flex', gap: '8px', background: 'rgba(15, 23, 42, 0.8)', padding: '6px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
              {['all', 'systems', 'ai', 'web'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: '6px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    background: activeTab === tab ? '#06b6d4' : 'transparent',
                    color: activeTab === tab ? '#080c14' : 'var(--text-muted)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textTransform: 'capitalize',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
            {filteredProjects.map((project) => (
              <div key={project.id} className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff' }}>{project.title}</h3>
                    <span style={{
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-mono)',
                      background: 'rgba(6, 182, 212, 0.15)',
                      color: '#06b6d4',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      border: '1px solid rgba(6, 182, 212, 0.3)'
                    }}>
                      {project.impact}
                    </span>
                  </div>

                  <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.95rem' }}>
                    {project.description}
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                    {project.tech.map((t, i) => (
                      <span key={i} style={{
                        fontSize: '0.8rem',
                        background: 'rgba(255, 255, 255, 0.05)',
                        color: '#cbd5e1',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        border: '1px solid var(--border-light)'
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                      <ExternalLink size={14} /> Live View
                    </a>
                    <a href={project.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                      <Code2 size={16} /> Repository
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* INTERACTIVE MAKORRO STRENGTH CALCULATOR */}
        <section id="calculator" style={{ padding: '60px 0' }}>
          <div className="glass-panel" style={{ padding: '40px', background: 'linear-gradient(135deg, rgba(15,23,42,0.9), rgba(6,182,212,0.05))' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', alignItems: 'center' }}>
              <div>
                <div className="ant-badge" style={{ marginBottom: '12px', background: 'rgba(245, 158, 11, 0.1)', borderColor: 'rgba(245, 158, 11, 0.3)', color: '#f59e0b' }}>
                  <Zap size={14} />
                  <span>INTERACTIVE DEMO</span>
                </div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '12px' }}>The Makorro 50x Lift Ratio</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '24px' }}>
                  An ant easily lifts 50 times its body mass. Slide the weight below to see what a Makorro-built system will execute on your behalf.
                </p>

                <div style={{ marginBottom: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>System Resource Input:</span>
                    <span style={{ fontSize: '1rem', fontWeight: 700, color: '#06b6d4' }}>{calcWeight} MB RAM / Unit</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="500" 
                    value={calcWeight} 
                    onChange={(e) => setCalcWeight(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#06b6d4', cursor: 'pointer' }}
                  />
                </div>
              </div>

              <div style={{
                background: 'rgba(8, 12, 20, 0.8)',
                padding: '28px',
                borderRadius: '16px',
                border: '1px solid var(--border-glow)',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', uppercase: true, letterSpacing: '1px' }}>EQUIVALENT WORKLOAD CARRIED</div>
                <div style={{ fontSize: '3rem', fontWeight: 800, color: '#f59e0b', margin: '12px 0' }}>
                  {(calcWeight * 50).toLocaleString()} <span style={{ fontSize: '1.2rem', color: '#fff' }}>Req / sec</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: '#06b6d4' }}>
                  ⚡ Peak throughput under maximum pressure
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer style={{
        borderTop: '1px solid var(--border-light)',
        background: 'rgba(4, 6, 10, 0.95)',
        padding: '32px 24px',
        zIndex: 10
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
          <div>
            <div style={{ fontWeight: 700, color: '#fff', fontSize: '1rem' }}>
              makorro.com
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              © {new Date().getFullYear()} Makorro. Tiny Ant, Unlimited Capability. All rights reserved.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="https://github.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}>
              <Code2 size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}>
              <Globe size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}>
              <MessageSquare size={20} />
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
