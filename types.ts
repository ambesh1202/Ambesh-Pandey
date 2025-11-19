export enum PhotoStyle {
  RUSTIC = 'Rustic/Dark',
  MODERN = 'Bright/Modern',
  SOCIAL = 'Social Media',
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  image?: string; // Base64 string
  isGenerating: boolean;
  error?: string;
}

export interface MenuParseResult {
  dishes: Array<{
    name: string;
    description: string;
  }>;
}

export type ViewState = 'input' | 'gallery';

export interface EditState {
  isOpen: boolean;
  itemId: string | null;
  image: string | null;
  isProcessing: boolean;
}
