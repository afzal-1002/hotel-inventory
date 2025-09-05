import { InjectionToken } from '@angular/core';
import { AppConfig } from './appconfig.interface';
import { environment } from "../../../environments/environment";


export const APP_SERVICE_CONFIG = new InjectionToken<AppConfig>('app.config');

export const APP_CONFIG: AppConfig = {
  apiUrl: environment.apiUrl
};

export const APP_SERVICE_CONFIG_PROVIDERS = [
  { provide: APP_SERVICE_CONFIG, useValue: APP_CONFIG }
];
