import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { API_BASE_URL, ExperienceApiService } from './experience-api.service';

describe('ExperienceApiService', () => {
  let httpTesting: HttpTestingController;
  let service: ExperienceApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ExperienceApiService,
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: LOCALE_ID, useValue: 'pt' },
        { provide: API_BASE_URL, useValue: '/api' },
      ],
    });

    httpTesting = TestBed.inject(HttpTestingController);
    service = TestBed.inject(ExperienceApiService);
  });

  afterEach(() => httpTesting.verify());

  it('maps Angular canonical Portuguese to the API locale contract', () => {
    service.list().subscribe();

    const request = httpTesting.expectOne((candidate) => candidate.url === '/api/experiences');

    expect(request.request.params.get('locale')).toBe('pt-BR');
    request.flush([]);
  });
});
