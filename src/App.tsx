import { useState, useEffect } from 'react';
import { LandingPage } from './pages/LandingPage';
import './styles/LandingPage.css';

export default function App() {
  const handleLogin = () => {
    alert('EduLatics Portal Login is available for registered institutions at app.edulatics.com');
  };

  const handleNavigateView = (view: string) => {
    let targetId = view;
    if (view === 'demo') targetId = 'contact'; // Scroll to contact for demo requests
    if (view === 'contact') targetId = 'contact';
    
    if (view.startsWith('landing-')) {
      targetId = view.replace('landing-', '');
    }

    const sectionMapping: Record<string, string> = {
      product: 'platform',
      modules: 'modules',
      features: 'modules',
      solutions: 'platform',
      roles: 'platform',
      pricing: 'pricing',
      about: 'about',
      resources: 'ai',
      ai: 'ai',
      analytics: 'analytics',
      cta: 'contact',
      demo: 'contact',
      contact: 'contact'
    };

    targetId = sectionMapping[targetId.toLowerCase()] || targetId;

    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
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
    <LandingPage
      onLoginClick={handleLogin}
      onNavigateView={handleNavigateView}
    />
  );
}
