import React from 'react';
import { MenuItem, PhotoStyle } from '../types';
import { Loader2, RefreshCw, Wand2, AlertCircle, Image as ImageIcon } from 'lucide-react';

interface DishCardProps {
  item: MenuItem;
  style: PhotoStyle;
  onGenerate: (id: string) => void;
  onEdit: (item: MenuItem) => void;
}

export const DishCard: React.FC<DishCardProps> = ({ item, style, onGenerate, onEdit }) => {
  return (
    <div className="group relative bg-surface rounded-xl overflow-hidden border border-stone-800 shadow-lg hover:border-stone-600 transition-all duration-300 flex flex-col h-full">
      {/* Image Area */}
      <div className="relative aspect-[4/3] bg-stone-900 overflow-hidden">
        {item.image ? (
          <>
            <img 
              src={item.image} 
              alt={item.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Overlay Actions */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3 backdrop-blur-sm">
               <button
                onClick={() => onEdit(item)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-secondary rounded-lg font-medium hover:bg-yellow-400 transition-colors transform hover:scale-105"
              >
                <Wand2 size={16} />
                AI Edit
              </button>
              <button
                onClick={() => onGenerate(item.id)}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white border border-white/20 rounded-lg font-medium hover:bg-white/20 transition-colors"
              >
                <RefreshCw size={16} />
                Regenerate
              </button>
            </div>
          </>
        ) : item.isGenerating ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-primary">
            <Loader2 size={32} className="animate-spin mb-2" />
            <span className="text-xs uppercase tracking-widest opacity-80">Developing...</span>
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-stone-600 p-6 text-center">
            <ImageIcon size={48} className="mb-2 opacity-50" />
            <span className="text-sm">Ready to shoot</span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-serif text-lg text-white font-medium leading-tight">{item.name}</h3>
        </div>
        <p className="text-sm text-stone-400 line-clamp-2 mb-4 flex-grow">{item.description}</p>
        
        {item.error && (
          <div className="flex items-center gap-2 text-red-400 text-xs mb-3 bg-red-900/20 p-2 rounded">
            <AlertCircle size={12} />
            {item.error}
          </div>
        )}

        {!item.image && !item.isGenerating && (
          <button
            onClick={() => onGenerate(item.id)}
            className="w-full py-2 border border-stone-700 rounded-lg text-stone-300 hover:text-primary hover:border-primary transition-colors text-sm font-medium flex items-center justify-center gap-2"
          >
            <Wand2 size={14} />
            Generate Photo
          </button>
        )}
      </div>
    </div>
  );
};