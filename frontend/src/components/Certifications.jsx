import React, { useState } from 'react';
import { Award, Code, ExternalLink } from 'lucide-react';
import { DataContext } from '../context/DataContext';
import Lightbox from './Lightbox';

const Certifications = () => {
  const { certifications } = React.useContext(DataContext);
  const [activeTab, setActiveTab] = useState('skills'); // 'skills' or 'participation'
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredCerts = certifications.filter(cert => cert.type === activeTab);

  return (
    <section id="certificates" className="py-20 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Certifications & Achievements</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setActiveTab('participation')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'participation'
                  ? 'bg-gradient-to-r from-cyan-400 to-purple-500 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-slate-800/50'
              }`}
            >
              <Award size={18} />
              🏆 Participation
            </button>
            <button
              onClick={() => setActiveTab('skills')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'skills'
                  ? 'bg-gradient-to-r from-cyan-400 to-purple-500 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-slate-800/50'
              }`}
            >
              <Code size={18} />
              💻 Skills
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCerts.map((cert) => (
            <div 
              key={cert.id} 
              className="cursor-pointer" 
              onClick={() => { setSelectedImage(cert.image); setLightboxOpen(true); }}
            >
              <div className="bg-white dark:bg-slate-900/50 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:border-slate-300 dark:hover:border-slate-700 transition-colors group flex flex-col h-full shadow-lg">
                <div className="relative h-40 overflow-hidden shrink-0">
                  <img 
                    src={cert.image} 
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col grow">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 line-clamp-2">{cert.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{cert.issuer}</p>
                  <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
                    <a 
                      href={cert.verifyLink}
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
                    >
                      <ExternalLink size={16} />
                      Verify Credential
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredCerts.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            No certificates found for this category.
          </div>
        )}
      </div>
      
      {lightboxOpen && (
        <Lightbox 
          imageUrl={selectedImage} 
          onClose={() => { setLightboxOpen(false); setSelectedImage(null); }} 
        />
      )}
    </section>
  );
};

export default Certifications;
