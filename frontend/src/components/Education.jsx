import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';

const Education = () => {
  const { education } = useContext(DataContext);

  return (
    <section id="education" className="py-20 bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Educational Background & Milestones</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          {/* Central Vertical Glowing Line (hidden on very small screens, visible on md and up) */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-slate-200 dark:bg-purple-500/20 shadow-none dark:shadow-[0_0_15px_rgba(168,85,247,0.5)]"></div>

          <div className="space-y-12">
            {education.map((item, index) => (
              <div key={item.id} className="relative flex flex-col md:flex-row items-center justify-between w-full">
                
                {/* Desktop Left Side */}
                <div className="hidden md:block w-5/12 text-right pr-8">
                  {index % 2 === 0 ? (
                    <div className="bg-white dark:bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors shadow-lg">
                      <span className="text-cyan-600 dark:text-cyan-400 font-bold text-sm tracking-wider uppercase mb-2 block">{item?.yearRange || ''}</span>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{item?.degreeTitle || ''}</h3>
                      <p className="text-slate-600 dark:text-slate-400">{item?.institution || ''}</p>
                      {item?.score && (
                        <div className="mt-4 inline-flex items-center px-3 py-1 bg-slate-100 dark:bg-slate-950 rounded-md border border-slate-200 dark:border-slate-800 text-xs font-medium text-cyan-600 dark:text-cyan-400">
                          {item.score}
                        </div>
                      )}
                    </div>
                  ) : <div></div>}
                </div>

                {/* Central Dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-white dark:bg-slate-950 border-4 border-cyan-500 items-center justify-center z-10 shadow-[0_0_10px_rgba(34,211,238,0.8)]">
                  <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                </div>

                {/* Desktop Right Side */}
                <div className="hidden md:block w-5/12 text-left pl-8">
                  {index % 2 !== 0 ? (
                    <div className="bg-white dark:bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors shadow-lg">
                      <span className="text-purple-600 dark:text-purple-400 font-bold text-sm tracking-wider uppercase mb-2 block">{item?.yearRange || ''}</span>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{item?.degreeTitle || ''}</h3>
                      <p className="text-slate-600 dark:text-slate-400">{item?.institution || ''}</p>
                      {item?.score && (
                        <div className="mt-4 inline-flex items-center px-3 py-1 bg-slate-100 dark:bg-slate-950 rounded-md border border-slate-200 dark:border-slate-800 text-xs font-medium text-purple-600 dark:text-purple-400">
                          {item.score}
                        </div>
                      )}
                    </div>
                  ) : <div></div>}
                </div>

                {/* Mobile View (Stacked) */}
                <div className="md:hidden w-full relative pl-8 pb-8">
                  {/* Mobile Line */}
                  <div className="absolute left-0 top-0 h-full w-px bg-slate-200 dark:bg-purple-500/30"></div>
                  {/* Mobile Dot */}
                  <div className="absolute left-[-0.35rem] top-6 w-3 h-3 rounded-full bg-cyan-500 ring-4 ring-white dark:ring-slate-950"></div>
                  
                  <div className="bg-white dark:bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg">
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold text-sm tracking-wider uppercase mb-2 block">{item?.yearRange || ''}</span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{item?.degreeTitle || ''}</h3>
                    <p className="text-slate-600 dark:text-slate-400">{item?.institution || ''}</p>
                    {item?.score && (
                      <div className="mt-4 inline-flex items-center px-3 py-1 bg-slate-100 dark:bg-slate-950 rounded-md border border-slate-200 dark:border-slate-800 text-xs font-medium text-cyan-600 dark:text-cyan-400">
                        {item.score}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
