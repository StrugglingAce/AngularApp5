import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AssetService } from '../../core/assets';
import { GameAsset } from '../../models/asset.model';

@Component({
  selector: 'app-assets-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './assets-list.html',
  styleUrls: ['./assets-list.scss']
})
export class AssetsListComponent implements OnInit {
  private assetService = inject(AssetService);

  // Core signals
  assets = signal<GameAsset[]>([]);
  loading = signal(true);
  error = signal('');
  
  // Search state
  searchQuery = signal('');

  // Automatically filters the assets whenever the searchQuery or assets change
  filteredAssets = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.assets().filter(asset => 
      asset.title.toLowerCase().includes(query) || 
      asset.category.toLowerCase().includes(query)
    );
  });

  ngOnInit(): void {
    this.assetService.getAssets().subscribe({
      next: (data) => {
        this.assets.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Could not load assets. Check your connection.');
        this.loading.set(false);
      }
    });
  }

  // Updates the search signal as the user types in the input box
  updateSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }
}