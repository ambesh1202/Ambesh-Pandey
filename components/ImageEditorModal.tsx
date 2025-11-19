import React, { useState, useEffect } from 'react';
import { EditState } from '../types';
import { X, Wand2, Loader2 } from 'lucide-react';

interface ImageEditorModalProps {
  state: EditState;
  onClose: () => void;
  onUpdate: (newImage: string) => void;
  onProcessEdit: (instruction: string) => Promise<void>;
}

export const ImageEditorModal: React.FC<ImageEditorModalProps> = ({ state, onClose, onProcessEdit }) => {
  const [prompt, setPrompt] = useState('');

  useEffect(() => {
    if (!state.isOpen) setPrompt('');
  }, [state.isOpen]);

  if (!state.isOpen || !state.image) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onProcessEdit(prompt);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-secondary border border-stone-700 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Image View */}
        <div className="flex-1 bg-black flex items-center justify-center p-4 relative min-h-[300px]">
          <img 
            src={state.image} 
            alt="Editing target" 
            className="max-w-full max-h-[60vh] object-contain rounded shadow-lg" 
          />
          {state.isProcessing && (
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-10">
              <Loader2 className="animate-spin text-primary mb-2" size={48} />
              <p className="text-white font-medium">Processing Edits...</p>
              <p className="text-stone-400 text-sm mt-1">Gemini Nano Banana is working</p>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="w-full md:w-96 p-6 flex flex-col bg-surface border-l border-stone-800">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-serif text-white">Magic Editor</h3>
            <button onClick={onClose} className="text-stone-400 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>

          <p className="text-stone-400 text-sm mb-6">
            Describe changes naturally. Gemini 2.5 Flash Image will edit the photo while preserving the food styling.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 flex-grow">
            <div>
              <label className="block text-xs font-medium text-primary uppercase tracking-wider mb-2">
                Edit Instruction
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'Add steam rising', 'Make the background darker', 'Add a glass of red wine next to the plate'"
                className="w-full h-32 bg-secondary border border-stone-700 rounded-lg p-3 text-white placeholder-stone-600 focus:border-primary outline-none resize-none text-sm"
                autoFocus
              />
            </div>
            
            <div className="flex flex-col gap-3 mt-auto pt-4">
              <button
                type="submit"
                disabled={!prompt.trim() || state.isProcessing}
                className="w-full py-3 bg-primary text-secondary font-semibold rounded-lg hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
              >
                 <Wand2 size={18} />
                 Apply Edits
              </button>
              <button
                type="button"
                onClick={onClose}
                disabled={state.isProcessing}
                className="w-full py-3 border border-stone-700 text-stone-400 hover:text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};