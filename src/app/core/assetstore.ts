
import { Injectable, signal, computed } from '@angular/core';
import { GameAsset } from '../models/asset.model';

@Injectable({
  providedIn: 'root',
})
export class AssetStore {
  // Tracks the ID of the asset currently being viewed in the detail page
  readonly selectedAssetId = signal<number | null>(null);

  // Tracks the actual asset objects added to the cart/queue
  readonly downloadQueue = signal<GameAsset[]>([]);

  // Automatically calculates how many items are in the queue
  readonly queueCount = computed(() => this.downloadQueue().length);

  // Automatically calculates the total price of items in the queue
  readonly cartTotal = computed(() => {
    return this.downloadQueue().reduce((total, asset) => total + asset.price, 0);
  });

  setSelectedAsset(id: number | null) {
    this.selectedAssetId.set(id);
  }

  addToQueue(asset: GameAsset) {
    const currentQueue = this.downloadQueue();
    // Prevent adding duplicates
    if (!currentQueue.find(a => a.id === asset.id)) {
      this.downloadQueue.set([...currentQueue, asset]);
    }
  }

  removeFromQueue(assetId: number) {
    this.downloadQueue.set(this.downloadQueue().filter(a => a.id !== assetId));
  }
}