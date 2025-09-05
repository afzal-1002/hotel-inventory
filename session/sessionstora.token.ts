import { InjectionToken } from '@angular/core';

export const SESSION_STORAGE = new InjectionToken<Storage | null>('session storage', {
  providedIn: 'root',
  factory: () => typeof window !== 'undefined' ? window.sessionStorage : null
});

export function getSessionStorageToken() {
  if (typeof window !== 'undefined' && window.sessionStorage) {
    return window.sessionStorage.getItem('token') || '';
  }
  return '';
}