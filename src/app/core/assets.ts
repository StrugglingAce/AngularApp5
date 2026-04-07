
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GameAsset } from '../models/asset.model';

@Injectable({
  providedIn: 'root'
})
export class AssetService {

  private http = inject(HttpClient);
  // This matches the 'assets' array we created in the InMemoryDataService
  private api = 'api/assets'; 

  getAssets(): Observable<GameAsset[]> {
    return this.http.get<GameAsset[]>(this.api);
  }

  getAsset(id: number): Observable<GameAsset> {
    return this.http.get<GameAsset>(`${this.api}/${id}`);
  }

  addAsset(asset: Omit<GameAsset, 'id'>): Observable<GameAsset> {
    return this.http.post<GameAsset>(this.api, asset);
  }

  updateAsset(asset: GameAsset): Observable<GameAsset> {
    return this.http.put<GameAsset>(`${this.api}/${asset.id}`, asset);
  }

  deleteAsset(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}