import React, { useState } from 'react';
import { submitWebsiteForm } from '../utils/formSubmit';

interface ContactPageProps {
  onLoginClick: () => void;
  onNavigateView: (view: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onLoginClick, onNavigateView }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [phone, setPhone] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [subject, setSubject] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Full name is required.';
    if (!email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) errs.message = 'Message is required.';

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
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          phone: phone.trim(),
          school_name: schoolName.trim(),
          subject: subject.trim(),
        },
        'contact_us'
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
          <span className="nav-link-item" style={{ color: 'var(--brand-green)', fontWeight: 600 }}>
            Contact Us
          </span>
        </div>

        <div className="nav-actions">
          <button className="btn-login" onClick={onLoginClick}>
            Login
          </button>
          <button className="btn-demo" onClick={() => onNavigateView('demo')}>
            Book a Demo
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        <header className="form-header">
          <span className="section-eyebrow">Contact EduLatics</span>
          <h1>Get in Touch With Our Team</h1>
          <p>
            Whether you have questions about implementation, technical inquiries, or general partnership requests, we are ready to assist your institution.
          </p>
        </header>

        <section className="info-panel">
          {/* Left Column: Organization Details & Placeholders */}
          <aside className="contact-card">
            <span className="section-eyebrow" style={{ padding: '4px 12px', fontSize: '0.75rem' }}>
              Support &amp; Operations
            </span>
            <h2>Let’s talk about your school.</h2>
            <p>
              Our team works closely with school owners, principals, and administrative heads across regions to deploy connected school systems.
            </p>

            <ul className="contact-list">
              <li>
                <small>Platform</small>
                <strong>EduLatics School Ecosystem</strong>
              </li>
              <li>
                <small>Email</small>
                <strong>contact@edulatics.com</strong>
              </li>
              <li>
                <small>Phone / WhatsApp</small>
                <strong>+92 342 0010979</strong>
              </li>
              <li>
                <small>Working Hours</small>
                <strong>Monday to Friday, 9:00 AM – 6:00 PM</strong>
              </li>
            </ul>
          </aside>

          {/* Right Column: Contact Form */}
          <div className="contact-form-panel">
            {submitted ? (
              <div className="form-success" style={{ textAlign: 'center', padding: '32px 20px' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>✉️</div>
                <h2 style={{ fontSize: '1.5rem', color: '#065f46', margin: '0 0 10px' }}>Message Sent!</h2>
                <p style={{ color: '#047857', maxWidth: '480px', margin: '0 auto 24px', lineHeight: 1.6 }}>
                  {feedbackMessage}
                </p>
                <button className="btn-demo" onClick={() => onNavigateView('landing')}>
                  &larr; Back to Home
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  {/* Full Name (Required) */}
                  <div className="field-group">
                    <label htmlFor="contact-name">
                      Full Name <span className="required-star">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder="e.g. Ayesha Siddiqui"
                      required
                    />
                    {errors.name && <div className="field-error">{errors.name}</div>}
                  </div>

                  {/* Email (Required) */}
                  <div className="field-group">
                    <label htmlFor="contact-email">
                      Email Address <span className="required-star">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="ayesha@school.edu.pk"
                      required
                    />
                    {errors.email && <div className="field-error">{errors.email}</div>}
                  </div>

                  {/* Phone / WhatsApp (Optional) */}
                  <div className="field-group">
                    <label htmlFor="contact-phone">Phone / WhatsApp</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 1234567"
                    />
                  </div>

                  {/* School Name (Optional) */}
                  <div className="field-group">
                    <label htmlFor="contact-school">School Name</label>
                    <input
                      id="contact-school"
                      type="text"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="e.g. City Crest Academy"
                    />
                  </div>

                  {/* Subject (Optional) */}
                  <div className="field-group full-span">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Inquiry regarding academic module setup"
                    />
                  </div>

                  {/* Message (Required) */}
                  <div className="field-group full-span">
                    <label htmlFor="contact-message">
                      Message <span className="required-star">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                      }}
                      placeholder="How can our operations team help your school? Provide any relevant details..."
                      required
                    />
                    {errors.message && <div className="field-error">{errors.message}</div>}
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
                    {submitting ? 'Sending Message...' : 'Send Message →'}
                  </button>
                </div>
              </form>
            )}
          </div>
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
              onClick={() => onNavigateView('demo')}
            >
              Book a Demo
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
