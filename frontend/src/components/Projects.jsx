import React from 'react';
import { ExternalLink, Code } from 'lucide-react';
import { DataContext } from '../context/DataContext';
import { DynamicTechIcon } from '../utils/iconMap';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 shadow-lg group flex flex-col h-full">
      <div className="relative h-48 overflow-hidden shrink-0">
        <img 
          src={project?.imageUrl || ''} 
          alt={project?.title || 'Project Image'} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-white/20 dark:bg-slate-900/20 group-hover:bg-transparent transition-colors"></div>
      </div>
      <div className="p-6 flex flex-col grow">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{project?.title || ''}</h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 line-clamp-3">
          {project?.description || ''}
        </p>
        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {project?.techStack?.map((tech, idx) => (
            <span key={idx} className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-cyan-400 text-xs font-medium rounded-md shadow-sm">
              <span className="text-[14px] text-emerald-400 flex items-center">
                <DynamicTechIcon skillName={tech} />
              </span>
              {tech}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          {project?.liveLink && (
            <a 
              href={project.liveLink} 
              className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          )}
          {project?.githubLink && (
            <a 
              href={project.githubLink} 
              className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <Code size={16} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const { projects } = React.useContext(DataContext);

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Featured Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A selection of my recent work focusing on scalable backends, API integrations, and robust architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
