import { HttpClient, HttpParams } from '@angular/common/http';
import { DOCUMENT, inject, Injectable, InjectionToken, LOCALE_ID } from '@angular/core';

import { Experience, ExperienceCategory } from '../models/experience';

export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL', {
  providedIn: 'root',
  factory: () => new URL('/api', inject(DOCUMENT).location.href).toString().replace(/\/$/, ''),
});

@Injectable({ providedIn: 'root' })
export class ExperienceApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);
  private readonly locale = inject(LOCALE_ID);
  private readonly apiLocale = this.locale === 'pt' ? 'pt-BR' : this.locale;

  list(category?: ExperienceCategory) {
    let params = new HttpParams().set('locale', this.apiLocale);
    if (category) params = params.set('category', category);
    return this.http.get<readonly Experience[]>(`${this.baseUrl}/experiences`, {
      params,
      transferCache: true,
    });
  }

  getById(id: string) {
    return this.http.get<Experience>(`${this.baseUrl}/experiences/${id}`, {
      params: new HttpParams().set('locale', this.apiLocale),
      transferCache: true,
    });
  }
}
