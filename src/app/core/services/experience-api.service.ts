import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, InjectionToken } from '@angular/core';

import { Experience, ExperienceCategory } from '../models/experience';

export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL', {
  providedIn: 'root',
  factory: () => '/api',
});

@Injectable({ providedIn: 'root' })
export class ExperienceApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  list(category?: ExperienceCategory) {
    const params = category ? new HttpParams().set('category', category) : undefined;
    return this.http.get<readonly Experience[]>(`${this.baseUrl}/experiences`, {
      params,
      transferCache: true,
    });
  }

  getById(id: string) {
    return this.http.get<Experience>(`${this.baseUrl}/experiences/${id}`, {
      transferCache: true,
    });
  }
}
