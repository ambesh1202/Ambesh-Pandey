import React, { useState, useRef } from 'react';
import { Upload, FileText, Sparkles, Loader2 } from 'lucide-react';

interface MenuInputProps {
  onParse: (text: string) => Promise<void>;
  isParsing: boolean;
}

export const MenuInput: React.FC<MenuInputProps> = ({ onParse, isParsing }) => {
  const [text, setText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setText(content);
    };
    reader.readAsText(file);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="bg-surface rounded-2xl p-6 border border-stone-800 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-serif text-white">Upload Menu</h2>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-primary transition-colors"
          >
            <Upload size={16} />
            Import Text File
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept=".txt,.md,.csv"
            onChange={handleFileUpload}
          />
        </div>
        
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your menu here, or describe your dishes...&#10;Example:&#10;Classic Beef Burger - Juicy patty with cheddar, lettuce, tomato on brioche.&#10;Truffle Fries - Shoestring fries with parmesan and truffle oil."
          className="w-full h-64 bg-secondary border border-stone-700 rounded-xl p-4 text-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none placeholder-stone-600 font-mono text-sm"
        />

        <div className="mt-4 flex justify-end">
          <button
            onClick={() => text && onParse(text)}
            disabled={!text || isParsing}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all
              ${!text || isParsing 
                ? 'bg-stone-800 text-stone-500 cursor-not-allowed' 
                : 'bg-primary text-secondary hover:bg-yellow-500 hover:shadow-lg hover:shadow-yellow-500/20'}
            `}
          >
            {isParsing ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Analyzing Menu...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Generate Virtual Photos
              </>
            )}
          </button>
        </div>
      </div>
      
      <div className="text-center text-stone-500 text-sm">
        <p>Powered by Gemini 2.5 Flash for understanding & Imagen 4.0 for creating.</p>
      </div>
    </div>
  );
};