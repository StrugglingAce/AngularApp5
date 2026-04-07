import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AssetService } from '../../core/assets';
import { AssetStore } from '../../core/assetstore';
import { GameAsset } from '../../models/asset.model';

@Component({
  selector: 'app-asset-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './asset-detail.html',
  styleUrls: ['./asset-detail.scss']
})
export class AssetDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private assetService = inject(AssetService);
  
  // Make the store public so the HTML template can use it
  assetStore = inject(AssetStore);

  asset = signal<GameAsset | null>(null);
  loading = signal(true);

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const assetId = Number(idParam);
      this.assetStore.setSelectedAsset(assetId);

      this.assetService.getAsset(assetId).subscribe({
        next: (data) => {
          this.asset.set(data);
          this.loading.set(false);
        }
      });
    }
  }

  // Checks if the current asset is already in the queue
  isInQueue(): boolean {
    const currentAsset = this.asset();
    if (!currentAsset) return false;
    return this.assetStore.downloadQueue().some(a => a.id === currentAsset.id);
  }
}