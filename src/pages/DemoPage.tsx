import React, { useState } from 'react';
import { submitWebsiteForm } from '../utils/formSubmit';

interface DemoPageProps {
  onLoginClick: () => void;
  onNavigateView: (view: string) => void;
}

const AVAILABLE_FEATURES = [
  'Student Information & Admissions',
  'Attendance & SMS Alerts',
  'Fee Challans & Finance',
  'Examinations & Grade Cards',
  'AI Principal & Teacher Co-Pilot',
  'Parent & Student Portals',
  'Timetable & Academics',
  'HR & Staff Payroll',
];

export const DemoPage: React.FC<DemoPageProps> = ({ onLoginClick, onNavigateView }) => {
  const [schoolName, setSchoolName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [studentCount, setStudentCount] = useState('');
  const [campusCount, setCampusCount] = useState('');
  const [city, setCity] = useState('');
  const [currentSystem, setCurrentSystem] = useState('');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const toggleFeature = (feature: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature]
    );
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!schoolName.trim()) errs.schoolName = 'School name is required.';
    if (!contactName.trim()) errs.contactName = 'Contact person name is required.';
    if (!email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!phone.trim()) errs.phone = 'Phone / WhatsApp number is required.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await submitWebsiteForm(
        {
          school_name: schoolName.trim(),
          contact_person: contactName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          number_of_students: studentCount,
          number_of_campuses: campusCount,
          city: city.trim(),
          current_sms: currentSystem,
          features_of_interest: selectedFeatures.join(', '),
          additional_requirements: message.trim(),
        },
        'demo_request'
      );

      if (res.success) {
        setSubmitted(true);
        setFeedbackMessage(res.message);
      } else {
        setErrorMessage(res.message || 'Something went wrong. Please try again.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="landing-body page-shell">
      {/* Sticky Navbar */}
      <nav className="landing-nav scrolled">
        <div className="nav-brand" onClick={() => onNavigateView('landing')}>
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
          <span className="nav-link-item" onClick={() => onNavigateView('landing')}>
            Home
          </span>
          <span className="nav-link-item" onClick={() => onNavigateView('landing-modules')}>
            Modules
          </span>
          <span className="nav-link-item" onClick={() => onNavigateView('landing-roles')}>
            Solutions
          </span>
          <span className="nav-link-item" onClick={() => onNavigateView('landing-ai')}>
            AI Assistant
          </span>
          <span className="nav-link-item" onClick={() => onNavigateView('landing-pricing')}>
            Pricing
          </span>
          <span className="nav-link-item" onClick={() => onNavigateView('contact')}>
            Contact Us
          </span>
        </div>

        <div className="nav-actions">
          <button className="btn-login" onClick={onLoginClick}>
            Login
          </button>
          <button className="btn-demo" style={{ opacity: 0.9 }}>
            Book a Demo
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        <header className="form-header">
          <span className="section-eyebrow">✨ Book a Demo</span>
          <h1>See EduLatics in Action</h1>
          <p>
            Schedule a tailored walkthrough of our cloud-based school management platform.
            Let us demonstrate how EduLatics can streamline your admissions, academics, finance, and daily administration.
          </p>
        </header>

        <section className="form-panel">
          {submitted ? (
            <div className="form-success" style={{ textAlign: 'center', padding: '32px 20px' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>✅</div>
              <h2 style={{ fontSize: '1.5rem', color: '#065f46', margin: '0 0 10px' }}>Demo Request Received!</h2>
              <p style={{ color: '#047857', maxWidth: '540px', margin: '0 auto 24px', lineHeight: 1.6 }}>
                {feedbackMessage}
              </p>
              <button className="btn-demo" onClick={() => onNavigateView('landing')}>
                &larr; Back to Home
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                {/* School Name (Required) */}
                <div className="field-group">
                  <label htmlFor="demo-school">
                    School / Institution Name <span className="required-star">*</span>
                  </label>
                  <input
                    id="demo-school"
                    type="text"
                    value={schoolName}
                    onChange={(e) => {
                      setSchoolName(e.target.value);
                      if (errors.schoolName) setErrors((prev) => ({ ...prev, schoolName: '' }));
                    }}
                    placeholder="e.g. Greenfield Grammar School"
                    required
                  />
                  {errors.schoolName && <div className="field-error">{errors.schoolName}</div>}
                </div>

                {/* Contact Person Name (Required) */}
                <div className="field-group">
                  <label htmlFor="demo-name">
                    Contact Person Name <span className="required-star">*</span>
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => {
                      setContactName(e.target.value);
                      if (errors.contactName) setErrors((prev) => ({ ...prev, contactName: '' }));
                    }}
                    placeholder="e.g. Dr. Ayesha Siddiqui"
                    required
                  />
                  {errors.contactName && <div className="field-error">{errors.contactName}</div>}
                </div>

                {/* Email (Required) */}
                <div className="field-group">
                  <label htmlFor="demo-email">
                    Work Email <span className="required-star">*</span>
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    placeholder="principal@school.edu.pk"
                    required
                  />
                  {errors.email && <div className="field-error">{errors.email}</div>}
                </div>

                {/* Phone / WhatsApp (Required) */}
                <div className="field-group">
                  <label htmlFor="demo-phone">
                    Phone / WhatsApp <span className="required-star">*</span>
                  </label>
                  <input
                    id="demo-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                    }}
                    placeholder="+92 300 1234567"
                    required
                  />
                  {errors.phone && <div className="field-error">{errors.phone}</div>}
                </div>

                {/* Number of Students (Optional) */}
                <div className="field-group">
                  <label htmlFor="demo-students">Number of Students</label>
                  <select
                    id="demo-students"
                    value={studentCount}
                    onChange={(e) => setStudentCount(e.target.value)}
                  >
                    <option value="">Select student population</option>
                    <option value="Under 300">Under 300 Students</option>
                    <option value="300 - 750">300 – 750 Students</option>
                    <option value="750 - 1500">750 – 1,500 Students</option>
                    <option value="1500+">1,500+ Students</option>
                  </select>
                </div>

                {/* Number of Campuses (Optional) */}
                <div className="field-group">
                  <label htmlFor="demo-campuses">Number of Campuses</label>
                  <select
                    id="demo-campuses"
                    value={campusCount}
                    onChange={(e) => setCampusCount(e.target.value)}
                  >
                    <option value="">Select campuses</option>
                    <option value="1 Campus">Single Campus</option>
                    <option value="2 - 3 Campuses">2 – 3 Campuses</option>
                    <option value="4+ Campuses">4+ Campuses (School Network)</option>
                  </select>
                </div>

                {/* City (Optional) */}
                <div className="field-group">
                  <label htmlFor="demo-city">City / Location</label>
                  <input
                    id="demo-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Lahore, Karachi, Islamabad"
                  />
                </div>

                {/* Current School Management System (Optional) */}
                <div className="field-group">
                  <label htmlFor="demo-system">Current System in Use</label>
                  <select
                    id="demo-system"
                    value={currentSystem}
                    onChange={(e) => setCurrentSystem(e.target.value)}
                  >
                    <option value="">Select current setup</option>
                    <option value="Manual Registers / Excel Spreadsheets">Manual Registers / Excel Spreadsheets</option>
                    <option value="Legacy Desktop Software">Legacy Desktop Software</option>
                    <option value="Another Cloud SMS Platform">Another Cloud SMS Platform</option>
                    <option value="None / New School Branch">None / New School Setup</option>
                  </select>
                </div>

                {/* Features of Interest (Optional Multi-Select) */}
                <div className="field-group full-span">
                  <label>Features of Interest (Select all that apply)</label>
                  <div className="checkbox-features-grid">
                    {AVAILABLE_FEATURES.map((feat) => {
                      const isChecked = selectedFeatures.includes(feat);
                      return (
                        <div
                          key={feat}
                          className={`checkbox-item ${isChecked ? 'checked' : ''}`}
                          onClick={() => toggleFeature(feat)}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}}
                          />
                          <span>{feat}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Additional Requirements (Optional) */}
                <div className="field-group full-span">
                  <label htmlFor="demo-message">Additional Requirements / Notes</label>
                  <textarea
                    id="demo-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about specific operational challenges or questions you would like addressed in the demo..."
                  />
                </div>
              </div>

              {errorMessage && <div className="form-error-banner">{errorMessage}</div>}

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn-demo"
                  disabled={submitting}
                  style={{ padding: '14px 32px', fontSize: '1rem' }}
                >
                  {submitting ? 'Preparing Your Demo...' : 'Request Demo Walkthrough →'}
                </button>
              </div>
            </form>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="landing-footer" style={{ marginTop: '80px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
            &copy; {new Date().getFullYear()} EduLatics School Management Ecosystem. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '20px', fontSize: '0.85rem' }}>
            <span
              style={{ color: '#cbd5e1', cursor: 'pointer' }}
              onClick={() => onNavigateView('landing')}
            >
              Home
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
