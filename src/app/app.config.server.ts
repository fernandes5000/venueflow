import { HTTP_TRANSFER_CACHE_ORIGIN_MAP } from '@angular/common/http';
import { inject, mergeApplicationConfig, ApplicationConfig, REQUEST } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { API_BASE_URL } from './core/services/experience-api.service';

const apiUrl = process.env['API_URL'] ?? 'http://localhost:3000/api';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    {
      provide: API_BASE_URL,
      useValue: apiUrl,
    },
    {
      provide: HTTP_TRANSFER_CACHE_ORIGIN_MAP,
      useFactory: () => {
        const request = inject(REQUEST);
        if (!request) return {};

        return {
          [new URL(apiUrl).origin]: new URL(request.url).origin,
        };
      },
    },
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
