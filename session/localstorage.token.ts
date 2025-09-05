import { InjectionToken } from '@angular/core';

export const LOCAL_STORAGE = new InjectionToken<Storage | null>('local storage', {
  providedIn: 'root',
  factory: () => typeof window !== 'undefined' ? window.localStorage : null
});


export function getLocalStorageToken() {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage.getItem('token') || '';
  }
  return '';
}


