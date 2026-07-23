import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import Portfolio from './pages/Portfolio';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './layouts/AdminLayout';
import DashboardOverview from './pages/admin/DashboardOverview';
import AdminProjects from './pages/admin/AdminProjects';
import AdminCertifications from './pages/admin/AdminCertifications';
import AdminEducation from './pages/admin/AdminEducation';
import AdminSkills from './pages/admin/AdminSkills';

function App() {
  return (
    <DataProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<DashboardOverview />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="certifications" element={<AdminCertifications />} />
            <Route path="education" element={<AdminEducation />} />
            <Route path="skills" element={<AdminSkills />} />
          </Route>
        </Routes>
      </Router>
    </DataProvider>
  );
}

export default App;
