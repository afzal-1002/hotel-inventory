import { Component, ViewChild, AfterViewInit, AfterViewChecked, ViewContainerRef, ChangeDetectorRef, Inject } from '@angular/core';
import { RoomComponent } from '../../../features/rooms/room/room.component';
import { HeaderComponent } from '../header-footer/header/header.component';
import { FooterComponent } from '../header-footer/footer/footer.component';
import { ContainerComponent } from '../container/container.component';

import { HttpClientModule } from '@angular/common/http';




@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [HeaderComponent, ContainerComponent, FooterComponent, RoomComponent],
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.css']
})
export class MainPageComponent implements AfterViewInit, AfterViewChecked {
  @ViewChild(HeaderComponent, { static: true }) headerComponent!: HeaderComponent;
  @ViewChild(RoomComponent) roomComponent!: RoomComponent;
  @ViewChild('footerComponent', { read: ViewContainerRef }) vcr!: ViewContainerRef;

  @ViewChild('name', { static: true }) nameElement!: any;
  constructor(private cdr: ChangeDetectorRef) { }

  ngAfterViewChecked(): void {
    console.log("AfterViewChecked lifecycle hook called");
  }

  ngAfterViewInit(): void {
    const footerComponent = this.vcr.createComponent(FooterComponent);
    if (this.nameElement) {
      this.nameElement.nativeElement.innerText = 'Footer Name';
    }
    footerComponent.instance.title = 'Footer Title';
    // this.headerComponent.title = 'Hotel Inventory Management';
    this.cdr.detectChanges(); 
  }

  ngOnInit(): void {
    console.log('MainPageComponent initialized');
    // this.nameElement.nativeElement.innerText = 'Footer Name';

  }
}