
import React from 'react';
import { MapPin, Mail, ExternalLink, Github, Linkedin } from 'lucide-react';
import { CONFIG } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Column: Bio & Info */}
        <div className="space-y-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-gray-500 text-sm">
              <MapPin size={14} />
              <span>{CONFIG.location}</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-500 text-sm">
              <Mail size={14} />
              <a href={`mailto:${CONFIG.email}`} className="hover:underline">{CONFIG.email}</a>
            </div>
            <div className="flex items-center space-x-2 text-gray-500 text-sm">
              <ExternalLink size={14} />
              <a href={`https://${CONFIG.website}`} target="_blank" rel="noreferrer" className="hover:underline">{CONFIG.website}</a>
            </div>
          </div>

          <div className="hidden md:block">
            <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-gray-400 mb-8">About Me</h2>
            <div className="prose prose-sm text-gray-600 space-y-4 max-w-sm">
              <p>
                Currently, I'm a Quantitative UX Researcher at Google. Before that, I completed my Ph.D. in Cognitive Psychology at the University of Pittsburgh, where I was advised by <a href="https://www.lrdc.pitt.edu/rottman/" target="_blank" rel="noreferrer" className="text-black font-medium underline decoration-gray-300 underline-offset-4 hover:decoration-black transition-colors">Ben Rottman</a>!
              </p>
              <p>
                When I'm not decoding user behavior, I'm probably hanging out with my dog 🐕, experimenting with fancy coffee beans ☕, bouldering 🧗, or cheering for my favorite driver in Formula 1 🏎️.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visuals */}
        <div className="space-y-8">
          <div className="relative inline-block group">
            <div className="w-64 h-80 rounded-[2.5rem] bg-[#dee2e6] overflow-hidden">
              <img 
                src="/images/me.jpg" 
                alt={CONFIG.name}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Circular Text Emulation */}
            <div className="absolute top-1/2 -right-16 -translate-y-1/2 w-48 h-48 pointer-events-none hidden lg:block">
              <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_20s_linear_infinite]">
                <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                <text className="text-[8px] uppercase tracking-widest font-bold fill-gray-300">
                  <textPath href="#circlePath">
                    {CONFIG.name.toUpperCase()} • COGNITIVE PSYCHOLOGY • {CONFIG.name.toUpperCase()} • UX RESEARCH •
                  </textPath>
                </text>
              </svg>
            </div>
          </div>

          <div className="max-w-md">
            <h1 className="text-2xl font-semibold mb-2">
             Hi, I'm {CONFIG.name} <span className="text-gray-400"></span>
            </h1>
            <p className="text-gray-500 leading-relaxed">
              {CONFIG.bio}
            </p>
          </div>

          <div className="flex space-x-6 pt-4">
             {CONFIG.github && (
               <a href={CONFIG.github} className="p-2 bg-gray-50 rounded-full hover:bg-black hover:text-white transition-all" target="_blank" rel="noreferrer">
                  <Github size={20} />
               </a>
             )}
             {CONFIG.linkedin && (
               <a href={CONFIG.linkedin} className="p-2 bg-gray-50 rounded-full hover:bg-black hover:text-white transition-all" target="_blank" rel="noreferrer">
                  <Linkedin size={20} />
               </a>
             )}
             <a href={`mailto:${CONFIG.email}`} className="p-2 bg-gray-50 rounded-full hover:bg-black hover:text-white transition-all">
                <Mail size={20} />
             </a>
          </div>

          {/* Mobile-only About Section */}
          <div className="md:hidden pt-8 mt-8 border-t border-gray-100">
            <h2 className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-6">About</h2>
            <div className="prose prose-sm text-gray-600 space-y-4">
              <p>
                Quantitative UX Researcher and AI Learner
              </p>
              <p>
                Ph.D. in Cognitive Psychology from the University of Pittsburgh
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
