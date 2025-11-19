import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { PhotoStyle, MenuItem, ViewState, EditState } from './types';
import { parseMenuText, generateDishImage, editDishImage } from './services/gemini';
import { MenuInput } from './components/MenuInput';
import { StyleSelector } from './components/StyleSelector';
import { DishCard } from './components/DishCard';
import { ImageEditorModal } from './components/ImageEditorModal';
import { Aperture, ChefHat, ChevronLeft, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('input');
  const [style, setStyle] = useState<PhotoStyle>(PhotoStyle.MODERN);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isParsing, setIsParsing] = useState(false);
  const [editState, setEditState] = useState<EditState>({
    isOpen: false,
    itemId: null,
    image: null,
    isProcessing: false,
  });

  const handleParseMenu = async (text: string) => {
    setIsParsing(true);
    try {
      const result = await parseMenuText(text);
      const items: MenuItem[] = result.dishes.map((d: any) => ({
        id: uuidv4(),
        name: d.name,
        description: d.description,
        isGenerating: false,
      }));
      setMenuItems(items);
      setView('gallery');
    } catch (error) {
      console.error("Parsing error", error);
      alert("Could not parse menu. Please try again.");
    } finally {
      setIsParsing(false);
    }
  };

  const handleGenerateImage = async (id: string) => {
    setMenuItems(prev => prev.map(item => 
      item.id === id ? { ...item, isGenerating: true, error: undefined } : item
    ));

    const item = menuItems.find(i => i.id === id);
    if (!item) return;

    try {
      const imageBase64 = await generateDishImage(item.name, item.description, style);
      setMenuItems(prev => prev.map(i => 
        i.id === id ? { ...i, image: imageBase64, isGenerating: false } : i
      ));
    } catch (error) {
      console.error("Generation error", error);
      setMenuItems(prev => prev.map(i => 
        i.id === id ? { ...i, isGenerating: false, error: "Generation failed. Please try again." } : i
      ));
    }
  };

  const handleGenerateAll = () => {
    menuItems.forEach(item => {
      if (!item.image) handleGenerateImage(item.id);
    });
  };

  const openEditor = (item: MenuItem) => {
    if (!item.image) return;
    setEditState({
      isOpen: true,
      itemId: item.id,
      image: item.image,
      isProcessing: false,
    });
  };

  const handleProcessEdit = async (instruction: string) => {
    if (!editState.image || !editState.itemId) return;
    
    setEditState(prev => ({ ...prev, isProcessing: true }));
    
    try {
      const newImage = await editDishImage(editState.image, instruction);
      
      // Update the main list
      setMenuItems(prev => prev.map(item => 
        item.id === editState.itemId ? { ...item, image: newImage } : item
      ));

      // Update modal view
      setEditState(prev => ({ ...prev, image: newImage, isProcessing: false }));
    } catch (error) {
      console.error("Edit error", error);
      alert("Failed to edit image. Please try a different prompt.");
      setEditState(prev => ({ ...prev, isProcessing: false }));
    }
  };

  return (
    <div className="min-h-screen bg-secondary pb-20">
      {/* Header */}
      <header className="bg-surface/80 backdrop-blur-md border-b border-stone-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-secondary">
              <Aperture size={24} />
            </div>
            <div>
              <h1 className="text-xl font-serif text-white tracking-tight">GourmetLens AI</h1>
              <p className="text-xs text-stone-400 uppercase tracking-widest">Virtual Photographer</p>
            </div>
          </div>
          
          {view === 'gallery' && (
             <button 
               onClick={() => setView('input')}
               className="text-sm text-stone-400 hover:text-primary transition-colors flex items-center gap-2"
             >
               <ChevronLeft size={16} />
               Upload New Menu
             </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-8">
        
        {/* Style Selector is always visible to set context */}
        <div className="max-w-4xl mx-auto">
           <div className="mb-6 text-center">
             <span className="text-primary text-xs font-semibold tracking-wider uppercase mb-2 block">Step 1: Set The Mood</span>
             <h2 className="text-2xl font-serif text-white">Choose Your Aesthetic</h2>
           </div>
           <StyleSelector selectedStyle={style} onSelect={setStyle} />
        </div>

        <div className="border-t border-stone-800 my-8"></div>

        {view === 'input' ? (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6 text-center">
              <span className="text-primary text-xs font-semibold tracking-wider uppercase mb-2 block">Step 2: Input Menu</span>
            </div>
            <MenuInput onParse={handleParseMenu} isParsing={isParsing} />
          </div>
        ) : (
          <div className="animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h2 className="text-3xl font-serif text-white mb-2">Menu Gallery</h2>
                <p className="text-stone-400">
                  {menuItems.length} dishes found. Ready to generate.
                </p>
              </div>
              <button
                onClick={handleGenerateAll}
                className="bg-primary text-secondary px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 shadow-lg shadow-yellow-500/20 transition-all flex items-center gap-2"
              >
                <Sparkles size={20} />
                Generate All Photos
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems.map(item => (
                <DishCard
                  key={item.id}
                  item={item}
                  style={style}
                  onGenerate={handleGenerateImage}
                  onEdit={openEditor}
                />
              ))}
            </div>
            
            {menuItems.length === 0 && (
               <div className="text-center py-20 text-stone-500">
                 <ChefHat size={48} className="mx-auto mb-4 opacity-50" />
                 <p>No dishes found. Try checking your menu format.</p>
               </div>
            )}
          </div>
        )}
      </main>

      <ImageEditorModal
        state={editState}
        onClose={() => setEditState(prev => ({ ...prev, isOpen: false }))}
        onUpdate={(img) => { /* handled in processEdit */ }}
        onProcessEdit={handleProcessEdit}
      />
    </div>
  );
};

export default App;