import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';


import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { APP_CONFIG, APP_SERVICE_CONFIG, APP_SERVICE_CONFIG_PROVIDERS } from './appconfig/appconfig.service';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }),
  provideRouter(routes), provideClientHydration(withEventReplay()),
  { provide: APP_SERVICE_CONFIG, useValue: APP_CONFIG },
  ...APP_SERVICE_CONFIG_PROVIDERS ,
  provideHttpClient(),
  ]
};
