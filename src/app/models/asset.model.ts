
export interface GameAsset {
  id: number;
  title: string;
  creator: string;
  description: string;
  category: '3D Model' | 'UI Pack' | 'Audio' | 'Script' | 'Plugin';
  price: number; // We can use 0 for free assets
  imageUrl: string;
  fileSize: string;
}