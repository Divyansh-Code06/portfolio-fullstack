import React from 'react';
import { X } from 'lucide-react';

const Lightbox = ({ imageUrl, onClose }) => {
  if (!imageUrl) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div 
        className="relative max-w-5xl max-h-[90vh] w-full h-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-white hover:text-red-400 bg-black/50 hover:bg-black/80 rounded-full p-2 transition-colors z-10"
        >
          <X size={24} />
        </button>
        <img 
          src={imageUrl} 
          alt="Preview" 
          className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" 
        />
      </div>
    </div>
  );
};

export default Lightbox;
