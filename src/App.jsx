import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import ServicesPage from './pages/ServicesPage';
import EduCrmErpPage from './pages/EduCrmErpPage';
import BlogPage from './pages/BlogPage';
import CareersPage from './pages/CareersPage';
import CookieConsent from './components/CookieConsent';

function getPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [path, setPath] = useState(getPath);

  useEffect(() => {
    const onNavigate = () => setPath(getPath());
    window.addEventListener('popstate', onNavigate);
    return () => window.removeEventListener('popstate', onNavigate);
  }, []);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [path]);

  const isLoginPage = path === '/login';

  return (
    <div className="min-h-screen bg-[#06070B] text-white selection:bg-purple-500 selection:text-white">
      {!isLoginPage && <Navbar />}
      {path === '/about' ? (
        <About />
      ) : path === '/login' ? (
        <Login />
      ) : path === '/services' ? (
        <ServicesPage />
      ) : path === '/edu-crm-erp' ? (
        <EduCrmErpPage />
      ) : path === '/blog' ? (
        <BlogPage />
      ) : path === '/careers' ? (
        <CareersPage />
      ) : (
        <Home />
      )}
      {!isLoginPage && <Footer />}
      <CookieConsent />
    </div>
  );
}
