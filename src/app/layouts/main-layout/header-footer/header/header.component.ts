import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})

export class HeaderComponent {

  title: string = 'This is Header Title';
  name: string = 'Header Component';

  constructor() { }

  // Additional methods and properties can be added here
  ngOnInit(): void {
    // Initialization logic can go here
  }


}
