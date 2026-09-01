import React, { useState, useEffect } from 'react';
import '../styles/LandingPage.css';

interface LandingPageProps {
  onLoginClick: () => void;
  onNavigateView: (view: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick, onNavigateView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeRole, setActiveRole] = useState<'principal' | 'teacher' | 'student' | 'parent' | 'accountant'>('principal');
  const [selectedModule, setSelectedModule] = useState<number | null>(null);
  const [activeAiDemo, setActiveAiDemo] = useState<'principal' | 'teacher' | 'analytics' | 'notice' | 'student'>('principal');

  // Monitor scroll for sticky navbar glass effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const rolesData = {
    principal: {
      title: "See the complete picture of your school.",
      desc: "Get an executive-level overview of daily operations. Monitor real-time student attendance, teacher performance, fee collections, and compliance indicators in one single view.",
      bullets: [
        "Interactive analytics dashboards with core KPIs",
        "AI-generated school performance summaries",
        "Direct communication channels with school heads and board members"
      ],
      stats: { label: "Daily Attendance", val: "94.6%", trend: "+2.1% from last week" }
    },
    teacher: {
      title: "Manage classes, attendance, assignments and communication.",
      desc: "Empower your educators with tools that eliminate paperwork. Take digital attendance in seconds, publish homework assignments, plan lessons, and grade students online.",
      bullets: [
        "Digital marksbook and auto-calculated academic averages",
        "Automated notifications to parents for homework and test results",
        "AI lesson planning drafts based on custom curriculum templates"
      ],
      stats: { label: "Classes Managed Today", val: "6 Periods", trend: "100% attendance recorded" }
    },
    student: {
      title: "Everything you need for your academic journey.",
      desc: "A personalized portal for students to track schedules, access digital resources, submit assignments, and review performance reports in a secure and fun environment.",
      bullets: [
        "Real-time timetable updates and exam routines",
        "Easy online assignment submissions with instant teacher feedback",
        "Access to digital library and resource repository"
      ],
      stats: { label: "Assignments Due", val: "2 Pending", trend: "Next due tomorrow 9 AM" }
    },
    parent: {
      title: "Stay connected with your child's progress.",
      desc: "Bridge the gap between home and school. Receive immediate push notifications for student attendance updates, check test grades, pay school fees, and communicate with teachers.",
      bullets: [
        "Real-time student check-in/check-out alerts",
        "Online fee payments with digital invoicing & receipts",
        "Direct chat channels to request leave or ask queries"
      ],
      stats: { label: "Outstanding Fees", val: "PKR 0", trend: "All dues cleared for August" }
    },
    accountant: {
      title: "Manage fees, salaries and financial reporting.",
      desc: "Simplify school accounting. Track automatic fee invoices, record online and cash collection ledgers, disburse teacher salaries, and generate audited financial statements.",
      bullets: [
        "Automated challan generation and late-fee calculations",
        "Integrated banking channels and cash-drawer registers",
        "Comprehensive payroll logs and staff tax deduction summaries"
      ],
      stats: { label: "This Month Collection", val: "PKR 1,248,500", trend: "72% collection rate achieved" }
    }
  };

  const modules = [
    { title: "Student Management", desc: "Detailed profiles, admissions, academic records, and behavior logs in a unified registry.", icon: "🎒" },
    { title: "Attendance", desc: "Digital check-ins for students and staff with automatic SMS alerts for absentees.", icon: "📅" },
    { title: "Academics", desc: "Flexible class scheduling, timetables, lesson planning, and digital syllabus tracking.", icon: "📖" },
    { title: "Examinations", desc: "Report cards, exam scheduling, grade books, and automatic result tabulations.", icon: "📝" },
    { title: "Fees & Finance", desc: "Pakistani-style fee challan generation, online payment gateway integration, and outstanding dues ledgers.", icon: "💳" },
    { title: "HR & Payroll", desc: "Staff directory, leave tracking, automated salary disbursement, and attendance integration.", icon: "👥" },
    { title: "Transport", desc: "Vehicle tracking, driver logs, route management, and student assignment listings.", icon: "🚌" },
    { title: "Library", desc: "Digital catalogue, issue/return ledger, automatic overdue alerts, and inventory tracker.", icon: "📚" },
    { title: "Communication", desc: "Broad announcements, parent portal chats, emails, and SMS alerts.", icon: "💬" },
    { title: "Reports & Analytics", desc: "Visual data dashboards showing attendance trends, financial reports, and grades.", icon: "📈" },
    { title: "AI Assistant", desc: "Natural language query logs, smart notices, and insights for administrators.", icon: "🤖" }
  ];

  return (
    <div className="landing-body">
      {/* Sticky Navbar */}
      <nav className={`landing-nav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img
            src="./EDULATICS-LOGO-BLACK_FONT.png"
            alt="EduLatics Logo"
            className="nav-logo"
            onError={(event) => {
              const img = event.currentTarget as HTMLImageElement;
              const fallback = document.createElement('span');
              fallback.className = 'nav-brand-title';
              fallback.textContent = 'EDULATICS';
              img.replaceWith(fallback);
            }}
          />
        </div>

        <div className="nav-links">
          <span className="nav-link-item" onClick={() => document.getElementById('modules')?.scrollIntoView({ behavior: 'smooth' })}>Product</span>
          <span className="nav-link-item" onClick={() => document.getElementById('modules')?.scrollIntoView({ behavior: 'smooth' })}>Modules</span>
          <span className="nav-link-item" onClick={() => document.getElementById('roles')?.scrollIntoView({ behavior: 'smooth' })}>Solutions</span>
          <span className="nav-link-item" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}>Pricing</span>
          <span className="nav-link-item" onClick={() => document.getElementById('onboarding')?.scrollIntoView({ behavior: 'smooth' })}>About Us</span>
          <span className="nav-link-item" onClick={() => document.getElementById('ai')?.scrollIntoView({ behavior: 'smooth' })}>Resources</span>
          <span className="nav-link-item" onClick={() => onNavigateView('contact')}>Contact Us</span>
        </div>

        <div className="nav-actions">
          <button className="btn-login" onClick={onLoginClick}>Login</button>
          <button className="btn-demo" onClick={() => onNavigateView('demo')}>Book a Demo</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="landing-section hero-section">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span>✨</span> AI-Powered School Management Platform
          </div>
          <h1 className="hero-title">
            Run Your Entire School.<br />
            <span className="highlight">Smarter, Simpler, Better.</span>
          </h1>
          <p className="hero-desc">
            EduLatics brings academics, administration, finance, communication, analytics and AI into one connected, cloud-based platform specifically configured for modern B2B educational institutions.
          </p>

          <div className="hero-ctas">
            <button className="btn-demo" onClick={() => onNavigateView('demo')}>
              Book a Demo &rarr;
            </button>
            <button className="btn-secondary-outline" onClick={() => document.getElementById('modules')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore Platform
            </button>
          </div>

          <div className="hero-trust-indicators">
            <div className="trust-item">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              Secure & Reliable
            </div>
            <div className="trust-item">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"></path></svg>
              B2B School Enterprise
            </div>
            <div className="trust-item">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M2 17l10 5 10-5M2 12l10 5 10-5M12 2L2 7l10 5 10-5-10-5z"></path></svg>
              Cloud Based
            </div>
            <div className="trust-item">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
              Role-Based Access
            </div>
          </div>
        </div>

        {/* Right side: Mockup Composition */}
        <div className="hero-mockup-wrapper">
          <div className="mockup-main">
            <div className="mockup-header">
              <div className="dot red"></div>
              <div className="dot yellow"></div>
              <div className="dot green"></div>
              <span style={{ fontSize: '0.7rem', color: '#64748b', marginLeft: '8px', fontFamily: 'monospace' }}>app.edulatics.com/principal</span>
            </div>
            <div className="mockup-body">
              {/* Mini Dashboard Preview */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-navy)' }}>Principal Dashboard</span>
                <span style={{ fontSize: '0.65rem', backgroundColor: 'var(--brand-green-light)', color: 'var(--brand-green)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>Live View</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
                <div style={{ backgroundColor: '#ffffff', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '0.6rem', color: '#64748b' }}>Total Active Students</div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--brand-navy)' }}>2,350</div>
                  <div style={{ fontSize: '0.55rem', color: 'var(--brand-green)', fontWeight: 600 }}>+4.5% last month</div>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '0.6rem', color: '#64748b' }}>Fee Collection Rate</div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--brand-navy)' }}>92.6%</div>
                  <div style={{ fontSize: '0.55rem', color: 'var(--brand-green)', fontWeight: 600 }}>PKR 1.2M Collected</div>
                </div>
              </div>
              <div style={{ backgroundColor: '#ffffff', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-light)', height: '100px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--brand-navy)' }}>Weekly Attendance Trend</span>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '60px', paddingBottom: '4px' }}>
                  <div style={{ width: '12%', height: '70%', backgroundColor: 'var(--brand-green)', borderRadius: '2px' }}></div>
                  <div style={{ width: '12%', height: '80%', backgroundColor: 'var(--brand-green)', borderRadius: '2px' }}></div>
                  <div style={{ width: '12%', height: '75%', backgroundColor: 'var(--brand-green)', borderRadius: '2px' }}></div>
                  <div style={{ width: '12%', height: '90%', backgroundColor: 'var(--brand-green)', borderRadius: '2px' }}></div>
                  <div style={{ width: '12%', height: '95%', backgroundColor: 'var(--brand-green)', borderRadius: '2px' }}></div>
                  <div style={{ width: '12%', height: '88%', backgroundColor: 'var(--brand-green)', borderRadius: '2px' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating phone mockup */}
          <div className="mockup-floating-phone">
            <div className="phone-speaker"></div>
            <div className="phone-screen">
              <div className="phone-header">
                <div className="phone-user">
                  <div className="phone-avatar">AR</div>
                  <div className="phone-user-info">
                    <span className="phone-username">Ali Raza</span>
                    <span className="phone-userrole">Student Profile</span>
                  </div>
                </div>
                <span style={{ fontSize: '0.55rem', backgroundColor: '#e2e8f0', padding: '1px 6px', borderRadius: '4px' }}>Class 9-A</span>
              </div>

              <div className="phone-stats">
                <div className="phone-stat-card">
                  <div className="phone-stat-val">96.2%</div>
                  <div className="phone-stat-lbl">Attendance</div>
                </div>
                <div className="phone-stat-card">
                  <div className="phone-stat-val">3</div>
                  <div className="phone-stat-lbl">Assignments</div>
                </div>
              </div>

              <div className="phone-classes">
                <div style={{ fontSize: '0.6rem', fontWeight: 700, marginBottom: '2px', color: 'var(--brand-navy)' }}>Today's Classes</div>
                <div className="phone-class-card">
                  <span className="phone-class-name">Mathematics</span>
                  <span className="phone-class-time">08:00 - 09:00</span>
                </div>
                <div className="phone-class-card" style={{ borderLeftColor: '#3b82f6' }}>
                  <span className="phone-class-name">Physics Lab</span>
                  <span className="phone-class-time">09:00 - 10:30</span>
                </div>
              </div>

              <div className="phone-fee-bar">
                <div style={{ fontWeight: 700 }}>Fee Challan Generated</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2px' }}>
                  <span>PKR 12,500</span>
                  <span style={{ textDecoration: 'underline', fontWeight: 700 }}>Pay Now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Strip */}
      <section className="value-strip">
        <div className="strip-grid">
          <div className="strip-card">
            <div className="strip-icon">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M4 22V4a2 2 0 012-2h12a2 2 0 012 2v18l-8-4-8 4z"></path></svg>
            </div>
            <h3 className="strip-title">All-in-One</h3>
            <p className="strip-desc">Academics, finance, HR, transport, library & admin tools in one workspace.</p>
          </div>
          <div className="strip-card">
            <div className="strip-icon">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
            </div>
            <h3 className="strip-title">Smart & Automated</h3>
            <p className="strip-desc">Save hours by automating challans, notifications, and results calculation.</p>
          </div>
          <div className="strip-card">
            <div className="strip-icon">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75"></path></svg>
            </div>
            <h3 className="strip-title">Connected School</h3>
            <p className="strip-desc">Bring students, parents, teachers, and school managers into one system.</p>
          </div>
          <div className="strip-card">
            <div className="strip-icon">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M21.21 15.89A10 10 0 118 2.83M22 12A10 10 0 0012 2v10z"></path></svg>
            </div>
            <h3 className="strip-title">Data-Driven</h3>
            <p className="strip-desc">Real-time attendance matrices, fee audits, and grade trends.</p>
          </div>
          <div className="strip-card">
            <div className="strip-icon">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0110 10c0 5.523-4.477 10-10 10S2 17.523 2 12h10V2z"></path></svg>
            </div>
            <h3 className="strip-title">AI-Powered</h3>
            <p className="strip-desc">Deploy intelligent agents to search logs and draft notifications instantly.</p>
          </div>
        </div>
      </section>

      {/* Dashboard Showcase Section */}
      <section className="landing-section light-bg" id="analytics">
        <div className="section-header">
          <span className="section-eyebrow">Enterprise Showcase</span>
          <h2 className="section-title">Centralized Command for School Leaders</h2>
          <p className="section-desc">
            Monitor complete academic performance, staff allocation, and financial data in real time. We built the EduLatics command interface specifically to address administrative workflows in B2B education setups.
          </p>
        </div>

        <div className="showcase-container">
          <div className="showcase-mockup">
            <div className="mockup-header">
              <div className="dot red"></div>
              <div className="dot yellow"></div>
              <div className="dot green"></div>
              <span style={{ fontSize: '0.75rem', color: '#64748b', marginLeft: '12px' }}>EduLatics Administrative Console &mdash; Active Term 2026</span>
            </div>
            <div className="showcase-dashboard">
              <div className="db-header">
                <span className="db-title">Executive Summary Dashboard</span>
                <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Date Range: August 2026</span>
              </div>

              {/* Grid Cards */}
              <div className="db-grid">
                <div className="db-card">
                  <div className="db-card-info">
                    <span className="db-card-label">Total Student Strength</span>
                    <span className="db-card-value">2,350</span>
                    <span className="db-card-trend">📈 +4.5% vs last term</span>
                  </div>
                  <div className="db-card-icon">👥</div>
                </div>

                <div className="db-card">
                  <div className="db-card-info">
                    <span className="db-card-label">Total Teaching Staff</span>
                    <span className="db-card-value">120</span>
                    <span className="db-card-trend">✅ 100% active allocation</span>
                  </div>
                  <div className="db-card-icon">👨‍🏫</div>
                </div>

                <div className="db-card">
                  <div className="db-card-info">
                    <span className="db-card-label">Average Attendance</span>
                    <span className="db-card-value">92.6%</span>
                    <span className="db-card-trend">📈 +3.2% from last week</span>
                  </div>
                  <div className="db-card-icon">📝</div>
                </div>

                <div className="db-card">
                  <div className="db-card-info">
                    <span className="db-card-label">Outstanding Fees Ledger</span>
                    <span className="db-card-value">PKR 342,000</span>
                    <span className="db-card-trend" style={{ color: '#ef4444' }}>⚠️ 8% overdue dues</span>
                  </div>
                  <div className="db-card-icon">💰</div>
                </div>
              </div>

              {/* Charts Row */}
              <div className="db-charts-row">
                <div className="chart-card">
                  <div className="chart-card-header">
                    <span className="chart-card-title">Daily Student Attendance Breakdown (This Week)</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--brand-green)', fontWeight: 600 }}>Avg: 92.6%</span>
                  </div>
                  <div className="chart-visual">
                    <div className="chart-bar-container">
                      <div className="chart-bar" style={{ height: '90%' }}></div>
                      <span className="chart-bar-label">Mon</span>
                    </div>
                    <div className="chart-bar-container">
                      <div className="chart-bar" style={{ height: '92%' }}></div>
                      <span className="chart-bar-label">Tue</span>
                    </div>
                    <div className="chart-bar-container">
                      <div className="chart-bar" style={{ height: '88%' }}></div>
                      <span className="chart-bar-label">Wed</span>
                    </div>
                    <div className="chart-bar-container">
                      <div className="chart-bar" style={{ height: '94%' }}></div>
                      <span className="chart-bar-label">Thu</span>
                    </div>
                    <div className="chart-bar-container">
                      <div className="chart-bar" style={{ height: '96%' }}></div>
                      <span className="chart-bar-label">Fri</span>
                    </div>
                    <div className="chart-bar-container">
                      <div className="chart-bar" style={{ height: '85%' }}></div>
                      <span className="chart-bar-label">Sat</span>
                    </div>
                  </div>
                </div>

                <div className="chart-card">
                  <div className="chart-card-header">
                    <span className="chart-card-title">Fee Collection Ratio</span>
                  </div>
                  <div className="donut-visual">
                    <div className="donut-circle">
                      <div className="donut-inner">
                        <span className="donut-val">72%</span>
                        <span className="donut-lbl">Collected</span>
                      </div>
                    </div>
                    <div className="donut-legend">
                      <div className="donut-legend-item">
                        <span className="legend-dot" style={{ backgroundColor: 'var(--brand-green)' }}></span>
                        <span>Paid (72%)</span>
                      </div>
                      <div className="donut-legend-item">
                        <span className="legend-dot" style={{ backgroundColor: '#fbbf24' }}></span>
                        <span>Pending (20%)</span>
                      </div>
                      <div className="donut-legend-item">
                        <span className="legend-dot" style={{ backgroundColor: '#ef4444' }}></span>
                        <span>Overdue (8%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom activity log mock */}
              <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid var(--border-light)', padding: '16px' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-navy)', marginBottom: '12px' }}>System Activity Audit</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '6px' }}>
                    <span style={{ color: 'var(--brand-navy)', fontWeight: 500 }}>Challans generated automatically for Term II</span>
                    <span style={{ color: '#64748b' }}>Just now &bull; System</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', paddingBottom: '2px' }}>
                    <span style={{ color: 'var(--brand-navy)', fontWeight: 500 }}>Attendance report dispatched to Principal's mailbox</span>
                    <span style={{ color: '#64748b' }}>2 hours ago &bull; AI Agent</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="landing-section" id="modules">
        <div className="section-header">
          <span className="section-eyebrow">Enterprise Core Modules</span>
          <h2 className="section-title">Everything Your School Needs. In One Platform.</h2>
          <p className="section-desc">
            No more fragmented spreadsheets or disjointed software applications. EduLatics offers a robust portfolio of B2B school modules that sync together seamlessly.
          </p>
        </div>

        <div className="modules-grid">
          {modules.map((m, idx) => (
            <div 
              key={idx} 
              className={`module-card ${selectedModule === idx ? 'active' : ''}`}
              onMouseEnter={() => setSelectedModule(idx)}
              onMouseLeave={() => setSelectedModule(null)}
            >
              <div className="module-card-icon">{m.icon}</div>
              <h3 className="module-card-title">{m.title}</h3>
              <p className="module-card-desc">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Role-Based Experience Section */}
      <section className="landing-section light-bg" id="roles">
        <div className="section-header">
          <span className="section-eyebrow">Custom Interfaces</span>
          <h2 className="section-title">Built for Everyone in Your School</h2>
          <p className="section-desc">
            An education system is a large community. EduLatics is configured with specialized, role-restricted portals that provide users exactly the controls they need.
          </p>
        </div>

        <div className="role-tabs-container">
          <div className="role-tabs">
            {(['principal', 'teacher', 'student', 'parent', 'accountant'] as const).map((role) => (
              <button
                key={role}
                className={`role-tab-btn ${activeRole === role ? 'active' : ''}`}
                onClick={() => setActiveRole(role)}
              >
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            ))}
          </div>

          <div className="role-content-box">
            <div className="role-details">
              <h3 className="role-title">{rolesData[activeRole].title}</h3>
              <p className="role-desc">{rolesData[activeRole].desc}</p>
              <ul className="role-bullets">
                {rolesData[activeRole].bullets.map((bullet, idx) => (
                  <li key={idx} className="role-bullet-item">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            <div className="role-preview-mockup">
              <div className="mockup-header" style={{ backgroundColor: '#f8fafc' }}>
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
                <span style={{ fontSize: '0.65rem', color: '#64748b', marginLeft: '6px' }}>Secure Portal Access</span>
              </div>
              <div style={{ padding: '24px', backgroundColor: '#ffffff' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--brand-green-light)', color: 'var(--brand-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.75rem' }}>
                      {activeRole.substring(0,2).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand-navy)' }}>{activeRole.toUpperCase()} PORTAL</div>
                      <div style={{ fontSize: '0.55rem', color: '#64748b' }}>Active Session</div>
                    </div>
                  </div>
                </div>
                
                <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', marginBottom: '4px' }}>{rolesData[activeRole].stats.label}</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-navy)' }}>{rolesData[activeRole].stats.val}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--brand-green)', fontWeight: 600, marginTop: '4px' }}>{rolesData[activeRole].stats.trend}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Differentiator Section */}
      <section className="landing-section ai-section dark-bg" id="ai">
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span className="section-eyebrow" style={{ backgroundColor: 'rgba(46, 155, 87, 0.2)', color: '#2E9B57' }}>AI Integration</span>
          <h2 className="section-title" style={{ color: '#ffffff' }}>The First Intelligent School Operating System</h2>
          <p className="section-desc" style={{ color: '#94a3b8', maxWidth: '800px', margin: '0 auto' }}>
            EduLatics embeds advanced AI directly into your administration, academics, and finances. Select an interactive demo tab below to see how our co-pilot processes operational requests for <strong style={{ color: '#ffffff' }}>Greenfield Grammar School</strong>.
          </p>
        </div>

        {/* Demo Tabs Selection */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
          {[
            { id: 'principal', label: 'Principal Co-Pilot', icon: '📊' },
            { id: 'teacher', label: 'Teacher Assistant', icon: '📝' },
            { id: 'analytics', label: 'AI Analytics Insights', icon: '📈' },
            { id: 'notice', label: 'Notice Broadcast', icon: '✉️' },
            { id: 'student', label: 'Student Tutor', icon: '🎓' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveAiDemo(tab.id as any)}
              style={{
                padding: '10px 18px',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: activeAiDemo === tab.id ? '#ffffff' : '#94a3b8',
                backgroundColor: activeAiDemo === tab.id ? 'var(--brand-green)' : 'rgba(255, 255, 255, 0.05)',
                border: activeAiDemo === tab.id ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* AI Demo Visual Interface */}
        <div className="ai-grid" style={{ marginBottom: '60px' }}>
          <div className="ai-details">
            {activeAiDemo === 'principal' && (
              <>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', marginBottom: '16px' }}>AI Principal Analytics Co-Pilot</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '20px' }}>
                  Ask administrative and operations questions in natural language. The AI queries raw school databases, identifies anomalies, generates reports, and suggests immediate remediations.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderLeft: '3px solid var(--brand-green)', fontSize: '0.85rem' }}>
                    <strong style={{ color: '#ffffff' }}>Automatic Data Parsing:</strong> Instantly parses attendance registers, fee schedules, and teacher logs.
                  </div>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderLeft: '3px solid var(--brand-green)', fontSize: '0.85rem' }}>
                    <strong style={{ color: '#ffffff' }}>Proactive Alert Generation:</strong> Identifies at-risk classes or branches before they impact performance averages.
                  </div>
                </div>
              </>
            )}

            {activeAiDemo === 'teacher' && (
              <>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', marginBottom: '16px' }}>AI Teacher Lesson & Exam Assistant</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '20px' }}>
                  Drastically reduce teacher preparation workloads. Automatically generate custom lesson plans, classroom MCQs, grading keys, and syllabus distribution structures aligned with national curriculums.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderLeft: '3px solid var(--brand-green)', fontSize: '0.85rem' }}>
                    <strong style={{ color: '#ffffff' }}>Quick Homework Generation:</strong> Create assignments and quizzes for specific subjects in seconds.
                  </div>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderLeft: '3px solid var(--brand-green)', fontSize: '0.85rem' }}>
                    <strong style={{ color: '#ffffff' }}>Automatic Answer Keys:</strong> Generate grading guides and model student answers instantly.
                  </div>
                </div>
              </>
            )}

            {activeAiDemo === 'analytics' && (
              <>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', marginBottom: '16px' }}>AI School Analytics Dashboards</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '20px' }}>
                  Consolidated reporting dashboards presenting key performance metrics for Greenfield Grammar School (Students: 1,850, Teachers: 96, Avg Attendance: 91.8%).
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderLeft: '3px solid var(--brand-green)', fontSize: '0.85rem' }}>
                    <strong style={{ color: '#ffffff' }}>Fee Collection:</strong> Collected PKR 2.4M, Pending PKR 680K, Overdue PKR 420K.
                  </div>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderLeft: '3px solid var(--brand-green)', fontSize: '0.85rem' }}>
                    <strong style={{ color: '#ffffff' }}>Risk Indicators:</strong> Class 9-A showing a 5.3% drop in monthly attendance consistency.
                  </div>
                </div>
              </>
            )}

            {activeAiDemo === 'notice' && (
              <>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', marginBottom: '16px' }}>AI Multi-Channel Notice Dispatch</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '20px' }}>
                  Convert simple instructions into professional notices. Generate unified drafts and deploy them simultaneously to the Parent App, SMS, and WhatsApp channels.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderLeft: '3px solid var(--brand-green)', fontSize: '0.85rem' }}>
                    <strong style={{ color: '#ffffff' }}>Principal Approval Flow:</strong> AI drafts, principal previews, single-click dispatches.
                  </div>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderLeft: '3px solid var(--brand-green)', fontSize: '0.85rem' }}>
                    <strong style={{ color: '#ffffff' }}>Universal Broadcast:</strong> Automatically formatted to fit SMS lengths, email layouts, and WhatsApp templates.
                  </div>
                </div>
              </>
            )}

            {activeAiDemo === 'student' && (
              <>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', marginBottom: '16px' }}>AI Interactive Student Tutor</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '20px' }}>
                  Give your students a safe, curriculum-isolated learning companion. Students ask doubts on homework or core concepts, and the AI answers using English and Urdu/Roman Urdu explanations.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderLeft: '3px solid var(--brand-green)', fontSize: '0.85rem' }}>
                    <strong style={{ color: '#ffffff' }}>Billingual Support:</strong> Roman Urdu/Urdu and English switching for clear concept assimilation.
                  </div>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderLeft: '3px solid var(--brand-green)', fontSize: '0.85rem' }}>
                    <strong style={{ color: '#ffffff' }}>Curriculum-Locked:</strong> The tutor stays within academic boundaries, avoiding unrelated internet responses.
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Interactive Chat Console Right Column */}
          <div className="ai-visual-chat" style={{ backgroundColor: 'rgba(15, 23, 42, 0.65)' }}>
            {activeAiDemo === 'principal' && (
              <>
                <div className="chat-header">
                  <div className="chat-ai-avatar">🤖</div>
                  <div className="chat-header-info">
                    <span className="chat-title" style={{ color: '#ffffff' }}>Principal AI Co-Pilot</span>
                    <span className="chat-status" style={{ color: 'var(--brand-green)' }}>connected to database</span>
                  </div>
                </div>
                <div className="chat-bubble user">
                  "Which classes have attendance below 85% this month?"
                </div>
                <div className="chat-bubble ai">
                  <strong>Scanning Greenfield Grammar School attendance database...</strong>
                  <p style={{ fontSize: '0.85rem', margin: '4px 0 10px 0' }}>I identified two classes failing the 85% attendance standard:</p>
                  
                  {/* Semantic colored comparative bar chart */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', margin: '12px 0', backgroundColor: 'rgba(15, 23, 42, 0.4)', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', marginBottom: '4px' }}>Class Attendance Comparison</div>
                    
                    {/* Class 6-A */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#f8fafc', marginBottom: '2px' }}>
                        <span>Class 6-A</span>
                        <span>93.6%</span>
                      </div>
                      <div style={{ height: '6px', width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
                        <div style={{ height: '100%', width: '93.6%', backgroundColor: '#2E9B57', borderRadius: '3px' }}></div> {/* Green: Healthy */}
                      </div>
                    </div>

                    {/* Class 7-B */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#f8fafc', marginBottom: '2px' }}>
                        <span>Class 7-B</span>
                        <span>91.2%</span>
                      </div>
                      <div style={{ height: '6px', width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
                        <div style={{ height: '100%', width: '91.2%', backgroundColor: '#3b82f6', borderRadius: '3px' }}></div> {/* Blue: Informational */}
                      </div>
                    </div>

                    {/* Class 9-A */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#f8fafc', marginBottom: '2px' }}>
                        <span style={{ color: '#ef4444' }}>Class 9-A (Girls Sec)</span>
                        <span style={{ color: '#ef4444' }}>82.1%</span>
                      </div>
                      <div style={{ height: '6px', width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
                        <div style={{ height: '100%', width: '82.1%', backgroundColor: '#ef4444', borderRadius: '3px' }}></div> {/* Red: Critical */}
                      </div>
                    </div>

                    {/* Class 10-B */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#f8fafc', marginBottom: '2px' }}>
                        <span style={{ color: '#f97316' }}>Class 10-B (Boys Sec)</span>
                        <span style={{ color: '#f97316' }}>84.4%</span>
                      </div>
                      <div style={{ height: '6px', width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
                        <div style={{ height: '100%', width: '84.4%', backgroundColor: '#f97316', borderRadius: '3px' }}></div> {/* Orange: Warning */}
                      </div>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>
                    💡 <strong>Suggested action:</strong> Issue automated warnings to parents of students with &gt;3 absentees in Class 9-A. Would you like me to draft this notice?
                  </p>
                </div>
              </>
            )}

            {activeAiDemo === 'teacher' && (
              <>
                <div className="chat-header">
                  <div className="chat-ai-avatar">🤖</div>
                  <div className="chat-header-info">
                    <span className="chat-title" style={{ color: '#ffffff' }}>Teacher Academic Copilot</span>
                    <span className="chat-status" style={{ color: 'var(--brand-green)' }}>curriculum files synced</span>
                  </div>
                </div>
                <div className="chat-bubble user">
                  "Generate Class 8-A Science MCQ test (Photosynthesis)"
                </div>
                <div className="chat-bubble ai">
                  <strong>Generating 3 MCQ questions for Class 8-A Science...</strong>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', margin: '10px 0', backgroundColor: 'rgba(15, 23, 42, 0.4)', padding: '12px', borderRadius: '8px', fontSize: '0.8rem', color: '#e2e8f0' }}>
                    <div>
                      <strong>Q1: What is the primary pigment used by plants to absorb light?</strong><br />
                      A) Carotenoid &bull; B) Chlorophyll &bull; C) Xanthophyll<br />
                      <span style={{ color: 'var(--brand-green)', fontSize: '0.75rem' }}>Answer Key: B (Chlorophyll)</span>
                    </div>
                    <hr style={{ border: 'none', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }} />
                    <div>
                      <strong>Q2: Which gas is released as a byproduct during photosynthesis?</strong><br />
                      A) Oxygen &bull; B) Carbon Dioxide &bull; C) Nitrogen<br />
                      <span style={{ color: 'var(--brand-green)', fontSize: '0.75rem' }}>Answer Key: A (Oxygen)</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ backgroundColor: 'var(--brand-green)', color: '#ffffff', border: 'none', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>Export to PDF</button>
                    <button style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.1)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>Save to Assignments</button>
                  </div>
                </div>
              </>
            )}

            {activeAiDemo === 'analytics' && (
              <>
                <div className="chat-header">
                  <div className="chat-ai-avatar">🤖</div>
                  <div className="chat-header-info">
                    <span className="chat-title" style={{ color: '#ffffff' }}>Greenfield Grammar Analytics Summary</span>
                    <span className="chat-status" style={{ color: 'var(--brand-green)' }}>refreshed 2m ago</span>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '12px' }}>
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Fee Collection Rate</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>PKR 2.4M</div>
                    <div style={{ fontSize: '0.6rem', color: 'var(--brand-green)' }}>85% Target Met</div>
                  </div>
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Outstanding Dues</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#f97316', marginTop: '2px' }}>PKR 420K</div>
                    <div style={{ fontSize: '0.6rem', color: '#ef4444' }}>8 Overdue Challans</div>
                  </div>
                </div>
                {/* Visual Area Chart simulation */}
                <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.4)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8', marginBottom: '8px' }}>
                    <span>Academic Average (Term I)</span>
                    <span style={{ color: '#2E9B57' }}>Class Average: 74.2%</span>
                  </div>
                  <div style={{ height: '80px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: '4px' }}>
                    <div style={{ width: '16%', height: '50%', backgroundColor: 'rgba(59, 130, 246, 0.3)', borderTop: '2px solid #3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontSize: '0.55rem', fontWeight: 'bold' }}>Eng</div>
                    <div style={{ width: '16%', height: '70%', backgroundColor: 'rgba(46, 155, 87, 0.3)', borderTop: '2px solid #2E9B57', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontSize: '0.55rem', fontWeight: 'bold' }}>Math</div>
                    <div style={{ width: '16%', height: '62%', backgroundColor: 'rgba(245, 158, 11, 0.3)', borderTop: '2px solid #f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontSize: '0.55rem', fontWeight: 'bold' }}>Sci</div>
                    <div style={{ width: '16%', height: '80%', backgroundColor: 'rgba(124, 58, 237, 0.3)', borderTop: '2px solid #7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontSize: '0.55rem', fontWeight: 'bold' }}>Urdu</div>
                    <div style={{ width: '16%', height: '55%', backgroundColor: 'rgba(239, 68, 68, 0.3)', borderTop: '2px solid #ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontSize: '0.55rem', fontWeight: 'bold' }}>Hist</div>
                  </div>
                </div>
              </>
            )}

            {activeAiDemo === 'notice' && (
              <>
                <div className="chat-header">
                  <div className="chat-ai-avatar">🤖</div>
                  <div className="chat-header-info">
                    <span className="chat-title" style={{ color: '#ffffff' }}>AI Notice Generator</span>
                    <span className="chat-status" style={{ color: 'var(--brand-green)' }}>ready to broadcast</span>
                  </div>
                </div>
                <div className="chat-bubble user">
                  "School will remain closed tomorrow due to heavy rain."
                </div>
                <div className="chat-bubble ai">
                  <strong>Notice generated successfully. Preview dispatch templates:</strong>
                  
                  <div style={{ display: 'flex', gap: '4px', margin: '8px 0' }}>
                    <span style={{ fontSize: '0.65rem', backgroundColor: 'var(--brand-green)', color: '#ffffff', padding: '2px 8px', borderRadius: '4px', cursor: 'pointer' }}>SMS</span>
                    <span style={{ fontSize: '0.65rem', backgroundColor: 'rgba(255,255,255,0.05)', color: '#94a3b8', padding: '2px 8px', borderRadius: '4px', cursor: 'pointer' }}>Parent App</span>
                    <span style={{ fontSize: '0.65rem', backgroundColor: 'rgba(255,255,255,0.05)', color: '#94a3b8', padding: '2px 8px', borderRadius: '4px', cursor: 'pointer' }}>WhatsApp</span>
                  </div>

                  <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.5)', padding: '10px', borderRadius: '6px', fontSize: '0.75rem', color: '#f8fafc', fontStyle: 'italic', border: '1px dashed rgba(255,255,255,0.1)' }}>
                    "Dear Parents, Greenfield Grammar School will remain closed tomorrow (September 1, 2026) due to heavy rainfall warning. Online classes will be conducted as per the regular timetable. Stay safe."
                  </div>
                  
                  <button style={{ backgroundColor: 'var(--brand-green)', color: '#ffffff', border: 'none', padding: '6px 12px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700, marginTop: '8px', cursor: 'pointer' }} onClick={() => alert('Broadcast sent to all parent registries.')}>
                    Approve &amp; Broadcast Notice
                  </button>
                </div>
              </>
            )}

            {activeAiDemo === 'student' && (
              <>
                <div className="chat-header">
                  <div className="chat-ai-avatar">🤖</div>
                  <div className="chat-header-info">
                    <span className="chat-title" style={{ color: '#ffffff' }}>Newton Academic Tutor</span>
                    <span className="chat-status" style={{ color: 'var(--brand-green)' }}>Class 8 Curriculum locked</span>
                  </div>
                </div>
                <div className="chat-bubble user">
                  "Newton's Second Law kya hai in simple Roman Urdu?"
                </div>
                <div className="chat-bubble ai">
                  <strong>Newton's Second Law (F = ma) explained in Roman Urdu:</strong>
                  <p style={{ fontSize: '0.8rem', lineHeight: 1.5, marginTop: '6px' }}>
                    Newton ka doosra qanoon kehta hai ke jab aap kisi object par force lagatay hain, toh woh accelerate (speed change) hota hai.
                  </p>
                  <p style={{ fontSize: '0.8rem', lineHeight: 1.5, marginTop: '4px' }}>
                    Formula: <strong style={{ color: 'var(--brand-green)' }}>Force (F) = mass (m) &times; acceleration (a)</strong>
                  </p>
                  <p style={{ fontSize: '0.8rem', lineHeight: 1.5, marginTop: '4px', color: '#94a3b8' }}>
                    Example: Agar aap ek halki gaind (light mass) aur bhaari pathar (heavy mass) dono ko barabar zor se phenkein, toh gaind zyada speed se aagay jayegi kyunki uski mass kam hai.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Workflow Visualizations */}
        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '50px' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', textAlign: 'center', marginBottom: '32px' }}>Operational AI Automations</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
            {/* Workflow 1 */}
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', padding: '24px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff', marginBottom: '16px' }}>Data Audit & Action Flow</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', color: '#94a3b8' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ backgroundColor: 'var(--brand-green)', color: '#ffffff', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', fontSize: '0.65rem', fontWeight: 'bold', justifyContent: 'center' }}>1</span>
                  <span><strong>School Registers:</strong> Data collected from student check-ins and challan payments.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ backgroundColor: 'var(--brand-green)', color: '#ffffff', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', fontSize: '0.65rem', fontWeight: 'bold', justifyContent: 'center' }}>2</span>
                  <span><strong>EduLatics Layer:</strong> Automated ingestion and anomaly checking.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ backgroundColor: 'var(--brand-green)', color: '#ffffff', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', fontSize: '0.65rem', fontWeight: 'bold', justifyContent: 'center' }}>3</span>
                  <span><strong>AI Audit Engine:</strong> Runs correlation audits to detect drop in attendance or unpaid ledger alerts.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ backgroundColor: 'var(--brand-green)', color: '#ffffff', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', fontSize: '0.65rem', fontWeight: 'bold', justifyContent: 'center' }}>4</span>
                  <span><strong>Remediation Suggestion:</strong> Prompts administrators with custom drafted email/SMS alerts to take action.</span>
                </div>
              </div>
            </div>

            {/* Workflow 2 */}
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', padding: '24px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff', marginBottom: '16px' }}>Multi-Channel Emergency Notice Flow</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', color: '#94a3b8' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ backgroundColor: 'var(--brand-green)', color: '#ffffff', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', fontSize: '0.65rem', fontWeight: 'bold', justifyContent: 'center' }}>1</span>
                  <span><strong>Principal Entry:</strong> Simple input like "School will remain closed tomorrow due to heavy rain."</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ backgroundColor: 'var(--brand-green)', color: '#ffffff', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', fontSize: '0.65rem', fontWeight: 'bold', justifyContent: 'center' }}>2</span>
                  <span><strong>AI Notice Drafting:</strong> Expands entry into formal notices customized for different channels.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ backgroundColor: 'var(--brand-green)', color: '#ffffff', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', fontSize: '0.65rem', fontWeight: 'bold', justifyContent: 'center' }}>3</span>
                  <span><strong>Principal Approval:</strong> Principal reviews notice and clicks single button approval.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ backgroundColor: 'var(--brand-green)', color: '#ffffff', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', fontSize: '0.65rem', fontWeight: 'bold', justifyContent: 'center' }}>4</span>
                  <span><strong>Universal Dispatch:</strong> Automatically broadcasts via SMS, WhatsApp, and Parent App notification templates.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Onboarding / How It Works Section */}
      <section className="landing-section" id="onboarding">
        <div className="section-header">
          <span className="section-eyebrow">Enterprise Onboarding</span>
          <h2 className="section-title">Four Steps to Power Up Your School</h2>
          <p className="section-desc">
            We understand that transferring school data can be a daunting process. Our specialized deployment teams manage everything, ensuring zero service disruptions.
          </p>
        </div>

        <div className="onboarding-grid">
          <div className="step-card">
            <div className="step-num">01</div>
            <h3 className="step-title">Register Your School</h3>
            <p className="step-desc">Book a consultation session with our sales engineers to map out your school branches and requirements.</p>
          </div>
          <div className="step-card">
            <div className="step-num">02</div>
            <h3 className="step-title">EduLatics Configuration</h3>
            <p className="step-desc">We configure your specific fee structures, grading systems, timetables, and user credentials.</p>
          </div>
          <div className="step-card">
            <div className="step-num">03</div>
            <h3 className="step-title">Data Migration</h3>
            <p className="step-desc">Upload your staff and student spreadsheets securely. Our database engineers verify data alignment before launch.</p>
          </div>
          <div className="step-card">
            <div className="step-num">04</div>
            <h3 className="step-title">Go Live & Training</h3>
            <p className="step-desc">We conduct live training programs for teachers and administrative staff. Your portals are activated immediately.</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="landing-section light-bg" id="pricing">
        <div className="section-header">
          <span className="section-eyebrow">Institutional Pricing</span>
          <h2 className="section-title">Simple, Scalable Plans Built Around Your School</h2>
          <p className="section-desc">
            All plans are configured to your institution's student strength and operational requirements. Contact us for custom quotes and onboarding.
          </p>
        </div>

        <div className="pricing-grid">
          {/* Plan 1: Standard */}
          <article className="plan-card">
            <h3 className="plan-name">Standard</h3>
            <span className="plan-tier-limit">Up to 300 students</span>
            <p className="plan-desc">Essential school operations and core digital administration.</p>
            <div className="plan-price-tag">Contact us for pricing</div>
            <ul className="plan-features-list">
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Student information &amp; admissions registry</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Digital daily attendance tracking &amp; absentee alerts</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Academic class scheduling &amp; timetable management</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Examination grade books &amp; digital report cards</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Automated fee challan generation &amp; ledger tracking</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Dedicated Teacher and Parent portal access</span>
              </li>
            </ul>
            <button className="btn-demo plan-btn" onClick={() => onNavigateView('demo')}>
              Request a Quote &rarr;
            </button>
          </article>

          {/* Plan 2: Professional */}
          <article className="plan-card highlight-plan">
            <span className="plan-badge">Recommended</span>
            <h3 className="plan-name">Professional</h3>
            <span className="plan-tier-limit">300–750 students</span>
            <p className="plan-desc">Comprehensive management for growing institutions requiring deeper operational visibility.</p>
            <div className="plan-price-tag">Contact us for pricing</div>
            <ul className="plan-features-list">
              <li className="plan-feature-item" style={{ fontWeight: 700, color: 'var(--brand-green)' }}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Everything in Standard, plus:</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Advanced multi-class exam analytics &amp; automated results</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Comprehensive fee ledger, online receipts &amp; overdue dues</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>HR management, staff attendance &amp; automated payroll</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Multi-channel notice broadcasting &amp; instant notifications</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Granular role permissions (Principal, Teacher, Accountant, Parent)</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Executive performance summary dashboards &amp; visual trends</span>
              </li>
            </ul>
            <button className="btn-demo plan-btn" onClick={() => onNavigateView('demo')}>
              Request a Quote &rarr;
            </button>
          </article>

          {/* Plan 3: Premium */}
          <article className="plan-card">
            <h3 className="plan-name">Premium</h3>
            <span className="plan-tier-limit">750+ students</span>
            <p className="plan-desc">Advanced operational intelligence with integrated AI co-pilots for large schools.</p>
            <div className="plan-price-tag">Contact us for pricing</div>
            <ul className="plan-features-list">
              <li className="plan-feature-item" style={{ fontWeight: 700, color: 'var(--brand-green)' }}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Everything in Professional, plus:</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>AI Principal Co-Pilot for natural language queries &amp; anomalies</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>AI Teacher Assistant for lesson plans, quizzes &amp; answer keys</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>AI Multi-Channel Notice Dispatch (SMS, WhatsApp, Parent App)</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>AI Student Academic Tutor with bilingual explanations</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Real-time data audit engines &amp; proactive risk alerts</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Priority onboarding &amp; dedicated deployment support</span>
              </li>
            </ul>
            <button className="btn-demo plan-btn" onClick={() => onNavigateView('demo')}>
              Request a Quote &rarr;
            </button>
          </article>

          {/* Plan 4: Custom */}
          <article className="plan-card">
            <h3 className="plan-name">Custom</h3>
            <span className="plan-tier-limit">Tailored implementation</span>
            <p className="plan-desc">Bespoke configuration, custom integrations, and dedicated infrastructure for school networks.</p>
            <div className="plan-price-tag">Contact us for pricing</div>
            <ul className="plan-features-list">
              <li className="plan-feature-item" style={{ fontWeight: 700, color: 'var(--brand-green)' }}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Everything in Premium, plus:</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Multi-campus sync &amp; centralized network command</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Custom institutional workflow &amp; grade structure modeling</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Tailored banking &amp; payment gateway integrations</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Custom AI automation scripts &amp; specialized reporting pipelines</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Dedicated database shard &amp; 99.9% uptime SLA guarantee</span>
              </li>
              <li className="plan-feature-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                <span>Assigned data migration engineer &amp; custom staff training</span>
              </li>
            </ul>
            <button className="btn-secondary-outline plan-btn" onClick={() => onNavigateView('contact')}>
              Contact Us &rarr;
            </button>
          </article>
        </div>
      </section>

      {/* Security Section */}
      <section className="landing-section">
        <div className="section-header">
          <span className="section-eyebrow">Enterprise Security</span>
          <h2 className="section-title">Designed for Ultimate Data Privacy</h2>
          <p className="section-desc">
            Student and financial records are protected with industry-standard compliance layers.
          </p>
        </div>

        <div className="security-grid">
          <div className="security-card">
            <div className="security-icon">🔒</div>
            <h4 className="security-title">Role-Based Access</h4>
            <p className="security-desc">Strict authorization ensures teachers, parents, and accountants only access appropriate modules.</p>
          </div>
          <div className="security-card">
            <div className="security-icon">🔑</div>
            <h4 className="security-title">Secure Authentication</h4>
            <p className="security-desc">Encrypted passwords and login session handling to protect access.</p>
          </div>
          <div className="security-card">
            <div className="security-icon">🌐</div>
            <h4 className="security-title">Tenant Data Isolation</h4>
            <p className="security-desc">Each school system operates in a partitioned container preventing data cross-leakage.</p>
          </div>
          <div className="security-card">
            <div className="security-icon">💾</div>
            <h4 className="security-title">Automated Backups</h4>
            <p className="security-desc">Hourly database snapshots saved in encrypted cloud storage to ensure data persistence.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="landing-section final-cta-section" id="cta">
        <div className="cta-box">
          <h2 className="cta-title">Ready to Transform Your School?</h2>
          <p className="cta-desc">
            See how EduLatics can simplify your daily school operations and build a connected education community.
          </p>
          <div className="cta-actions">
            <button className="btn-demo" onClick={() => onNavigateView('demo')}>
              Book a Demo &rarr;
            </button>
            <button className="btn-secondary-outline" onClick={() => onNavigateView('contact')}>
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer Bottom Bar */}
      <footer className="landing-footer">
        <div className="footer-features-grid">
          <div className="footer-feature-item">
            <span className="footer-feature-icon">☁️</span>
            <div>
              <div className="footer-feature-title">Cloud Based Infrastructure</div>
              <div className="footer-feature-desc">Access from anywhere, anytime on any device.</div>
            </div>
          </div>
          <div className="footer-feature-item">
            <span className="footer-feature-icon">🛡️</span>
            <div>
              <div className="footer-feature-title">Secure &amp; Compliant</div>
              <div className="footer-feature-desc">Your school data is always encrypted and protected.</div>
            </div>
          </div>
          <div className="footer-feature-item">
            <span className="footer-feature-icon">🔄</span>
            <div>
              <div className="footer-feature-title">Regular Feature Updates</div>
              <div className="footer-feature-desc">We add new modules and reports continuously.</div>
            </div>
          </div>
          <div className="footer-feature-item">
            <span className="footer-feature-icon">☎️</span>
            <div>
              <div className="footer-feature-title">24/7 Dedicated Support</div>
              <div className="footer-feature-desc">Our teams are available for direct messaging and support.</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginTop: '40px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px' }}>
          <div style={{ color: '#64748b', fontSize: '0.8rem' }}>
            &copy; {new Date().getFullYear()} EduLatics School Management Ecosystem. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '20px', fontSize: '0.85rem' }}>
            <span
              style={{ color: '#cbd5e1', cursor: 'pointer' }}
              onClick={() => onNavigateView('demo')}
            >
              Book a Demo
            </span>
            <span
              style={{ color: '#cbd5e1', cursor: 'pointer' }}
              onClick={() => onNavigateView('contact')}
            >
              Contact Us
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
