import { useState, useEffect } from 'react';
import { LandingPage } from './pages/LandingPage';
import { DemoPage } from './pages/DemoPage';
import { ContactPage } from './pages/ContactPage';
import './styles/LandingPage.css';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'demo' | 'contact'>('landing');

  const handleLogin = () => {
    alert('EduLatics Portal Login is available for registered institutions at app.edulatics.com');
  };

  const handleNavigateView = (view: string) => {
    if (view === 'demo') {
      setCurrentView('demo');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (view === 'contact') {
      setCurrentView('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (view === 'landing') {
      setCurrentView('landing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (view.startsWith('landing-')) {
      const sectionId = view.replace('landing-', '');
      setCurrentView('landing');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
      return;
    }

    const sectionMapping: Record<string, string> = {
      product: 'modules',
      modules: 'modules',
      features: 'modules',
      solutions: 'roles',
      roles: 'roles',
      pricing: 'pricing',
      about: 'onboarding',
      onboarding: 'onboarding',
      'how-it-works': 'onboarding',
      resources: 'ai',
      ai: 'ai',
      analytics: 'analytics',
      cta: 'cta',
    };

    const targetId = sectionMapping[view.toLowerCase()] || view;

    if (currentView !== 'landing') {
      setCurrentView('landing');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'demo') {
        setCurrentView('demo');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === 'contact') {
        setCurrentView('contact');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash) {
        handleNavigateView(hash);
      }
    };

    if (window.location.hash) {
      handleHash();
    }

    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  return (
    <>
      {currentView === 'landing' && (
        <LandingPage
          onLoginClick={handleLogin}
          onNavigateView={handleNavigateView}
        />
      )}
      {currentView === 'demo' && (
        <DemoPage
          onLoginClick={handleLogin}
          onNavigateView={handleNavigateView}
        />
      )}
      {currentView === 'contact' && (
        <ContactPage
          onLoginClick={handleLogin}
          onNavigateView={handleNavigateView}
        />
      )}
    </>
  );
}
