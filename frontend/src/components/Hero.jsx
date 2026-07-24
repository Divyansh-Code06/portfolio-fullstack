import React, { useContext } from 'react';
import { ArrowRight, Terminal } from 'lucide-react';
import { DataContext } from '../context/DataContext';

const Hero = () => {
  const { resumeUrl, profileImageUrl } = useContext(DataContext);

  return (
    <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden dark:bg-[#0A0F1C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* Left Side: Profile Photo */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start">
             <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl group">
               <img 
                 src={profileImageUrl} 
                 alt="Divyansh Profile" 
                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
             </div>
          </div>
          
          {/* Right Side: Headline & CTA */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <a href="https://ik.imagekit.io/pz15ylxdf/Divyansh%20Singh.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6 shadow-[0_0_15px_rgba(0,240,255,0.15)] backdrop-blur-sm cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(0,240,255,0.3)]">
              <Terminal size={16} />
              <span>Ex-Google Ambassador</span>
            </a>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              Hi, I am Divyansh,
            </h1>
            <p className="text-3xl md:text-5xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Backend & AI</span>{' '}
              <span className="text-slate-900 dark:text-white">Software Engineer.</span>
            </p>
            <p className="text-lg text-slate-400 mb-8 max-w-lg mx-auto md:mx-0">
              I architect scalable microservices, integrate intelligent AI solutions, and build robust data pipelines.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href={resumeUrl || "#"} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-medium transition-all shadow-lg shadow-purple-500/25 hover:shadow-cyan-500/40">
                View Resume
                <ArrowRight size={18} />
              </a>
              <a href="#projects" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-white font-medium hover:bg-slate-800 transition-all">
                See Projects
              </a>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
