import React from 'react';
import { timeline } from '../data/mockData';
import { Calendar } from 'lucide-react';

const Journey = () => {
  return (
    <section id="journey" className="py-20 bg-slate-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The Journey</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-emerald-400 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8">
          {timeline.map((item, index) => (
            <div key={index} className="relative pl-8 md:pl-0">
              <div className="md:flex items-center justify-between md:space-x-8">
                {/* Desktop Year */}
                <div className="hidden md:block w-1/4 text-right">
                   <span className="text-blue-400 font-bold text-xl flex items-center justify-end gap-2">
                     {item.year}
                     <Calendar size={18} />
                   </span>
                </div>
                
                <div className="md:w-3/4 bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors relative shadow-lg">
                  {/* Mobile Year */}
                  <div className="md:hidden flex items-center gap-2 text-blue-400 font-bold text-lg mb-2">
                    <Calendar size={18} />
                    {item.year}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400">{item.description}</p>
                </div>
              </div>
              
              {/* Connector Line (Mobile) */}
              {index !== timeline.length - 1 && (
                <div className="md:hidden absolute left-3 top-8 bottom-[-2rem] w-px bg-slate-800"></div>
              )}
              {/* Dot (Mobile) */}
              <div className="md:hidden absolute left-[0.4rem] top-6 w-3 h-3 rounded-full bg-blue-500 ring-4 ring-slate-950"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
