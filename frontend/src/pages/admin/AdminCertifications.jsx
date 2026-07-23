import React, { useContext, useState } from 'react';
import { DataContext } from '../../context/DataContext';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { imagekit, getImageKitAuth } from '../../utils/imagekitConfig';

const AdminCertifications = () => {
  const { certifications, addCertification, updateCertification, deleteCertification } = useContext(DataContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    issuer: '',
    type: 'skills',
    image: '',
    verifyLink: ''
  });

  const openModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        ...item
      });
    } else {
      setEditingItem(null);
      setFormData({
        title: '',
        issuer: '',
        type: 'skills',
        image: '',
        verifyLink: ''
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Show temporary preview while uploading
    const tempUrl = URL.createObjectURL(file);
    setFormData((prev) => ({ ...prev, image: tempUrl }));
    setIsUploading(true);

    try {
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
        setFormData((prev) => ({ ...prev, image: result.url }));
      } else {
        console.error('ImageKit upload failed:', result);
        setFormData((prev) => ({ ...prev, image: '' })); // DESTROY broken blob
        alert('Failed to upload image. Please check your ImageKit credentials.');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      setFormData((prev) => ({ ...prev, image: '' })); // DESTROY broken blob
      alert('An error occurred during upload.');
    } finally {
      setIsUploading(false);
      e.target.value = null; // Reset input so you can select the file again
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      updateCertification(editingItem.id, formData);
    } else {
      addCertification(formData);
    }
    closeModal();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Manage Certifications</h2>
        <button 
          onClick={() => openModal()} 
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20"
        >
          <Plus size={18} /> Add New
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-slate-300">
            <thead className="bg-slate-950/50 border-b border-slate-800 text-slate-400 text-sm uppercase">
              <tr>
                <th className="px-6 py-4 font-medium">Title</th>
                <th className="px-6 py-4 font-medium">Issuer</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {certifications.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-slate-400">
                    No certifications found. Click Add New to create one.
                  </td>
                </tr>
              ) : (
                certifications.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-white">{item?.title || ''}</td>
                    <td className="px-6 py-4 text-slate-300">{item?.issuer || ''}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 bg-slate-800 rounded text-xs text-blue-400 capitalize">{item?.type || ''}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => openModal(item)} className="text-slate-400 hover:text-blue-400 p-2 transition-colors">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => deleteCertification(item.id)} className="text-slate-400 hover:text-red-400 p-2 transition-colors ml-2">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-slate-800">
              <h3 className="text-xl font-bold text-white">{editingItem ? 'Edit Certification' : 'Add New Certification'}</h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Title</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. AWS Certified Developer" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Issuer</label>
                <input required type="text" value={formData.issuer} onChange={e => setFormData({...formData, issuer: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. Amazon Web Services" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Type</label>
                <select required value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500">
                  <option value="skills">Skills</option>
                  <option value="participation">Participation</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Certificate Image</label>
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-700 border-dashed rounded-lg cursor-pointer bg-slate-950 hover:bg-slate-900 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg className="w-8 h-8 mb-3 text-slate-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                      </svg>
                      <p className="mb-2 text-sm text-slate-400"><span className="font-semibold text-blue-400">Click to upload</span> or drag and drop</p>
                      <p className="text-xs text-slate-500">SVG, PNG, JPG or WEBP</p>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                  </label>
                </div>
                {formData.image && (
                  <div className="mt-4 relative w-full h-40 rounded-lg overflow-hidden border border-slate-700 shadow-sm">
                     <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Verify Link</label>
                <input type="text" value={formData.verifyLink} onChange={e => setFormData({...formData, verifyLink: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="#" />
              </div>
              
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={closeModal} className="px-4 py-2 rounded-lg font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors">Cancel</button>
                <button 
                  type="submit" 
                  disabled={isUploading || (formData.image && formData.image.startsWith('blob:'))} 
                  className={`px-4 py-2 rounded-lg font-medium text-white transition-colors ${isUploading || (formData.image && formData.image.startsWith('blob:')) ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500'}`}
                >
                  {isUploading ? 'Uploading...' : 'Save Certification'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCertifications;