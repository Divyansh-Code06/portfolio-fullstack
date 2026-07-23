import React, { useContext, useState } from 'react';
import { DataContext } from '../../context/DataContext';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const AdminEducation = () => {
  const { education, addEducation, updateEducation, deleteEducation } = useContext(DataContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [formData, setFormData] = useState({
    yearRange: '',
    degreeTitle: '',
    institution: '',
    score: ''
  });

  const openModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData(item);
    } else {
      setEditingItem(null);
      setFormData({
        yearRange: '',
        degreeTitle: '',
        institution: '',
        score: ''
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      updateEducation(editingItem.id, formData);
    } else {
      addEducation(formData);
    }
    closeModal();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Manage Education</h2>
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
                <th className="px-6 py-4 font-medium">Year Range</th>
                <th className="px-6 py-4 font-medium">Degree / Title</th>
                <th className="px-6 py-4 font-medium">Institution</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {education.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{item?.yearRange || ''}</td>
                  <td className="px-6 py-4 text-slate-300">{item?.degreeTitle || ''}</td>
                  <td className="px-6 py-4 text-slate-400">{item?.institution || ''}</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => openModal(item)} className="text-slate-400 hover:text-blue-400 p-2 transition-colors">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => deleteEducation(item.id)} className="text-slate-400 hover:text-red-400 p-2 transition-colors ml-2">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-slate-800">
              <h3 className="text-xl font-bold text-white">{editingItem ? 'Edit Education' : 'Add New Education'}</h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Year Range</label>
                <input required type="text" value={formData.yearRange} onChange={e => setFormData({...formData, yearRange: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. 2024 - 2028" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Degree / Title</label>
                <input required type="text" value={formData.degreeTitle} onChange={e => setFormData({...formData, degreeTitle: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. Bachelor of Technology" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Institution</label>
                <input required type="text" value={formData.institution} onChange={e => setFormData({...formData, institution: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. University Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Grade / Score (e.g. CGPA or Percentage)</label>
                <input type="text" value={formData.score || ''} onChange={e => setFormData({...formData, score: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. Current SGPA: 8.5" />
              </div>
              
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={closeModal} className="px-4 py-2 rounded-lg font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg font-medium text-white bg-blue-600 hover:bg-blue-500 transition-colors">Save Education</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEducation;
