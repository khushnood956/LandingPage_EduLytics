import React, { useState, useEffect } from 'react';
import logoImg from '../assets/logo.png';
import logoWhiteImg from '../assets/logo-white.png';
import '../styles/LandingPage.css';

interface LandingPageProps {
  onLoginClick: () => void;
  onNavigateView: (view: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePortalTab, setActivePortalTab] = useState<'principal' | 'teacher' | 'admin'>('principal');
  const [activeRole, setActiveRole] = useState<'principal' | 'teacher' | 'student' | 'parent' | 'accountant' | 'administration'>('principal');
  const [activeAiDemo, setActiveAiDemo] = useState<'attendance' | 'teacher' | 'finance' | 'student'>('attendance');
  const [mobilePricingIndex, setMobilePricingIndex] = useState<number>(1);
  
  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    schoolName: '',
    subject: 'Request a Demo',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        schoolName: '',
        subject: 'Request a Demo',
        message: ''
      });
    }, 4000);
  };

  const rolesData = {
    principal: {
      tag: "School Leadership",
      title: "Executive Oversight & Strategic Governance",
      desc: "Empower school leadership with instantaneous, high-level operational visibility. Monitor real-time student attendance, faculty schedules, revenue collections, and risk flags across all classes.",
      bullets: [
        "Consolidated KPI dashboard tracking attendance, revenue, and academic averages",
        "Automated alerts identifying at-risk classes or chronic absenteeism",
        "Institutional notice approvals and broadcast governance"
      ],
      stats: { label: "Daily Student Attendance", val: "94.2%", trend: "+2.8% vs last month", status: "Healthy" },
      mockupBadge: "Principal Executive Console",
      mockupAction: "Class 9-A attendance warning flagged"
    },
    teacher: {
      tag: "Faculty & Academics",
      title: "Streamlined Classroom Workflows",
      desc: "Free educators from administrative overhead. Enable teachers to take attendance in seconds, record marks, distribute digital assignments, and leverage AI for test question preparation.",
      bullets: [
        "Rapid 1-click digital attendance registers for assigned classes",
        "Comprehensive marksbook with automatic grade conversions and weighting",
        "AI-assisted classroom MCQ generator tailored to grade levels"
      ],
      stats: { label: "Assignments Active", val: "4 Classes", trend: "100% registers marked", status: "Up to Date" },
      mockupBadge: "Teacher Academic Portal",
      mockupAction: "Midterm grading compiled for Class 10-B"
    },
    student: {
      tag: "Student Life",
      title: "Personalized Academic Hub",
      desc: "Provide students with a clean, organized digital portal to track daily class schedules, submit homework, view exam scorecards, and review their personal attendance record.",
      bullets: [
        "Digital assignment repository with file attachments and submission tracking",
        "Instant access to published term exam results and subject scorecards",
        "Personal attendance calendar and official school notice board"
      ],
      stats: { label: "Current GPA", val: "3.85 / 4.0", trend: "Top 5% of class section", status: "Excellent" },
      mockupBadge: "Student Academic Dashboard",
      mockupAction: "Biology assignment submitted on time"
    },
    parent: {
      tag: "Home & Family",
      title: "Transparent Child Progress & Finance",
      desc: "Keep parents informed and engaged. Provide real-time visibility into attendance records, academic report cards, official school announcements, and digital fee invoices.",
      bullets: [
        "Immediate daily attendance status updates for all enrolled children",
        "Printable fee challans and real-time payment status tracking",
        "Direct submission of student leave requests with institutional status tracking"
      ],
      stats: { label: "Term Fee Status", val: "Paid", trend: "Challan #48102 Settled", status: "Current" },
      mockupBadge: "Parent Portal",
      mockupAction: "Leave request approved for Nov 14"
    },
    accountant: {
      tag: "Finance & Accounts",
      title: "Automated Tuition & Ledger Control",
      desc: "Eliminate manual bookkeeping errors. Generate standardized Pakistani bank-style fee challans, record daily payments, and track overdue accounts automatically.",
      bullets: [
        "Single-click batch fee challan generation tailored to grade structures",
        "Real-time collection reconciliation with outstanding dues ledgers",
        "Comprehensive financial audit logs and receivable breakdowns"
      ],
      stats: { label: "Monthly Collection Rate", val: "93.4%", trend: "PKR 3.85M of 4.12M", status: "On Track" },
      mockupBadge: "Finance & Accounts Ledger",
      mockupAction: "84 Challans reconciled today"
    },
    administration: {
      tag: "Campus Operations",
      title: "Centralized Institutional Control",
      desc: "Configure and manage the foundational parameters of your institution. Control staff directories, manage bulk student enrollments, set up timetables, and enforce role permissions.",
      bullets: [
        "Bulk CSV student admission and staff profile imports",
        "Academic term, class section, and subject allocation management",
        "Strict role-based access control and tenant audit security"
      ],
      stats: { label: "System Status", val: "100% Configured", trend: "118 Staff | 2,450 Students", status: "Active" },
      mockupBadge: "Administration Hub",
      mockupAction: "Term 2 timetable allocations synced"
    }
  };

  const operationalModules = [
    {
      title: "Student Information System",
      tag: "Core Registry",
      desc: "Unified student profiles, digital admission records, family linkages, and academic records in a secure, searchable directory.",
      features: ["Digital enrollment & admission forms", "Profile & family emergency contacts", "Historical academic transcripts"]
    },
    {
      title: "Attendance Management",
      tag: "Daily Operations",
      desc: "Rapid digital attendance registers for students and staff with automatic percentage calculations and absentee reporting.",
      features: ["Single-click classroom roll calls", "Automated monthly attendance sheets", "Chronic absentee warning flags"]
    },
    {
      title: "Classes & Academics",
      tag: "Curriculum",
      desc: "Flexible configuration of academic years, terms, class sections, subject mappings, and teacher allocations.",
      features: ["Multi-section grade structures", "Subject & teacher allocation", "Academic calendar & term milestones"]
    },
    {
      title: "Assignments & Homework",
      tag: "Learning",
      desc: "End-to-end digital homework workflow allowing teachers to create, attach materials, collect, and grade assignments.",
      features: ["Digital assignment distribution", "Submission tracking & deadlines", "Teacher scoring & feedback notes"]
    },
    {
      title: "Examinations & Report Cards",
      tag: "Assessment",
      desc: "Comprehensive exam scheduling, subject marks entry, automatic grade conversions, and printable report card generation.",
      features: ["Configurable grading scales & rules", "Batch marks entry for faculty", "Standardized term report cards"]
    },
    {
      title: "Fees & Accounts",
      tag: "Finance",
      desc: "Pakistani standard fee challan generation, customized fee heads, payment recording, and real-time dues ledgers.",
      features: ["3-copy printable fee challans", "Outstanding balance ledgers", "Collection status dashboards"]
    },
    {
      title: "Notices & Announcements",
      tag: "Communication",
      desc: "Publish institutional notices, event circulars, and urgent announcements directly to role-filtered user portal dashboards.",
      features: ["Role-targeted bulletin posts", "School-wide circular publishing", "Important policy alerts"]
    }
  ];

  const roadmapModules = [
    {
      title: "Library Management",
      status: "In Development",
      desc: "Digital cataloging of books, barcode check-in/check-out tracking, inventory auditing, and automated overdue alerts."
    },
    {
      title: "Transport & Fleet Operations",
      status: "In Development",
      desc: "Bus route optimization, student stop allocations, vehicle maintenance tracking, and driver log management."
    },
    {
      title: "Intelligent Teaching Workflows",
      status: "Planned",
      desc: "Next-gen AI syllabus planning, curriculum topic breakdown into daily lesson sequences, and structured lesson pacing."
    },
    {
      title: "Adaptive Syllabus Adjustments",
      status: "Planned",
      desc: "Dynamic recalibration of academic schedules to automatically adapt remaining teaching loads around unplanned school holidays."
    }
  ];

  const pricingTiers = [
    {
      name: "Starter",
      badge: "Small Schools",
      desc: "Essential digital tools for institutions modernizing core student records and daily operations.",
      features: [
        "Student Information System (SIS)",
        "Daily Digital Attendance Registers",
        "Classes & Subject Allocation",
        "Institutional Notice Board",
        "Staff & Student Role Portals",
        "Standard Email Support"
      ],
      ctaText: "Contact Us",
      isPopular: false
    },
    {
      name: "Standard",
      badge: "Most Popular",
      desc: "The complete academic and financial operating system for established K-12 schools.",
      features: [
        "Everything in Starter, plus:",
        "Fee Challan & Accounts Ledger",
        "Examinations & Report Card Generation",
        "Assignments & Homework System",
        "Dedicated Parent & Student Portals",
        "Custom Fee Head Configurations",
        "Priority Support & Setup Assistance"
      ],
      ctaText: "Request Demo",
      isPopular: true
    },
    {
      name: "Premium",
      badge: "AI Powered",
      desc: "Advanced school management supercharged with our intelligent data assistant and analytics.",
      features: [
        "Everything in Standard, plus:",
        "Role-Aware AI School Assistant",
        "AI Multiple-Choice Question (MCQ) Generator",
        "Executive Leadership Analytics Dashboards",
        "Attendance Trend & Anomaly Detection",
        "Staff Leave & Permission Requests",
        "Dedicated Onboarding Specialist"
      ],
      ctaText: "Talk to Our Team",
      isPopular: false
    },
    {
      name: "Enterprise",
      badge: "School Networks",
      desc: "Tailored multi-campus infrastructure, dedicated account management, and custom migrations.",
      features: [
        "Everything in Premium, plus:",
        "Multi-Branch Unified Architecture",
        "Custom Legacy Data Migration",
        "Custom Permission & Role Engineering",
        "SLA & 24/7 Priority Support",
        "Personalized On-Site Staff Training",
        "Quarterly Business Reviews"
      ],
      ctaText: "Contact Us",
      isPopular: false
    }
  ];

  return (
    <div className="landing-body">
      {/* 1. Definitive Adaptive Navbar */}
      <nav className={`landing-nav ${isScrolled ? 'scrolled' : 'at-top-dark'}`}>
        <div className="nav-container">
          <div className="nav-left nav-brand" onClick={() => scrollTo('home')}>
            <img
              src={isScrolled ? logoImg : logoWhiteImg}
              alt="EduLatics Logo"
              className="nav-logo"
              onError={(event) => {
                const img = event.currentTarget as HTMLImageElement;
                const fallback = document.createElement('span');
                fallback.className = isScrolled ? 'nav-brand-title' : 'nav-brand-title white-text';
                fallback.textContent = 'EDULATICS';
                img.replaceWith(fallback);
              }}
            />
          </div>

          <div className="nav-center nav-links">
            <span className="nav-link-item" onClick={() => scrollTo('home')}>Home</span>
            <span className="nav-link-item" onClick={() => scrollTo('platform')}>Platform</span>
            <span className="nav-link-item" onClick={() => scrollTo('showcase')}>Portals</span>
            <span className="nav-link-item" onClick={() => scrollTo('ai')}>AI</span>
            <span className="nav-link-item" onClick={() => scrollTo('roles')}>Roles</span>
            <span className="nav-link-item" onClick={() => scrollTo('modules')}>Modules</span>
            <span className="nav-link-item" onClick={() => scrollTo('how-it-works')}>How It Works</span>
            <span className="nav-link-item" onClick={() => scrollTo('pricing')}>Pricing</span>
            <span className="nav-link-item" onClick={() => scrollTo('about')}>About</span>
            <span className="nav-link-item" onClick={() => scrollTo('contact')}>Contact</span>
          </div>

          <div className="nav-right nav-actions">
            <button className={`btn-login ${!isScrolled ? 'dark-nav-btn' : ''}`} onClick={onLoginClick}>Login</button>
            <button className="btn-demo" onClick={() => scrollTo('contact')}>Request Demo</button>
          </div>
          
          <button 
            className={`hamburger-menu-btn ${!isScrolled ? 'white-icon' : ''}`} 
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
        
        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-menu-overlay" onClick={() => setMobileMenuOpen(false)}>
            <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
              <div className="mobile-menu-header">
                <span className="mobile-menu-brand">EduLatics Menu</span>
                <button className="mobile-menu-close" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
              <div className="mobile-links-list">
                <span className="mobile-link" onClick={() => scrollTo('home')}>Home</span>
                <span className="mobile-link" onClick={() => scrollTo('platform')}>Platform</span>
                <span className="mobile-link" onClick={() => scrollTo('showcase')}>Live Portals</span>
                <span className="mobile-link" onClick={() => scrollTo('ai')}>AI Assistant</span>
                <span className="mobile-link" onClick={() => scrollTo('roles')}>Role Portals</span>
                <span className="mobile-link" onClick={() => scrollTo('modules')}>Modules</span>
                <span className="mobile-link" onClick={() => scrollTo('how-it-works')}>How It Works</span>
                <span className="mobile-link" onClick={() => scrollTo('pricing')}>Pricing</span>
                <span className="mobile-link" onClick={() => scrollTo('about')}>About</span>
                <span className="mobile-link" onClick={() => scrollTo('contact')}>Contact</span>
              </div>
              <div className="mobile-menu-footer">
                <button className="btn-login" style={{ width: '100%', marginBottom: '10px' }} onClick={onLoginClick}>Login to Portal</button>
                <button className="btn-demo" style={{ width: '100%', justifyContent: 'center' }} onClick={() => scrollTo('contact')}>Request Demo</button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* CHAPTER 1 — DARK HERO (Desktop 44/56, Mobile Stacked) */}
      <section className="dark-hero" id="home">
        <div className="dark-hero-container">
          {/* Left Column */}
          <div className="hero-left-column">
            <div className="hero-eyebrow-pill">
              <span className="pulse-dot"></span> AI-POWERED SCHOOL MANAGEMENT PLATFORM
            </div>

            <h1 className="hero-headline">
              Run Your Entire School.<br />
              <span className="highlight-soft">Smarter, Simpler, Better.</span>
            </h1>

            <p className="hero-paragraph">
              EduLatics connects academics, administration, finance, communication, analytics, and AI into one cloud-based platform for modern schools.
            </p>

            <div className="hero-cta-group">
              <button className="btn-demo hero-btn-main" onClick={() => scrollTo('contact')}>
                Request Demo <span className="btn-arrow">&rarr;</span>
              </button>
              <button className="btn-secondary-outline dark-hero-btn" onClick={() => scrollTo('showcase')}>
                Explore Platform
              </button>
            </div>

            <div className="hero-trust-row">
              <div className="trust-badge">
                <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                <span>Secure & Reliable</span>
              </div>
              <div className="trust-badge">
                <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>
                <span>Cloud Based</span>
              </div>
              <div className="trust-badge">
                <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path></svg>
                <span>Role-Based Access</span>
              </div>
              <div className="trust-badge">
                <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                <span>Multi-Tenant</span>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="hero-right-column">
            <div className="hero-browser-frame">
              <div className="browser-top-bar">
                <div className="browser-dots">
                  <span className="b-dot red"></span>
                  <span className="b-dot yellow"></span>
                  <span className="b-dot green"></span>
                </div>
                <div className="browser-url-pill">
                  <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                  <span>app.edulatics.com/principal/dashboard</span>
                </div>
                <div className="browser-live-badge">
                  <span className="live-dot-green"></span> Live
                </div>
              </div>

              <div className="browser-dashboard-content">
                <div className="dash-inst-header">
                  <div>
                    <h3 className="dash-school-title">Greenfield Grammar School</h3>
                    <span className="dash-session-sub">Executive Overview • Academic Session 2025-2026</span>
                  </div>
                  <div className="dash-role-badge">Principal Console</div>
                </div>

                <div className="dash-kpi-grid">
                  <div className="dash-kpi-item">
                    <span className="kpi-lbl">Total Students</span>
                    <span className="kpi-val">2,450</span>
                    <span className="kpi-tag positive">+4.8% growth</span>
                  </div>
                  <div className="dash-kpi-item">
                    <span className="kpi-lbl">Attendance Rate</span>
                    <span className="kpi-val">94.2%</span>
                    <span className="kpi-tag positive">Healthy (2,308 Present)</span>
                  </div>
                  <div className="dash-kpi-item">
                    <span className="kpi-lbl">Fee Collection</span>
                    <span className="kpi-val">PKR 3.85M</span>
                    <span className="kpi-tag positive">93.4% collected</span>
                  </div>
                  <div className="dash-kpi-item">
                    <span className="kpi-lbl">Active Faculty</span>
                    <span className="kpi-val">118</span>
                    <span className="kpi-tag neutral">100% logs marked</span>
                  </div>
                </div>

                <div className="dash-split-analytics">
                  <div className="dash-analytic-box">
                    <div className="box-title-row">
                      <span>Attendance & Sections</span>
                      <span className="box-pill">Today</span>
                    </div>
                    <div className="hero-attendance-split">
                      <div className="hero-mini-donut">
                        <svg viewBox="0 0 100 100" className="mini-donut-svg">
                          <circle cx="50" cy="50" r="38" className="donut-bg" />
                          <circle cx="50" cy="50" r="38" className="donut-segment present" strokeDasharray="224.8 238.7" strokeDashoffset="0" />
                          <circle cx="50" cy="50" r="38" className="donut-segment absent" strokeDasharray="9.1 238.7" strokeDashoffset="-224.8" />
                          <circle cx="50" cy="50" r="38" className="donut-segment late" strokeDasharray="4.8 238.7" strokeDashoffset="-233.9" />
                        </svg>
                        <div className="mini-donut-center">
                          <strong>94.2%</strong>
                          <span>Present</span>
                        </div>
                      </div>

                      <div className="hero-class-bars">
                        <div className="c-bar-row">
                          <span className="c-lbl">Gr 6-A</span>
                          <div className="c-track"><div className="c-fill" style={{ width: '96%' }}></div></div>
                          <span className="c-val">96%</span>
                        </div>
                        <div className="c-bar-row">
                          <span className="c-lbl">Gr 7-B</span>
                          <div className="c-track"><div className="c-fill" style={{ width: '94%' }}></div></div>
                          <span className="c-val">94%</span>
                        </div>
                        <div className="c-bar-row">
                          <span className="c-lbl">Gr 8-A</span>
                          <div className="c-track"><div className="c-fill" style={{ width: '91%' }}></div></div>
                          <span className="c-val">91%</span>
                        </div>
                        <div className="c-bar-row alert">
                          <span className="c-lbl">Gr 9-A</span>
                          <div className="c-track"><div className="c-fill alert" style={{ width: '82%' }}></div></div>
                          <span className="c-val alert">82%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="dash-analytic-box">
                    <div className="box-title-row">
                      <span>Collections & Activity</span>
                    </div>

                    <div className="hero-fee-progress">
                      <div className="fee-progress-label">
                        <span>PKR 3.85M Collected</span>
                        <span className="fee-rem">PKR 270K Pending</span>
                      </div>
                      <div className="fee-progress-bar">
                        <div className="fee-bar-fill" style={{ width: '93.4%' }}></div>
                      </div>
                    </div>

                    <div className="hero-mini-activity-list">
                      <div className="mini-act-item">
                        <span className="act-dot green"></span>
                        <div className="act-info">
                          <strong>Midterm Marks Compiled</strong>
                          <span>Class 9-B Mathematics • Submitted</span>
                        </div>
                      </div>
                      <div className="mini-act-item">
                        <span className="act-dot blue"></span>
                        <div className="act-info">
                          <strong>Fee Challan #48102 Settled</strong>
                          <span>PKR 14,500 • Class 10-A (Zain A.)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 2 — LIGHT PLATFORM FLOW */}
      <section className="landing-section flow-section light-bg" id="platform">
        <div className="section-header">
          <span className="section-eyebrow">Connected Architecture</span>
          <h2 className="section-title">One Operating Engine. Every Role Connected.</h2>
          <p className="section-desc">
            EduLatics transforms isolated school departments into a synchronized real-time ecosystem. Information entered in one portal instantly updates ledgers, analytics, and mobile dashboards across the institution.
          </p>
        </div>

        <div className="system-flow-wrapper">
          <div className="flow-hub central-hub">
            <div className="flow-hub-badge">Core Engine</div>
            <div className="flow-hub-title">EduLatics Cloud Operating System</div>
            <div className="flow-hub-sub">Multi-Tenant Database • Role-Scoped API • Grounded AI Intelligence</div>
          </div>

          <div className="flow-connector-lines">
            <div className="flow-line left-line"></div>
            <div className="flow-line center-left-line"></div>
            <div className="flow-line center-line"></div>
            <div className="flow-line center-right-line"></div>
            <div className="flow-line right-line"></div>
          </div>

          <div className="flow-nodes-grid">
            <div className="flow-node-card">
              <div className="node-icon-box">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <h4 className="node-title">Administration</h4>
              <p className="node-desc">Admissions, staff registry, timetables, and system configuration.</p>
              <span className="node-badge">Institutional Setup</span>
            </div>

            <div className="flow-node-card">
              <div className="node-icon-box">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              </div>
              <h4 className="node-title">Teachers</h4>
              <p className="node-desc">Digital roll call, homework, marks entry, and AI test prep.</p>
              <span className="node-badge">Academics</span>
            </div>

            <div className="flow-node-card active-hub">
              <div className="node-icon-box">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 20V10"></path><path d="M12 20V4"></path><path d="M6 20v-6"></path></svg>
              </div>
              <h4 className="node-title">Leadership (Principal)</h4>
              <p className="node-desc">Real-time attendance KPIs, fee collection health, and staff logs.</p>
              <span className="node-badge highlight">Executive Control</span>
            </div>

            <div className="flow-node-card">
              <div className="node-icon-box">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
              </div>
              <h4 className="node-title">Accounts & Finance</h4>
              <p className="node-desc">Fee challans, collection reconciliations, and balance ledgers.</p>
              <span className="node-badge">Finance</span>
            </div>

            <div className="flow-node-card">
              <div className="node-icon-box">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              </div>
              <h4 className="node-title">Students & Parents</h4>
              <p className="node-desc">Progress cards, fee slips, daily attendance, and circulars.</p>
              <span className="node-badge">Family Portal</span>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 3 — LIGHT PORTAL SHOWCASE */}
      <section className="landing-section showcase-section white-bg" id="showcase">
        <div className="section-header">
          <span className="section-eyebrow">Product Showcase</span>
          <h2 className="section-title">See EduLatics in Action</h2>
          <p className="section-desc">
            Explore the actual product interfaces used daily by school leaders, educators, and administrators. Built with dense operational intelligence and clean, responsive layouts.
          </p>
        </div>

        <div className="portal-switcher-container">
          <button
            className={`portal-switch-btn ${activePortalTab === 'principal' ? 'active' : ''}`}
            onClick={() => setActivePortalTab('principal')}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 20V10"></path><path d="M12 20V4"></path><path d="M6 20v-6"></path></svg>
            <span>Principal Dashboard</span>
          </button>

          <button
            className={`portal-switch-btn ${activePortalTab === 'teacher' ? 'active' : ''}`}
            onClick={() => setActivePortalTab('teacher')}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            <span>Teacher Portal</span>
          </button>

          <button
            className={`portal-switch-btn ${activePortalTab === 'admin' ? 'active' : ''}`}
            onClick={() => setActivePortalTab('admin')}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            <span>Administration Hub</span>
          </button>
        </div>

        <div className="portal-viewport-box">
          {activePortalTab === 'principal' && (
            <div className="portal-dashboard-view fade-in">
              <div className="portal-view-header">
                <div>
                  <h3 className="portal-view-title">Principal Executive Command Center</h3>
                  <p className="portal-view-desc">Holistic administrative oversight tracking attendance consistency, revenue collection rates, and academic performance.</p>
                </div>
                <div className="portal-tag-group">
                  <span className="live-indicator"><span className="live-dot"></span> Live Data</span>
                  <span className="portal-role-tag">Role: Principal</span>
                </div>
              </div>

              <div className="dashboard-kpi-row">
                <div className="kpi-card">
                  <span className="kpi-title">Total Enrolled</span>
                  <span className="kpi-number">2,450</span>
                  <div className="kpi-sub positive">
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"></polyline></svg>
                    <span>+4.8% vs last year</span>
                  </div>
                </div>

                <div className="kpi-card">
                  <span className="kpi-title">Student Attendance</span>
                  <span className="kpi-number">94.2%</span>
                  <div className="kpi-sub positive">
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"></polyline></svg>
                    <span>2,308 Present</span>
                  </div>
                </div>

                <div className="kpi-card">
                  <span className="kpi-title">Fee Collection</span>
                  <span className="kpi-number">93.4%</span>
                  <div className="kpi-sub positive">
                    <span>PKR 3.85M / 4.12M</span>
                  </div>
                </div>

                <div className="kpi-card">
                  <span className="kpi-title">Active Staff</span>
                  <span className="kpi-number">118</span>
                  <div className="kpi-sub neutral">
                    <span>100% Registers Marked</span>
                  </div>
                </div>
              </div>

              <div className="dashboard-charts-grid">
                <div className="dashboard-card">
                  <div className="card-top-bar">
                    <h4 className="card-heading">Attendance Distribution</h4>
                    <span className="card-time">Today</span>
                  </div>
                  <div className="donut-chart-wrapper">
                    <svg viewBox="0 0 100 100" className="donut-svg">
                      <circle cx="50" cy="50" r="38" className="donut-bg" />
                      <circle cx="50" cy="50" r="38" className="donut-segment present" strokeDasharray="224.8 238.7" strokeDashoffset="0" />
                      <circle cx="50" cy="50" r="38" className="donut-segment absent" strokeDasharray="9.1 238.7" strokeDashoffset="-224.8" />
                      <circle cx="50" cy="50" r="38" className="donut-segment late" strokeDasharray="4.8 238.7" strokeDashoffset="-233.9" />
                    </svg>
                    <div className="donut-center-text">
                      <span className="donut-big-val">94.2%</span>
                      <span className="donut-sub-val">Present</span>
                    </div>
                  </div>
                  <div className="donut-legend">
                    <span className="legend-item"><span className="legend-dot green"></span> Present (94.2%)</span>
                    <span className="legend-item"><span className="legend-dot red"></span> Absent (3.8%)</span>
                    <span className="legend-item"><span className="legend-dot yellow"></span> Late (2.0%)</span>
                  </div>
                </div>

                <div className="dashboard-card">
                  <div className="card-top-bar">
                    <h4 className="card-heading">30-Day Attendance Trend</h4>
                    <span className="card-time">Monthly Curve</span>
                  </div>
                  <div className="line-chart-wrapper">
                    <svg viewBox="0 0 300 120" className="trend-svg">
                      <defs>
                        <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      <path d="M 0 80 Q 50 40 100 60 T 200 30 T 300 45 L 300 120 L 0 120 Z" fill="url(#trendGrad)" />
                      <path d="M 0 80 Q 50 40 100 60 T 200 30 T 300 45" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
                      <circle cx="100" cy="60" r="4" fill="#2563EB" />
                      <circle cx="200" cy="30" r="4" fill="#2563EB" />
                      <circle cx="300" cy="45" r="4" fill="#2563EB" />
                    </svg>
                    <div className="trend-axis-labels">
                      <span>W1</span>
                      <span>W2</span>
                      <span>W3</span>
                      <span>W4</span>
                    </div>
                  </div>
                  <div className="trend-footer-stat">
                    <span>Average Attendance Stability: <strong>93.8%</strong></span>
                  </div>
                </div>

                <div className="dashboard-card">
                  <div className="card-top-bar">
                    <h4 className="card-heading">Class Attendance Benchmark</h4>
                    <span className="card-time">By Section</span>
                  </div>
                  <div className="bar-chart-list">
                    <div className="h-bar-item">
                      <span className="h-bar-label">Gr 6-A</span>
                      <div className="h-bar-track"><div className="h-bar-fill" style={{ width: '96%' }}></div></div>
                      <span className="h-bar-val">96%</span>
                    </div>
                    <div className="h-bar-item">
                      <span className="h-bar-label">Gr 7-B</span>
                      <div className="h-bar-track"><div className="h-bar-fill" style={{ width: '94%' }}></div></div>
                      <span className="h-bar-val">94%</span>
                    </div>
                    <div className="h-bar-item">
                      <span className="h-bar-label">Gr 8-A</span>
                      <div className="h-bar-track"><div className="h-bar-fill" style={{ width: '91%' }}></div></div>
                      <span className="h-bar-val">91%</span>
                    </div>
                    <div className="h-bar-item warning">
                      <span className="h-bar-label">Gr 9-A</span>
                      <div className="h-bar-track"><div className="h-bar-fill alert" style={{ width: '82%' }}></div></div>
                      <span className="h-bar-val alert">82%</span>
                    </div>
                    <div className="h-bar-item warning">
                      <span className="h-bar-label">Gr 10-B</span>
                      <div className="h-bar-track"><div className="h-bar-fill alert" style={{ width: '84%' }}></div></div>
                      <span className="h-bar-val alert">84%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activePortalTab === 'teacher' && (
            <div className="portal-dashboard-view fade-in">
              <div className="portal-view-header">
                <div>
                  <h3 className="portal-view-title">Teacher Academic Dashboard</h3>
                  <p className="portal-view-desc">Streamlined daily schedule, rapid digital attendance recording, assignment submission status, and exam grading.</p>
                </div>
                <div className="portal-tag-group">
                  <span className="live-indicator"><span className="live-dot"></span> Active</span>
                  <span className="portal-role-tag">Role: Faculty</span>
                </div>
              </div>

              <div className="dashboard-kpi-row">
                <div className="kpi-card">
                  <span className="kpi-title">Assigned Classes</span>
                  <span className="kpi-number">4 Sec</span>
                  <div className="kpi-sub positive"><span>142 Students</span></div>
                </div>
                <div className="kpi-card">
                  <span className="kpi-title">Today's Attendance</span>
                  <span className="kpi-number">96.5%</span>
                  <div className="kpi-sub positive"><span>4/4 Logged</span></div>
                </div>
                <div className="kpi-card">
                  <span className="kpi-title">Active Tasks</span>
                  <span className="kpi-number">3 Tasks</span>
                  <div className="kpi-sub neutral"><span>88 Received</span></div>
                </div>
                <div className="kpi-card">
                  <span className="kpi-title">Next Milestone</span>
                  <span className="kpi-number">Midterm</span>
                  <div className="kpi-sub neutral"><span>Published</span></div>
                </div>
              </div>

              <div className="dashboard-charts-grid">
                <div className="dashboard-card">
                  <div className="card-top-bar">
                    <h4 className="card-heading">Today's Schedule</h4>
                    <span className="card-time">4 Periods</span>
                  </div>
                  <div className="schedule-timeline">
                    <div className="schedule-item completed">
                      <div className="schedule-time">08:30 AM</div>
                      <div className="schedule-content">
                        <strong>Grade 10-A • Physics</strong>
                        <span>Ch 4: Electromagnetism</span>
                      </div>
                      <span className="schedule-badge done">Done</span>
                    </div>
                    <div className="schedule-item current">
                      <div className="schedule-time">10:15 AM</div>
                      <div className="schedule-content">
                        <strong>Grade 9-B • Physics Lab</strong>
                        <span>Refraction Experiment</span>
                      </div>
                      <span className="schedule-badge active">Live</span>
                    </div>
                    <div className="schedule-item">
                      <div className="schedule-time">01:00 PM</div>
                      <div className="schedule-content">
                        <strong>Grade 10-B • Physics</strong>
                        <span>Problem Solving</span>
                      </div>
                      <span className="schedule-badge upcoming">Next</span>
                    </div>
                  </div>
                </div>

                <div className="dashboard-card">
                  <div className="card-top-bar">
                    <h4 className="card-heading">Assignment Status</h4>
                    <span className="card-time">HW #4</span>
                  </div>
                  <div className="progress-stack-container">
                    <div className="progress-stack-label">
                      <span>Submissions Graded</span>
                      <strong>32 / 38 (84%)</strong>
                    </div>
                    <div className="progress-stack-bar">
                      <div className="stack-seg graded" style={{ width: '84%' }}></div>
                      <div className="stack-seg pending" style={{ width: '12%' }}></div>
                      <div className="stack-seg late" style={{ width: '4%' }}></div>
                    </div>
                    <div className="donut-legend" style={{ marginTop: '14px' }}>
                      <span className="legend-item"><span className="legend-dot green"></span> Graded (84%)</span>
                      <span className="legend-item"><span className="legend-dot blue"></span> Pending (12%)</span>
                      <span className="legend-item"><span className="legend-dot red"></span> Missing (4%)</span>
                    </div>
                  </div>

                  <div className="quick-action-strip">
                    <button className="btn-table-action">Digital Marksbook</button>
                    <button className="btn-table-action secondary">AI Quiz Prep</button>
                  </div>
                </div>

                <div className="dashboard-card">
                  <div className="card-top-bar">
                    <h4 className="card-heading">Section Averages</h4>
                    <span className="card-time">Quiz #2</span>
                  </div>
                  <div className="bar-chart-list">
                    <div className="h-bar-item">
                      <span className="h-bar-label">Class 10-A</span>
                      <div className="h-bar-track"><div className="h-bar-fill" style={{ width: '88%' }}></div></div>
                      <span className="h-bar-val">88.5%</span>
                    </div>
                    <div className="h-bar-item">
                      <span className="h-bar-label">Class 10-B</span>
                      <div className="h-bar-track"><div className="h-bar-fill" style={{ width: '82%' }}></div></div>
                      <span className="h-bar-val">82.1%</span>
                    </div>
                    <div className="h-bar-item">
                      <span className="h-bar-label">Class 9-A</span>
                      <div className="h-bar-track"><div className="h-bar-fill" style={{ width: '79%' }}></div></div>
                      <span className="h-bar-val">79.4%</span>
                    </div>
                    <div className="h-bar-item">
                      <span className="h-bar-label">Class 9-B</span>
                      <div className="h-bar-track"><div className="h-bar-fill" style={{ width: '85%' }}></div></div>
                      <span className="h-bar-val">85.0%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activePortalTab === 'admin' && (
            <div className="portal-dashboard-view fade-in">
              <div className="portal-view-header">
                <div>
                  <h3 className="portal-view-title">Administration & Institutional Setup</h3>
                  <p className="portal-view-desc">Centralized management of admissions, staff directories, fee challan distribution, and system-wide configurations.</p>
                </div>
                <div className="portal-tag-group">
                  <span className="live-indicator"><span className="live-dot"></span> Configured</span>
                  <span className="portal-role-tag">Role: Admin</span>
                </div>
              </div>

              <div className="dashboard-kpi-row">
                <div className="kpi-card">
                  <span className="kpi-title">Active Students</span>
                  <span className="kpi-number">2,450</span>
                  <div className="kpi-sub positive"><span>18 Sections</span></div>
                </div>
                <div className="kpi-card">
                  <span className="kpi-title">Staff Members</span>
                  <span className="kpi-number">118</span>
                  <div className="kpi-sub neutral"><span>96 Faculty • 22 Admin</span></div>
                </div>
                <div className="kpi-card">
                  <span className="kpi-title">New Admissions</span>
                  <span className="kpi-number">184</span>
                  <div className="kpi-sub positive"><span>Term 2</span></div>
                </div>
                <div className="kpi-card">
                  <span className="kpi-title">Fee Batches</span>
                  <span className="kpi-number">100%</span>
                  <div className="kpi-sub positive"><span>Issued</span></div>
                </div>
              </div>

              <div className="dashboard-charts-grid">
                <div className="dashboard-card">
                  <div className="card-top-bar">
                    <h4 className="card-heading">Admissions Funnel</h4>
                    <span className="card-time">Intake 2025</span>
                  </div>
                  <div className="funnel-container">
                    <div className="funnel-step">
                      <div className="funnel-label"><span>Applications</span> <strong>240</strong></div>
                      <div className="funnel-bar"><div className="funnel-fill" style={{ width: '100%' }}></div></div>
                    </div>
                    <div className="funnel-step">
                      <div className="funnel-label"><span>Verified</span> <strong>210</strong></div>
                      <div className="funnel-bar"><div className="funnel-fill" style={{ width: '87.5%' }}></div></div>
                    </div>
                    <div className="funnel-step">
                      <div className="funnel-label"><span>Cleared</span> <strong>192</strong></div>
                      <div className="funnel-bar"><div className="funnel-fill" style={{ width: '80%' }}></div></div>
                    </div>
                    <div className="funnel-step">
                      <div className="funnel-label"><span>Enrolled</span> <strong>184</strong></div>
                      <div className="funnel-bar"><div className="funnel-fill active" style={{ width: '76.6%' }}></div></div>
                    </div>
                  </div>
                </div>

                <div className="dashboard-card">
                  <div className="card-top-bar">
                    <h4 className="card-heading">Staff Allocation</h4>
                    <span className="card-time">118 Total</span>
                  </div>
                  <div className="donut-chart-wrapper">
                    <svg viewBox="0 0 100 100" className="donut-svg">
                      <circle cx="50" cy="50" r="38" className="donut-bg" />
                      <circle cx="50" cy="50" r="38" className="donut-segment present" strokeDasharray="90.7 238.7" strokeDashoffset="0" />
                      <circle cx="50" cy="50" r="38" className="donut-segment blue-seg" strokeDasharray="66.8 238.7" strokeDashoffset="-90.7" />
                      <circle cx="50" cy="50" r="38" className="donut-segment late" strokeDasharray="47.7 238.7" strokeDashoffset="-157.5" />
                      <circle cx="50" cy="50" r="38" className="donut-segment gray-seg" strokeDasharray="33.4 238.7" strokeDashoffset="-205.2" />
                    </svg>
                    <div className="donut-center-text">
                      <span className="donut-big-val">118</span>
                      <span className="donut-sub-val">Total</span>
                    </div>
                  </div>
                  <div className="donut-legend">
                    <span className="legend-item"><span className="legend-dot green"></span> Sciences (38%)</span>
                    <span className="legend-item"><span className="legend-dot blue"></span> Humanities (28%)</span>
                    <span className="legend-item"><span className="legend-dot yellow"></span> Primary (20%)</span>
                    <span className="legend-item"><span className="legend-dot gray"></span> Operations (14%)</span>
                  </div>
                </div>

                <div className="dashboard-card">
                  <div className="card-top-bar">
                    <h4 className="card-heading">System Audit Log</h4>
                    <span className="card-time">Live Log</span>
                  </div>
                  <div className="activity-list">
                    <div className="activity-item">
                      <div className="activity-dot green"></div>
                      <div className="activity-text">
                        <strong>Bulk CSV Import Done</strong>
                        <span>34 Students Enrolled</span>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-dot blue"></div>
                      <div className="activity-text">
                        <strong>Challans Generated</strong>
                        <span>PKR 4.12M billed</span>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-dot orange"></div>
                      <div className="activity-text">
                        <strong>Timetable Synced</strong>
                        <span>Lab Room 3 adjusted</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CHAPTER 4 — DARK AI ASSISTANT */}
      <section className="landing-section ai-section dark-bg" id="ai">
        <div className="section-header">
          <div className="ai-brand-header">
            <img src={logoWhiteImg} alt="EduLatics Logo" className="ai-section-logo" />
            <span className="section-eyebrow dark-eyebrow">Intelligent Assistant</span>
          </div>
          <h2 className="section-title dark-title">Your School's AI Assistant</h2>
          <p className="section-desc dark-desc">
            Safe, domain-scoped intelligence integrated directly into your school's database. Natural language data querying and automated exam material preparation with zero hallucination.
          </p>
        </div>

        <div className="ai-tabs-wrapper">
          {[
            { id: 'attendance', label: 'Attendance & Operations' },
            { id: 'teacher', label: 'Teacher Exam Prep' },
            { id: 'finance', label: 'Fee Status' },
            { id: 'student', label: 'Student Profile' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveAiDemo(tab.id as any)}
              className={`ai-tab-btn ${activeAiDemo === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="ai-console-wrapper">
          <div className="ai-console-meta">
            {activeAiDemo === 'attendance' && (
              <>
                <h3 className="ai-meta-title">AI Operational Co-Pilot</h3>
                <p className="ai-meta-desc">
                  Ask administrative and operational questions in natural language. The AI parses attendance registers and provides immediate comparative insights.
                </p>
                <div className="ai-meta-highlight">
                  <strong>Secure RAG Architecture:</strong> Queries are executed strictly against your institution's authenticated database with zero external training leakage.
                </div>
              </>
            )}

            {activeAiDemo === 'teacher' && (
              <>
                <h3 className="ai-meta-title">AI Teacher Exam Assistant</h3>
                <p className="ai-meta-desc">
                  Drastically reduce lesson and test preparation workloads. Generate curriculum-aligned multiple-choice questions tailored to grade levels in seconds.
                </p>
                <div className="ai-meta-highlight">
                  <strong>Classroom Ready:</strong> Instantly exports questions with answer keys directly for homework and classroom assessments.
                </div>
              </>
            )}

            {activeAiDemo === 'finance' && (
              <>
                <h3 className="ai-meta-title">AI Financial Insights</h3>
                <p className="ai-meta-desc">
                  Quickly retrieve real-time collection metrics, outstanding receivables, and fee ledger summaries without digging through complex spreadsheets.
                </p>
                <div className="ai-meta-highlight">
                  <strong>Role-Restricted:</strong> Financial intelligence queries are strictly accessible only to authorized Principals and Accounts Officers.
                </div>
              </>
            )}

            {activeAiDemo === 'student' && (
              <>
                <h3 className="ai-meta-title">Student Profile Lookup</h3>
                <p className="ai-meta-desc">
                  Access student academic standing, term examination scorecards, and historical attendance percentage in one unified natural language response.
                </p>
                <div className="ai-meta-highlight">
                  <strong>Instant Lookup:</strong> Retrieve specific student profiles by roll number or name instantly.
                </div>
              </>
            )}
          </div>

          <div className="ai-chat-box">
            <div className="ai-chat-header">
              <div className="ai-avatar">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
              </div>
              <div>
                <div className="ai-bot-name">EduLatics Assistant</div>
                <div className="ai-bot-status"><span className="status-indicator-dot"></span> Connected to School Database</div>
              </div>
            </div>

            <div className="ai-messages-container">
              {activeAiDemo === 'attendance' && (
                <>
                  <div className="chat-bubble ai">How can I assist you with your school records today?</div>
                  <div className="chat-bubble user">Which classes had the lowest attendance this week?</div>
                  <div className="chat-bubble ai">
                    <strong>Scanning Greenfield Grammar School attendance database...</strong>
                    <p style={{ margin: '6px 0 10px 0' }}>Here are the classes with the lowest recorded attendance this week:</p>
                    <div className="chat-data-card">
                      <div className="data-row alert">
                        <span>Class 9-A</span>
                        <strong>82.1% (Drop)</strong>
                      </div>
                      <div className="data-row alert">
                        <span>Class 10-B</span>
                        <strong>84.4% (Drop)</strong>
                      </div>
                      <div className="data-row healthy">
                        <span>School-Wide</span>
                        <strong>94.2% (Healthy)</strong>
                      </div>
                    </div>
                    <p className="chat-tip-text">
                      Suggested: Issue attendance notices to parents of consecutive absentees in Class 9-A.
                    </p>
                  </div>
                </>
              )}

              {activeAiDemo === 'teacher' && (
                <>
                  <div className="chat-bubble ai">How can I assist you with your classroom materials today?</div>
                  <div className="chat-bubble user">Generate 3 multiple-choice questions on Photosynthesis for Grade 9 Biology.</div>
                  <div className="chat-bubble ai">
                    <strong>Generated 3 Multiple Choice Questions:</strong>
                    <div className="mcq-preview-box">
                      <p><strong>Q1:</strong> Which organelle is primarily responsible for photosynthesis in plant cells?</p>
                      <ul style={{ paddingLeft: '20px', margin: '4px 0' }}>
                        <li>A) Mitochondria</li>
                        <li><strong>B) Chloroplast (Correct)</strong></li>
                        <li>C) Ribosome</li>
                        <li>D) Golgi apparatus</li>
                      </ul>
                    </div>
                    <span className="chat-sub-note">Questions ready for assignment export.</span>
                  </div>
                </>
              )}

              {activeAiDemo === 'finance' && (
                <>
                  <div className="chat-bubble ai">How can I help you with fee collections and accounts?</div>
                  <div className="chat-bubble user">What is our fee collection status for November 2025?</div>
                  <div className="chat-bubble ai">
                    <strong>November 2025 Fee Summary:</strong>
                    <div className="chat-data-card">
                      <div className="data-row healthy">
                        <span>Total Expected:</span>
                        <strong>PKR 4,120,000</strong>
                      </div>
                      <div className="data-row healthy">
                        <span>Collected:</span>
                        <strong>PKR 3,850,000 (93.4%)</strong>
                      </div>
                      <div className="data-row alert">
                        <span>Outstanding:</span>
                        <strong>PKR 270,000</strong>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeAiDemo === 'student' && (
                <>
                  <div className="chat-bubble ai">Enter student name or roll number to inspect records.</div>
                  <div className="chat-bubble user">Show academic and attendance summary for Zain Ahmed (Roll #1042).</div>
                  <div className="chat-bubble ai">
                    <strong>Student Profile: Zain Ahmed</strong>
                    <div className="chat-data-card">
                      <div className="data-row">
                        <span>Grade & Section:</span>
                        <strong>Class 10-A</strong>
                      </div>
                      <div className="data-row">
                        <span>Attendance:</span>
                        <strong className="text-status-green">95.2% (Present 59/62)</strong>
                      </div>
                      <div className="data-row">
                        <span>Current GPA:</span>
                        <strong>3.85 (A Grade)</strong>
                      </div>
                      <div className="data-row">
                        <span>Fee Balance:</span>
                        <strong className="text-status-green">Clear (Paid)</strong>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 5 — LIGHT ROLE-BASED EXPERIENCE */}
      <section className="landing-section light-bg" id="roles">
        <div className="section-header">
          <span className="section-eyebrow">Role-Based Ecosystem</span>
          <h2 className="section-title">Built for Everyone in Your School</h2>
          <p className="section-desc">
            An educational institution is a collaborative community. EduLatics delivers specialized, security-scoped portals so every stakeholder has the exact controls they need.
          </p>
        </div>

        <div className="role-tabs-container">
          <div className="role-tabs">
            {(['principal', 'teacher', 'student', 'parent', 'accountant', 'administration'] as const).map((role) => (
              <button
                key={role}
                className={`role-tab-btn ${activeRole === role ? 'active' : ''}`}
                onClick={() => setActiveRole(role)}
              >
                <span className="role-tab-label">{role.charAt(0).toUpperCase() + role.slice(1)}</span>
              </button>
            ))}
          </div>

          <div className="role-content-box">
            <div className="role-details">
              <span className="role-badge-tag">{rolesData[activeRole].tag}</span>
              <h3 className="role-title">{rolesData[activeRole].title}</h3>
              <p className="role-desc">{rolesData[activeRole].desc}</p>
              <ul className="role-bullets">
                {rolesData[activeRole].bullets.map((bullet, idx) => (
                  <li key={idx} className="role-bullet-item">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="role-preview-mockup">
              <div className="role-mockup-card">
                <div className="role-mockup-header">
                  <div className="role-mockup-avatar">
                    {activeRole.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="role-mockup-name">{rolesData[activeRole].mockupBadge}</div>
                    <div className="role-mockup-status">Authenticated Session</div>
                  </div>
                </div>

                <div className="role-mockup-stat-block">
                  <div className="stat-block-label">{rolesData[activeRole].stats.label}</div>
                  <div className="stat-block-val">{rolesData[activeRole].stats.val}</div>
                  <div className="stat-block-footer">
                    <span className="stat-trend-tag">{rolesData[activeRole].stats.trend}</span>
                    <span className="stat-status-badge">{rolesData[activeRole].stats.status}</span>
                  </div>
                </div>

                <div className="role-mockup-footer-action">
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  <span>{rolesData[activeRole].mockupAction}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 6 — LIGHT OPERATIONAL MODULES */}
      <section className="landing-section white-bg" id="modules">
        <div className="section-header">
          <span className="section-eyebrow">Operational Modules</span>
          <h2 className="section-title">Everything Your School Needs. In One Platform.</h2>
          <p className="section-desc">
            A comprehensive portfolio of operational modules engineered to work together harmoniously without third-party integrations or manual syncs.
          </p>
        </div>

        <div className="modules-grid">
          {operationalModules.map((mod, idx) => (
            <div key={idx} className="module-card">
              <div className="module-card-top">
                <span className="module-tag">{mod.tag}</span>
              </div>
              <h3 className="module-card-title">{mod.title}</h3>
              <p className="module-card-desc">{mod.desc}</p>
              <ul className="module-features-list">
                {mod.features.map((feat, fIdx) => (
                  <li key={fIdx}>
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CHAPTER 7 — SOFT BLUE FUTURE ROADMAP */}
      <section className="landing-section soft-blue-bg" id="roadmap">
        <div className="section-header" style={{ marginBottom: '36px' }}>
          <span className="section-eyebrow roadmap-eyebrow">Product Roadmap</span>
          <h2 className="section-title">More Coming to EduLatics</h2>
          <p className="section-desc">
            We are actively engineering next-generation capabilities to expand the EduLatics ecosystem. Here is what is on our near-term roadmap.
          </p>
        </div>

        <div className="roadmap-grid">
          {roadmapModules.map((item, idx) => (
            <div key={idx} className="roadmap-card">
              <div className="roadmap-badge-row">
                <span className={`roadmap-status-badge ${item.status === 'In Development' ? 'dev' : 'planned'}`}>
                  {item.status}
                </span>
              </div>
              <h3 className="roadmap-title">{item.title}</h3>
              <p className="roadmap-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CHAPTER 8 — DARK "HOW IT WORKS" WORKFLOW */}
      <section className="landing-section dark-workflow-section dark-bg" id="how-it-works">
        <div className="section-header">
          <span className="section-eyebrow dark-eyebrow">Implementation Journey</span>
          <h2 className="section-title dark-title">Transition Your School in 4 Steps</h2>
          <p className="section-desc dark-desc">
            We make migrating from paper registers or fragmented legacy software fast, secure, and structured.
          </p>
        </div>

        <div className="dark-steps-container">
          <div className="dark-step-card">
            <div className="step-glow-dot"></div>
            <div className="dark-step-number">01</div>
            <h3 className="dark-step-title">School Joins EduLatics</h3>
            <p className="dark-step-desc">Your dedicated multi-tenant institution cloud is provisioned instantly with enterprise-grade data isolation.</p>
          </div>

          <div className="dark-step-card">
            <div className="step-glow-dot"></div>
            <div className="dark-step-number">02</div>
            <h3 className="dark-step-title">School Configuration</h3>
            <p className="dark-step-desc">Set up academic terms, class sections, subjects, fee challan structures, and staff profiles using guided bulk CSV tools.</p>
          </div>

          <div className="dark-step-card">
            <div className="step-glow-dot"></div>
            <div className="dark-step-number">03</div>
            <h3 className="dark-step-title">Users & Role Portals</h3>
            <p className="dark-step-desc">Deploy authenticated role-based portal access for your leadership, faculty, students, and parents with strict permission scopes.</p>
          </div>

          <div className="dark-step-card">
            <div className="step-glow-dot"></div>
            <div className="dark-step-number">04</div>
            <h3 className="dark-step-title">School Operations</h3>
            <p className="dark-step-desc">Manage daily attendance roll calls, collect fees, publish examination results, and leverage real-time AI insights.</p>
          </div>
        </div>
      </section>

      {/* CHAPTER 9 — LIGHT PRICING (Desktop 4-Grid / Mobile 4-Option Selector) */}
      <section className="landing-section light-bg" id="pricing">
        <div className="section-header">
          <span className="section-eyebrow">Transparent Pricing</span>
          <h2 className="section-title">Plans Configured for Every Institution</h2>
          <p className="section-desc">
            Straightforward pricing tiers tailored to your school's size and feature requirements.
          </p>
        </div>

        <div className="pricing-grid desktop-pricing">
          {pricingTiers.map((tier, idx) => (
            <div key={idx} className={`pricing-card ${tier.isPopular ? 'popular' : ''}`}>
              {tier.isPopular && <div className="popular-badge">MOST POPULAR</div>}
              <div className="pricing-card-header">
                <span className="pricing-tier-tag">{tier.badge}</span>
                <h3 className="pricing-tier-name">{tier.name}</h3>
                <p className="pricing-tier-desc">{tier.desc}</p>
              </div>

              <div className="pricing-features-divider"></div>

              <ul className="pricing-features-list">
                {tier.features.map((feat, fIdx) => (
                  <li key={fIdx} className="pricing-feature-item">
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pricing-cta-wrap">
                <button
                  className={tier.isPopular ? 'btn-demo' : 'btn-secondary-outline'}
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => scrollTo('contact')}
                >
                  {tier.ctaText}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mobile-pricing-container">
          <div className="mobile-pricing-label">Select a Plan:</div>
          <div className="mobile-pricing-tabs">
            {pricingTiers.map((tier, idx) => (
              <button
                key={idx}
                className={`mobile-pricing-tab-btn ${mobilePricingIndex === idx ? 'active' : ''} ${tier.isPopular ? 'popular-tab' : ''}`}
                onClick={() => setMobilePricingIndex(idx)}
              >
                <span>{tier.name}</span>
                {tier.isPopular && <span className="mobile-tab-pop-badge">Popular</span>}
              </button>
            ))}
          </div>

          <div className="mobile-pricing-detail-card">
            <div className="mobile-pricing-detail-header">
              <div className="mobile-detail-top">
                <span className="pricing-tier-tag">{pricingTiers[mobilePricingIndex].badge}</span>
                {pricingTiers[mobilePricingIndex].isPopular && (
                  <span className="mobile-detail-pop-badge">MOST POPULAR</span>
                )}
              </div>
              <h3 className="mobile-detail-title">{pricingTiers[mobilePricingIndex].name}</h3>
              <p className="mobile-detail-desc">{pricingTiers[mobilePricingIndex].desc}</p>
            </div>

            <div className="pricing-features-divider"></div>

            <ul className="pricing-features-list">
              {pricingTiers[mobilePricingIndex].features.map((feat, fIdx) => (
                <li key={fIdx} className="pricing-feature-item">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="pricing-cta-wrap">
              <button
                className={pricingTiers[mobilePricingIndex].isPopular ? 'btn-demo' : 'btn-secondary-outline'}
                style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
                onClick={() => scrollTo('contact')}
              >
                {pricingTiers[mobilePricingIndex].ctaText}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 10 — LIGHT ABOUT & CONTACT */}
      <section className="landing-section white-bg" id="about">
        <div className="section-header">
          <span className="section-eyebrow">About Us</span>
          <h2 className="section-title">Building the Future of School Operations</h2>
          <p className="section-desc">
            We are dedicated to freeing educators and administrators from fragmented software, manual registers, and administrative chaos.
          </p>
        </div>

        <div className="about-content-grid">
          <div className="about-text-card">
            <h3 className="about-card-title">The Challenge of Fragmented Software</h3>
            <p className="about-card-p">
              Schools have long struggled with disconnected systems: paper registers for attendance, spreadsheets for fees, separate portals for grading, and manual circulars for parent communication. This fragmentation drains administrative time, increases errors, and leaves leadership without real-time insights.
            </p>
          </div>

          <div className="about-text-card">
            <h3 className="about-card-title">Our Vision: One Connected Platform</h3>
            <p className="about-card-p">
              EduLatics was engineered to provide one unified operating ecosystem. By combining core operational modules with practical, domain-grounded artificial intelligence, we enable schools to operate faster, communicate clearly with families, and make confident, data-backed decisions.
            </p>
          </div>
        </div>

        <div className="about-stats-strip">
          <div className="about-stat-item">
            <span className="about-stat-val">100%</span>
            <span className="about-stat-lbl">Data Isolation Per Tenant</span>
          </div>
          <div className="about-stat-item">
            <span className="about-stat-val">6</span>
            <span className="about-stat-lbl">Integrated User Portals</span>
          </div>
          <div className="about-stat-item">
            <span className="about-stat-val">0%</span>
            <span className="about-stat-lbl">Grounded AI Hallucination</span>
          </div>
          <div className="about-stat-item">
            <span className="about-stat-val">24/7</span>
            <span className="about-stat-lbl">Reliable Cloud Uptime</span>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="landing-section light-bg" id="contact">
        <div className="section-header">
          <span className="section-eyebrow">Contact & Demo</span>
          <h2 className="section-title">Let's talk about your school.</h2>
          <p className="section-desc">
            Schedule a personalized walkthrough or speak with our educational technology specialists.
          </p>
        </div>

        <div className="contact-section-grid">
          <div className="contact-form-card">
            {formSubmitted ? (
              <div className="contact-success-box">
                <div className="success-icon-wrap">
                  <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h3>Thank You!</h3>
                <p>Your inquiry has been received. Our team will contact you within 24 business hours to schedule your personalized demo.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Salman Khan"
                      className="form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Official Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="salman@school.edu.pk"
                      className="form-input"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+92 300 1234567"
                      className="form-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">School Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Greenfield Grammar School"
                      className="form-input"
                      value={formData.schoolName}
                      onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Inquiry Type</label>
                  <select
                    className="form-input form-select"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  >
                    <option value="Request a Demo">Request a Product Demo</option>
                    <option value="Pricing Inquiry">Pricing & Plan Inquiry</option>
                    <option value="Multi-Campus Solution">Multi-Campus Solution</option>
                    <option value="General Question">General Question</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Message / Details</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your student body size, current challenges, or specific module requirements..."
                    className="form-input form-textarea"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>

                <button type="submit" className="btn-demo" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                  Send Message & Request Demo &rarr;
                </button>
              </form>
            )}
          </div>

          <div className="contact-info-card">
            <h3 className="info-card-title">Why Schedule a Demo?</h3>
            <ul className="info-bullets-list">
              <li>
                <strong>Tailored Walkthrough:</strong> We demonstrate modules configured specifically for your school's curriculum and administrative size.
              </li>
              <li>
                <strong>Data Migration Guidance:</strong> Learn how easily your existing student and fee records can be imported.
              </li>
              <li>
                <strong>AI Consultation:</strong> See live examples of role-based AI querying and MCQ generation.
              </li>
            </ul>

            <div className="info-contact-footer">
              <div className="info-contact-item">
                <span className="contact-lbl">Email Inquiries:</span>
                <span className="contact-val">contact@edulatics.com</span>
              </div>
              <div className="info-contact-item">
                <span className="contact-lbl">Availability:</span>
                <span className="contact-val">Monday – Saturday (9:00 AM – 6:00 PM PKT)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 11 — DARK BLUE FINAL CTA */}
      <section className="landing-section cta-section" id="cta">
        <div className="cta-box-container">
          <h2 className="cta-main-title">Bring your school onto one intelligent platform.</h2>
          <p className="cta-sub-desc">
            Empower your leadership with visibility, streamline teacher workloads, and give parents complete transparency.
          </p>
          <div className="cta-actions-wrap">
            <button className="btn-demo" onClick={() => scrollTo('contact')}>
              Request Demo &rarr;
            </button>
            <button className="btn-secondary-outline white-border" onClick={onLoginClick}>
              Portal Login
            </button>
          </div>
        </div>
      </section>

      {/* CHAPTER 12 — VERY DARK FOOTER */}
      <footer className="landing-footer very-dark-bg">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="footer-logo-wrap" onClick={() => scrollTo('home')}>
              <img src={logoWhiteImg} alt="EduLatics Logo" className="footer-logo" />
            </div>
            <p className="footer-tagline">
              The AI-powered school operating platform. Designed for modern educational institutions seeking connected operations and grounded intelligence.
            </p>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-col-title">Platform</h4>
            <ul className="footer-links-list">
              <li><span onClick={() => scrollTo('platform')}>Platform Capabilities</span></li>
              <li><span onClick={() => scrollTo('showcase')}>Live Portal Showcase</span></li>
              <li><span onClick={() => scrollTo('ai')}>AI Assistant</span></li>
              <li><span onClick={() => scrollTo('roles')}>Role-Based Portals</span></li>
              <li><span onClick={() => scrollTo('modules')}>Operational Modules</span></li>
              <li><span onClick={() => scrollTo('roadmap')}>Product Roadmap</span></li>
              <li><span onClick={() => scrollTo('pricing')}>Pricing Tiers</span></li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-col-title">Company</h4>
            <ul className="footer-links-list">
              <li><span onClick={() => scrollTo('about')}>About EduLatics</span></li>
              <li><span onClick={() => scrollTo('how-it-works')}>How It Works</span></li>
              <li><span onClick={() => scrollTo('contact')}>Contact Us</span></li>
              <li><span onClick={() => scrollTo('contact')}>Schedule Demo</span></li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-col-title">Portals & Access</h4>
            <ul className="footer-links-list">
              <li><span onClick={onLoginClick}>Principal Portal</span></li>
              <li><span onClick={onLoginClick}>Teacher Marksbook</span></li>
              <li><span onClick={onLoginClick}>Student Academic Hub</span></li>
              <li><span onClick={onLoginClick}>Parent Portal</span></li>
              <li><span onClick={onLoginClick}>Accounts & Administration</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div className="footer-copyright">
            &copy; {new Date().getFullYear()} EduLatics Inc. All rights reserved.
          </div>
          <div className="footer-legal-links">
            <span>Privacy Policy</span>
            <span className="dot-divider">•</span>
            <span>Terms of Service</span>
            <span className="dot-divider">•</span>
            <span>Multi-Tenant Security</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
