import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { DynamicTechIcon } from '../utils/iconMap';
import * as LucideIcons from 'lucide-react';

const Skills = () => {
  const { skills } = useContext(DataContext);

  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Technical Skills</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {skills.map((category, index) => {
            const IconComponent = LucideIcons[category.iconName] || LucideIcons.Code2;
            
            return (
              <div key={category.id || index} className="bg-slate-50 dark:bg-slate-950/50 backdrop-blur-md p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors shadow-lg">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
                    <IconComponent size={24} className="text-cyan-600 dark:text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-200">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, sIdx) => (
                    <span 
                      key={sIdx} 
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-cyan-400 rounded-md text-sm transition-colors cursor-default"
                    >
                      <span className="text-lg text-emerald-400 flex items-center">
                        <DynamicTechIcon skillName={skill} />
                      </span>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
