import { Injectable, signal } from '@angular/core';
import { RecipesRequest, RecipesResponse, HealthResponse } from './types';

@Injectable({ providedIn: 'root' })
export class StateService {
  health = signal<HealthResponse | null>(null);
  lastRequest = signal<RecipesRequest | null>(null);
  lastResponse = signal<RecipesResponse | null>(null);
  set(req: RecipesRequest, res: RecipesResponse) { this.lastRequest.set(req); this.lastResponse.set(res); }
}
