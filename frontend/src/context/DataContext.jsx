import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { resumeUrl as initialResume, profileImageUrl as initialProfileImage } from '../data/mockData';

// Configure Axios base instance
const api = axios.create({
  baseURL: 'https://portfolio-fullstack-jri9.onrender.com',
});

// --- Axios Interceptor: Auto-attach JWT token ---
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --- Axios Interceptor: Handle 401 (expired/invalid token) ---
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('access_token');
      // Redirect to login if not already there
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [education, setEducation] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Keeping mock data for resume and profile image since we haven't fully migrated them
  const [skills, setSkills] = useState([]);
  const [resumeUrl, setResumeUrl] = useState(initialResume);
  const [profileImageUrl, setProfileImageUrl] = useState(initialProfileImage);

  // Initial Data Fetching (GET)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, eduRes, certRes, profileRes, skillsRes] = await Promise.all([
          api.get('/projects'),
          api.get('/education'),
          api.get('/certifications'),
          api.get('/profile-settings'),
          api.get('/skills')
        ]);
        const formattedProjects = Array.isArray(projectsRes.data) ? projectsRes.data.map(p => ({
          ...p,
          techStack: typeof p.tech_stack === 'string' ? p.tech_stack.split(',').map(s => s.trim()).filter(Boolean) : (p.techStack || p.tech_stack || []),
          imageUrl: p.image_url || '',
          liveLink: p.live_link || '',
          githubLink: p.github_link || ''
        })) : [];

        const formattedEducation = Array.isArray(eduRes.data) ? eduRes.data.map(e => ({
          ...e,
          yearRange: e.year_range || '',
          degreeTitle: e.degree_title || e.title || '',
          institution: e.institution || '',
          score: e.score || ''
        })) : [];

        const formattedCerts = Array.isArray(certRes.data) ? certRes.data.map(c => ({
          ...c,
          image: c.image_url || '',
          verifyLink: c.verify_link || ''
        })) : [];

        const formattedSkills = Array.isArray(skillsRes.data) ? skillsRes.data.map(s => ({
          ...s,
          iconName: s.icon_name || 'Code2',
          skills: Array.isArray(s.skills) ? s.skills.map(skillObj => skillObj.name) : []
        })) : [];

        setProjects(formattedProjects);
        setEducation(formattedEducation);
        setCertifications(formattedCerts);
        setSkills(formattedSkills);
        
        if (profileRes.data && profileRes.data.length > 0) {
          const settings = profileRes.data[0];
          if (settings.resume_url) setResumeUrl(settings.resume_url);
          if (settings.profile_image_url) setProfileImageUrl(settings.profile_image_url);
        }
      } catch (error) {
        console.error("Error fetching data from API:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // --- Projects ---
  const addProject = async (project) => {
    try {
      const payload = {
        title: project.title,
        description: project.description,
        tech_stack: Array.isArray(project.techStack) ? project.techStack.join(', ') : project.techStack,
        image_url: project.imageUrl,
        live_link: project.liveLink,
        github_link: project.githubLink
      };
      const res = await api.post('/projects', payload);
      if (res.status === 200 || res.status === 201) {
        const newProject = {
          ...res.data,
          techStack: typeof res.data.tech_stack === 'string' ? res.data.tech_stack.split(',').map(s => s.trim()).filter(Boolean) : (res.data.techStack || res.data.tech_stack || []),
          imageUrl: res.data.image_url || '',
          liveLink: res.data.live_link || '',
          githubLink: res.data.github_link || ''
        };
        setProjects([...projects, newProject]);
      }
    } catch (error) {
      console.error("Error adding project:", error);
    }
  };
  const updateProject = (id, updated) => setProjects(projects.map(p => p.id === id ? { ...p, ...updated } : p));
  const deleteProject = async (id) => {
    try {
      const res = await api.delete(`/projects/${id}`);
      if (res.status === 200 || res.status === 204) {
        setProjects(projects.filter(p => p.id !== id));
      }
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };

  const addCertification = async (cert) => {
    try {
      const payload = {
        title: cert.title,
        issuer: cert.issuer,
        type: cert.type,
        image_url: cert.image,
        verify_link: cert.verifyLink
      };
      const res = await api.post('/certifications', payload);
      if (res.status === 200 || res.status === 201) {
        const newCert = {
          ...res.data,
          image: res.data.image_url || '',
          verifyLink: res.data.verify_link || ''
        };
        setCertifications([...certifications, newCert]);
      }
    } catch (error) {
      console.error("Error adding certification:", error);
    }
  };
  const updateCertification = (id, updated) => setCertifications(certifications.map(c => c.id === id ? { ...c, ...updated } : c));
  const deleteCertification = async (id) => {
    try {
      const res = await api.delete(`/certifications/${id}`);
      if (res.status === 200 || res.status === 204) {
        setCertifications(certifications.filter(c => c.id !== id));
      }
    } catch (error) {
      console.error("Error deleting certification:", error);
    }
  };

  // --- Education ---
  const addEducation = async (edu) => {
    try {
      const payload = {
        year_range: edu.yearRange,
        degree_title: edu.degreeTitle,
        institution: edu.institution,
        score: edu.score
      };
      const res = await api.post('/education', payload);
      if (res.status === 200 || res.status === 201) {
        const newEdu = {
          ...res.data,
          yearRange: res.data.year_range || '',
          degreeTitle: res.data.degree_title || res.data.title || '',
          institution: res.data.institution || '',
          score: res.data.score || ''
        };
        setEducation([...education, newEdu]);
      }
    } catch (error) {
      console.error("Error adding education:", error);
    }
  };
  const updateEducation = (id, updated) => setEducation(education.map(e => e.id === id ? { ...e, ...updated } : e));
  const deleteEducation = async (id) => {
    try {
      const res = await api.delete(`/education/${id}`);
      if (res.status === 200 || res.status === 204) {
        setEducation(education.filter(e => e.id !== id));
      }
    } catch (error) {
      console.error("Error deleting education:", error);
    }
  };

  // --- Skills ---
  const addSkillCategory = async (category) => {
    try {
      const payload = {
        title: category.title,
        icon_name: category.iconName || 'Code2',
        skills: category.skills
      };
      const res = await api.post('/skills', payload);
      if (res.status === 200 || res.status === 201) {
        const newCategory = {
          ...res.data,
          iconName: res.data.icon_name || 'Code2',
          skills: Array.isArray(res.data.skills) ? res.data.skills.map(s => s.name) : []
        };
        setSkills([...skills, newCategory]);
      }
    } catch (error) {
      console.error("Error adding skill category:", error);
    }
  };

  const updateSkillCategory = async (id, updated) => {
    try {
      const payload = {
        title: updated.title,
        icon_name: updated.iconName || 'Code2',
        skills: updated.skills
      };
      const res = await api.put(`/skills/${id}`, payload);
      if (res.status === 200 || res.status === 204) {
        setSkills(skills.map(s => s.id === id ? { ...s, ...updated } : s));
      }
    } catch (error) {
      console.error("Error updating skill category:", error);
    }
  };

  const deleteSkillCategory = async (id) => {
    try {
      const res = await api.delete(`/skills/${id}`);
      if (res.status === 200 || res.status === 204) {
        setSkills(skills.filter(s => s.id !== id));
      }
    } catch (error) {
      console.error("Error deleting skill category:", error);
    }
  };

  // --- Profile Settings ---
  const updateResumeUrl = async (url) => {
    try {
      await api.put('/profile-settings', { resume_url: url });
      setResumeUrl(url);
    } catch (error) {
      console.error("Error updating resume URL:", error);
    }
  };

  const updateProfileImage = async (url) => {
    try {
      await api.put('/profile-settings', { profile_image_url: url });
      setProfileImageUrl(url);
    } catch (error) {
      console.error("Error updating profile image URL:", error);
    }
  };

  return (
    <DataContext.Provider value={{
      isLoading,
      projects, addProject, updateProject, deleteProject,
      certifications, addCertification, updateCertification, deleteCertification,
      education, addEducation, updateEducation, deleteEducation,
      skills, addSkillCategory, updateSkillCategory, deleteSkillCategory, setSkillsData: setSkills,
      resumeUrl, updateResumeUrl,
      profileImageUrl, updateProfileImage
    }}>
      {children}
    </DataContext.Provider>
  );
};
