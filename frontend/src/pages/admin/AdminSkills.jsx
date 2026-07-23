import React, { useContext, useState } from 'react';
import { DataContext } from '../../context/DataContext';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const AdminSkills = () => {
  const { skills, addSkillCategory, updateSkillCategory, deleteSkillCategory } = useContext(DataContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    iconName: '',
    skills: '' // string representation
  });

  const openModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        ...item,
        skills: Array.isArray(item.skills) ? item.skills.join(', ') : item.skills
      });
    } else {
      setEditingItem(null);
      setFormData({
        title: '',
        iconName: 'Code2', // default
        skills: ''
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formattedData = {
      ...formData,
      skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean)
    };

    if (editingItem) {
      await updateSkillCategory(editingItem.id, formattedData);
    } else {
      await addSkillCategory(formattedData);
    }
    closeModal();
  };

  const handleDelete = async (id) => {
    await deleteSkillCategory(id);
  };


  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Manage Technical Skills</h2>
        <button 
          onClick={() => openModal()} 
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20"
        >
          <Plus size={18} /> Add Category
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-slate-300">
            <thead className="bg-slate-950/50 border-b border-slate-800 text-slate-400 text-sm uppercase">
              <tr>
                <th className="px-6 py-4 font-medium">Category Title</th>
                <th className="px-6 py-4 font-medium">Skills</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {skills.map((category) => (
                <tr key={category.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{category.title}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {category.skills.map((skill, i) => (
                        <span key={i} className="px-2 py-0.5 bg-slate-800 rounded text-xs text-blue-400">{skill}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => openModal(category)} className="text-slate-400 hover:text-blue-400 p-2 transition-colors">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(category.id)} className="text-slate-400 hover:text-red-400 p-2 transition-colors ml-2">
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
              <h3 className="text-xl font-bold text-white">{editingItem ? 'Edit Category' : 'Add New Category'}</h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Category Title</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. Backend & Databases" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Lucide Icon Name</label>
                <input required type="text" value={formData.iconName} onChange={e => setFormData({...formData, iconName: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. Database, Code2, Server" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Skills (comma separated)</label>
                <textarea required rows="3" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. Python, FastAPI, PostgreSQL"></textarea>
              </div>
              
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={closeModal} className="px-4 py-2 rounded-lg font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg font-medium text-white bg-blue-600 hover:bg-blue-500 transition-colors">Save Category</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSkills;
