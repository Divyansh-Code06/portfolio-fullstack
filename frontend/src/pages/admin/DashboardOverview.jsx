import React, { useContext, useState } from 'react';
import { DataContext } from '../../context/DataContext';
import { imagekit, getImageKitAuth } from '../../utils/imagekitConfig';

const DashboardOverview = () => {
  const { projects, certifications, education, resumeUrl, updateResumeUrl, profileImageUrl, updateProfileImage } = useContext(DataContext);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [isPhotoUploading, setIsPhotoUploading] = useState(false);
  const [photoUploadSuccess, setPhotoUploadSuccess] = useState(false);

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setUploadSuccess(false);

    try {
      // v4: fetch auth params manually from backend before every upload
      const { token, signature, expire } = await getImageKitAuth();

      const isPdf = file.type === 'application/pdf';
      const result = await imagekit.upload({
        file: file,
        fileName: file.name,
        token,
        signature,
        expire,
        ...(isPdf && { folder: '/raw' })
      });

      if (result.url) {
        await updateResumeUrl(result.url);
        setUploadSuccess(true);
        alert("Resume uploaded successfully!");
        setTimeout(() => setUploadSuccess(false), 3000);
      } else {
        console.error('ImageKit upload failed:', result);
        alert('Failed to upload Resume. No URL returned.');
      }
    } catch (error) {
      console.error("Upload Error:", error);
      alert('Resume Upload failed! Please check your F12 Console for details.');
    } finally {
      setIsUploading(false);
      e.target.value = null; // Resets the input so you can click it again
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsPhotoUploading(true);
    setPhotoUploadSuccess(false);

    try {
      // v4: fetch auth params manually from backend before every upload
      const { token, signature, expire } = await getImageKitAuth();

      const result = await imagekit.upload({
        file: file,
        fileName: file.name,
        token,
        signature,
        expire,
      });

      if (result.url) {
        await updateProfileImage(result.url);
        setPhotoUploadSuccess(true);
        alert("Profile Photo uploaded successfully!");
        setTimeout(() => setPhotoUploadSuccess(false), 3000);
      } else {
        console.error('ImageKit upload failed:', result);
        alert('Failed to upload Profile Photo. No URL returned.');
      }
    } catch (error) {
      console.error("Upload Error:", error);
      alert('Profile Photo Upload failed! Please check your F12 Console for details.');
    } finally {
      setIsPhotoUploading(false);
      e.target.value = null; // Resets the input so you can click it again
    }
  };

  const stats = [
    { label: 'Total Projects', value: projects.length },
    { label: 'Total Certifications', value: certifications.length },
    { label: 'Educational Milestones', value: education.length },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Welcome to Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-slate-400 font-medium mb-2">{stat.label}</h3>
            <p className="text-4xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </div>
      
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-8">
        <h3 className="text-xl font-bold text-white mb-4">Manage Resume</h3>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <label className={`flex flex-col items-center justify-center w-full sm:max-w-sm h-32 border-2 ${isUploading ? 'border-slate-600 bg-slate-800' : 'border-slate-700 border-dashed hover:bg-slate-800'} rounded-lg cursor-pointer bg-slate-950 transition-colors`}>
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
              {isUploading ? (
                <p className="text-sm font-semibold text-blue-400">Uploading...</p>
              ) : uploadSuccess ? (
                <p className="text-sm font-semibold text-emerald-400">Resume Updated Successfully!</p>
              ) : (
                <>
                  <svg className="w-8 h-8 mb-3 text-slate-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                  </svg>
                  <p className="mb-2 text-sm text-slate-400"><span className="font-semibold text-blue-400">Click to upload PDF</span></p>
                </>
              )}
            </div>
            <input type="file" className="hidden" accept=".pdf, .jpg, .jpeg, .png, image/*" onChange={handleResumeUpload} disabled={isUploading} />
          </label>
          {resumeUrl && (
            <div className="text-slate-300 text-sm w-full sm:w-auto">
              <p className="mb-2 font-medium">Current Resume:</p>
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 bg-blue-900/20 px-4 py-2 rounded-lg border border-blue-900/50 transition-colors">
                <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                View Current PDF
              </a>
            </div>
          )}
        </div>
      </div>
      
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-8">
        <h3 className="text-xl font-bold text-white mb-4">Manage Profile Photo</h3>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <label className={`flex flex-col items-center justify-center w-full sm:max-w-sm h-32 border-2 ${isPhotoUploading ? 'border-slate-600 bg-slate-800' : 'border-slate-700 border-dashed hover:bg-slate-800'} rounded-lg cursor-pointer bg-slate-950 transition-colors`}>
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
              {isPhotoUploading ? (
                <p className="text-sm font-semibold text-blue-400">Uploading...</p>
              ) : photoUploadSuccess ? (
                <p className="text-sm font-semibold text-emerald-400">Photo Updated Successfully!</p>
              ) : (
                <>
                  <svg className="w-8 h-8 mb-3 text-slate-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                  </svg>
                  <p className="mb-2 text-sm text-slate-400"><span className="font-semibold text-blue-400">Click to upload Image</span></p>
                </>
              )}
            </div>
            <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} disabled={isPhotoUploading} />
          </label>
          {profileImageUrl && (
            <div className="flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-slate-700 shadow-lg">
               <img src={profileImageUrl} alt="Profile Preview" className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      </div>
      
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
        <p className="text-slate-300">
          Use the sidebar to navigate to specific sections and manage your portfolio content.
          Changes made here will instantly reflect on the main portfolio page via React Context.
        </p>
      </div>
    </div>
  );
};

export default DashboardOverview;