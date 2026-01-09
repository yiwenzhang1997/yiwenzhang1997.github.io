
import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Blog from './pages/Blog';
import PostDetail from './pages/PostDetail';
import { Github, Mail, MapPin, ExternalLink, Linkedin } from 'lucide-react';
import { CONFIG } from './constants';

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className="flex justify-between items-center py-8 mb-12">
      <Link to="/" className="group flex items-center space-x-2">
        <div className="text-3xl font-extrabold tracking-tighter leading-none border-b-2 border-black pb-1">
          yz
        </div>
      </Link>
      <div className="flex space-x-8 text-sm font-medium uppercase tracking-widest text-gray-500">
        <Link to="/" className={`${isHome ? 'text-black font-bold' : 'hover:text-black'} transition-colors`}>Home</Link>
        <Link to="/blog" className={`${location.pathname.startsWith('/blog') ? 'text-black font-bold' : 'hover:text-black'} transition-colors`}>Blog</Link>
      </div>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="mt-24 py-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 gap-4">
      <div>© {new Date().getFullYear()} {CONFIG.name}. PhD in Psychology.</div>
      <div className="flex space-x-4">
        {CONFIG.github && <a href={CONFIG.github} className="hover:text-black transition-colors" target="_blank" rel="noreferrer">GitHub</a>}
        {CONFIG.linkedin && <a href={CONFIG.linkedin} className="hover:text-black transition-colors" target="_blank" rel="noreferrer">LinkedIn</a>}
        <a href={`mailto:${CONFIG.email}`} className="hover:text-black transition-colors">Contact</a>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="max-w-4xl mx-auto px-6 md:px-12 selection:bg-black selection:text-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<PostDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
