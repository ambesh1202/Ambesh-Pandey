import React from 'react';
import { PhotoStyle } from '../types';
import { Camera, Sun, Coffee } from 'lucide-react';

interface StyleSelectorProps {
  selectedStyle: PhotoStyle;
  onSelect: (style: PhotoStyle) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelect }) => {
  const styles = [
    { id: PhotoStyle.RUSTIC, icon: Coffee, label: 'Rustic/Dark', desc: 'Moody, dramatic, wood textures' },
    { id: PhotoStyle.MODERN, icon: Sun, label: 'Bright/Modern', desc: 'Clean, minimal, natural light' },
    { id: PhotoStyle.SOCIAL, icon: Camera, label: 'Social Media', desc: 'Vibrant, flat lay, trendy' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {styles.map((style) => (
        <button
          key={style.id}
          onClick={() => onSelect(style.id)}
          className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center text-center gap-2 group
            ${selectedStyle === style.id 
              ? 'border-primary bg-surface shadow-[0_0_15px_rgba(212,175,55,0.2)]' 
              : 'border-stone-700 bg-transparent hover:border-stone-500 hover:bg-surface/50'}`}
        >
          <style.icon 
            size={24} 
            className={`${selectedStyle === style.id ? 'text-primary' : 'text-gray-400 group-hover:text-gray-200'}`} 
          />
          <div>
            <h3 className={`font-semibold ${selectedStyle === style.id ? 'text-primary' : 'text-gray-200'}`}>
              {style.label}
            </h3>
            <p className="text-xs text-gray-500 mt-1">{style.desc}</p>
          </div>
        </button>
      ))}
    </div>
  );
};