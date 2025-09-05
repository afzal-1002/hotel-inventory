import { Component, Inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainPageComponent } from './layouts/main-layout/main-page/main-page.component';
import { LOCAL_STORAGE } from '../../session/localstorage.token';


@Component({
  selector: 'hinv-root',
  imports: [MainPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'hotelinventory';

  constructor(@Inject(LOCAL_STORAGE) private localStorage: Storage) { }
  ngOnInit(): void {
    if (this.localStorage) {
      this.localStorage.setItem('appName', 'Hotel Inventory Management');
      console.log('App Name set in local storage:', this.localStorage.getItem('appName'));
    } else {
      console.log('localStorage is not available (SSR mode)');
    }
  }
}
