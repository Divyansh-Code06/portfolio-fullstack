import React, { useState } from 'react';
import { 
  FaPython, FaJava, FaNodeJs, FaReact, FaDocker, FaAws, FaGithub, FaLinux, FaBrain, FaRobot, FaDatabase, FaServer, FaCode, FaTerminal, FaCss3Alt, FaHtml5
} from 'react-icons/fa';
import { 
  SiJavascript, SiTypescript, SiCplusplus, SiGo, SiExpress, SiFastapi, 
  SiMysql, SiPostgresql, SiMongodb, SiRedis, SiKubernetes, SiGithubactions, 
  SiGraphql 
} from 'react-icons/si';

// To add a new icon:
// 1. Find the icon you want at https://react-icons.github.io/react-icons/
// 2. Import it at the top of this file (e.g., import { FaReact } from 'react-icons/fa')
// 3. Add a new key-value pair to the techIconMap below. The key should be the lowercase version of the string, with spaces and special characters removed.

export const techIconMap = {
  python: <FaPython />,
  java: <FaJava />,
  javascript: <SiJavascript />,
  typescript: <SiTypescript />,
  cplusplus: <SiCplusplus />,
  c: <SiCplusplus />,
  cpp: <SiCplusplus />,
  go: <SiGo />,
  nodejs: <FaNodeJs />,
  express: <SiExpress />,
  fastapi: <SiFastapi />,
  mysql: <SiMysql />,
  postgresql: <SiPostgresql />,
  mongodb: <SiMongodb />,
  redis: <SiRedis />,
  docker: <FaDocker />,
  kubernetes: <SiKubernetes />,
  aws: <FaAws />,
  githubactions: <SiGithubactions />,
  cicd: <SiGithubactions />, 
  git: <FaGithub />,
  linux: <FaLinux />,
  graphql: <SiGraphql />,
  langchain: <FaBrain />,
  openai: <FaRobot />,
  openaiapi: <FaRobot />,
  vectordb: <FaDatabase />, 
  restapi: <FaServer />, 
  agile: <FaCode />, 
  scrum: <FaCode />,
  react: <FaReact />,
  css: <FaCss3Alt />,
  css3: <FaCss3Alt />,
  html: <FaHtml5 />,
  html5: <FaHtml5 />
};

export const DynamicTechIcon = ({ skillName }) => {
  const [imgError, setImgError] = React.useState(false);
  
  // Normalize string: lowercase, remove spaces, dots, hyphens, AND plus signs.
  const normalized = skillName.toLowerCase().replace(/[\s.\-\+]/g, '');
  
  if (techIconMap[normalized]) {
    return techIconMap[normalized];
  }

  if (imgError) {
    return <FaTerminal size={14} />;
  }

  // Fallback to dynamic CDN fetch (using emerald-400 color hex 34d399)
  return (
    <img 
      src={`https://cdn.simpleicons.org/${normalized}/34d399`} 
      alt={skillName}
      width="14"
      height="14"
      onError={() => setImgError(true)}
      style={{ display: 'inline-block' }}
    />
  );
};
