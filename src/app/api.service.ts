import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { HealthResponse, RecipesRequest, RecipesResponse } from './types';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.baseUrl;
  constructor(private http: HttpClient) {}
  health(): Observable<HealthResponse> { return this.http.get<HealthResponse>(`${this.base}/health`); }
  warmup(): Observable<{ warmed: boolean }> { return this.http.post<{ warmed: boolean }>(`${this.base}/warmup`, {}); }
  generate(payload: RecipesRequest): Observable<RecipesResponse> { return this.http.post<RecipesResponse>(`${this.base}/generate`, payload); }
}
