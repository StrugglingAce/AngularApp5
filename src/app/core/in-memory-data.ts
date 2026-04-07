
import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { GameAsset } from '../models/asset.model';

@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    const assets: GameAsset[] = [
      {
        id: 1,
        title: 'Low-Poly Fantasy Village',
        creator: 'PolyCrafter',
        description: 'A complete set of optimized 3D models for Blender and Unity, including houses, props, and foliage.',
        category: '3D Model',
        price: 0,
        imageUrl: 'https://placehold.co/600x400/2a2a2a/ffffff?text=Fantasy+Village+3D',
        fileSize: '45 MB'
      },
      {
        id: 2,
        title: 'Sci-Fi UI Hologram Pack',
        creator: 'NeonPixel',
        description: 'Futuristic interface elements, menus, and HUD components ready for Unreal Engine integration.',
        category: 'UI Pack',
        price: 15.99,
        imageUrl: 'https://placehold.co/600x400/1a1a2e/00f0ff?text=Sci-Fi+UI+Pack',
        fileSize: '12 MB'
      },
      {
        id: 3,
        title: 'Advanced Dialogue System',
        creator: 'StoryWeaver',
        description: 'A robust branching dialogue plugin designed specifically for RPG Maker and Ren\'Py visual novels.',
        category: 'Plugin',
        price: 0,
        imageUrl: 'https://placehold.co/600x400/4a0e4e/ffffff?text=Dialogue+System',
        fileSize: '2 MB'
      }
    ];
    return { assets }; // Note: Change your API endpoint in the service to 'api/assets'
  }

  genId(assets: GameAsset[]): number {
    return assets.length > 0 ? Math.max(...assets.map(a => a.id)) + 1 : 1;
  }
}